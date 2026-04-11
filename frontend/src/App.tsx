import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/about/about";
import Home from "./pages/home/home";
import Contact from "./pages/contact/contact";
import Products from "./pages/products/products";
import News from "./pages/news/news";
import References from "./pages/references/references";
import Careers from "./pages/careers/careers";
import ProductDetail from "./pages/productDetail/productDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/reference" element={<References />} />
        <Route path="/career" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />

        {/* ✅ Products routes - most specific last, no duplicates */}
        <Route path="/products" element={<Products />} />
        <Route path="/products/:category" element={<Products />} />
        <Route path="/products/:category/:subcategory" element={<Products />} />
        <Route
          path="/products/:category/:subcategory/:product"
          element={<ProductDetail />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;