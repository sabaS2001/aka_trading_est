require('dotenv').config();

const express = require('express');
const { Resend } = require('resend');
const multer = require('multer');
const cors = require('cors');
const categoryRoutes = require('./routes/categories');
const subcategoryRoutes = require('./routes/subcategories');
const productRoutes = require('./routes/products');
const newsRoutes = require('./routes/news');
const referenceRoutes = require('./routes/references');
const contentRoutes = require('./routes/content');
const authRoutes = require('./routes/auth');
const uploadRoutes = require('./routes/upload');
const { careerApplicationEmail, contactMessageEmail, logoAttachment } = require('./utils/emailTemplates');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    // Vite picks the next free port when 5173 is taken, so allow any
    // localhost port during local development rather than hardcoding one.
    /^http:\/\/localhost:\d+$/,
    'https://aka-trading.com',      // production (apex)
    'https://www.aka-trading.com',  // production (www)
    // Admin dashboard's deployed URL, set once it has a domain.
    ...(process.env.ADMIN_ORIGIN ? [process.env.ADMIN_ORIGIN] : []),
  ],
}));

app.use(express.json());
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subcategoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/references', referenceRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);


// Multer - store in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, DOCX files are allowed'));
    }
  },
});

// Resend client — RESEND_API_KEY and RESEND_FROM_EMAIL come from .env.
// Built lazily (not at module load) so a missing key only breaks the
// career/contact endpoints instead of crashing the whole server, since
// `new Resend()` throws immediately if no key is passed.
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL;
const TO_EMAIL = 'info@aka-trading.com';

let resend = null;
if (process.env.RESEND_API_KEY) {
  resend = new Resend(process.env.RESEND_API_KEY);
} else {
  console.warn('RESEND_API_KEY is not set in .env — /api/career and /api/contact will return 500 until it is configured.');
}

// Career form endpoint
app.post('/api/career', upload.single('cv'), async (req, res) => {
  if (!resend) {
    return res.status(500).json({ message: 'Email service is not configured.' });
  }
  try {
    const { firstName, lastName, email, phoneNumber, position } = req.body;
    const cvFile = req.file;

    const { html, text } = careerApplicationEmail({
      firstName, lastName, email, phoneNumber, position, hasCv: !!cvFile,
    });

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New Career Application - ${position}`,
      html,
      text,
      attachments: [
        logoAttachment,
        ...(cvFile ? [{
          filename: cvFile.originalname,
          content: cvFile.buffer,
          contentType: cvFile.mimetype,
        }] : []),
      ],
    });

    if (error) throw error;

    res.status(200).json({ message: 'Application sent successfully!' });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Error sending application.' });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  if (!resend) {
    return res.status(500).json({ message: 'Email service is not configured.' });
  }
  try {
    const { fullName, email, phoneNumber, companyName, inquiry } = req.body;

    const { html, text } = contactMessageEmail({
      fullName, email, phoneNumber, companyName, inquiry,
    });

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New Contact Message from ${fullName}`,
      html,
      text,
      attachments: [logoAttachment],
    });

    if (error) throw error;

    res.status(200).json({ message: 'Message sent successfully!' });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Error sending message.' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});