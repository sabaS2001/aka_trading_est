const express = require('express');
const nodemailer = require('nodemailer');
const multer = require('multer');
const cors = require('cors');
const categoryRoutes = require('./routes/categories');       
const subcategoryRoutes = require('./routes/subcategories'); 
const productRoutes = require('./routes/products');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',        // local development
    'https://www.aka-trading.com',  // production
  ],
}));

app.use(express.json());
app.use('/api/categories', categoryRoutes);         
app.use('/api/subcategories', subcategoryRoutes);   
app.use('/api/products', productRoutes);          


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

// Nodemailer transporter
// With this:
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Career form endpoint
app.post('/api/career', upload.single('cv'), async (req, res) => {
  try {
    const { firstName, lastName, email, phoneNumber, position } = req.body;
    const cvFile = req.file;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: [process.env.RECEIVER_EMAIL, process.env.RECEIVER_EMAIL_2],
      subject: `New Career Application - ${position}`,
      html: `
        <h2>New Career Application</h2>
        <hr/>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phoneNumber}</p>
        <p><strong>Position:</strong> ${position}</p>
        <hr/>
        <p>CV attached below.</p>
      `,
      attachments: cvFile ? [
        {
          filename: cvFile.originalname,
          content: cvFile.buffer,
          contentType: cvFile.mimetype,
        },
      ] : [],
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Application sent successfully!' });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Error sending application.' });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { fullName, email, phoneNumber, companyName, inquiry } = req.body;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: [process.env.RECEIVER_EMAIL, process.env.RECEIVER_EMAIL_2],
      subject: `New Contact Message from ${fullName}`,
      html: `
        <h2>New Contact Form Message</h2>
        <hr/>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phoneNumber}</p>
        <p><strong>Company:</strong> ${companyName}</p>
        <hr/>
        <p><strong>Inquiry:</strong></p>
        <p>${inquiry}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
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