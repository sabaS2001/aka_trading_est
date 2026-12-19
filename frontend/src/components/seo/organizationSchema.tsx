import { Helmet } from "react-helmet-async";

// Site-wide Organization + LocalBusiness structured data, rendered once
// (not per-page) since it describes the business itself, not any one
// page's content. Values mirror the real contact details already shown on
// the Contact page and in the footer/navbar — kept in sync by hand since
// there's no shared constants file for them yet.
const schema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "AKA Trading Est.",
  url: "https://aka-trading.com/",
  logo: "https://aka-trading.com/assets/images/logos/akalogo2.png",
  image: "https://aka-trading.com/assets/images/logos/akalogo2.png",
  telephone: "+962-6-420-2240",
  email: "info@aka-trading.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Abu Bakr Al-Siddeeq St 172",
    addressLocality: "Amman",
    addressCountry: "JO",
  },
  sameAs: [
    "https://www.facebook.com/AkaTrading/",
    "https://www.instagram.com/aka_trading_jordan/",
  ],
};

function OrganizationSchema() {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

export default OrganizationSchema;
