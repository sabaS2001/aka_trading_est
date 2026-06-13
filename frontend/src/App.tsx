import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loader from "./components/loader/loader";

const Home = lazy(() => import("./pages/home/home"));
const About = lazy(() => import("./pages/about/about"));
const Contact = lazy(() => import("./pages/contact/contact"));
const Products = lazy(() => import("./pages/products/products"));
const News = lazy(() => import("./pages/news/news"));
const References = lazy(() => import("./pages/references/references"));
const Careers = lazy(() => import("./pages/careers/careers"));
const ProductDetail = lazy(() => import("./pages/productDetail/productDetail"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/news" element={<News />} />
          <Route path="/reference" element={<References />} />
          <Route path="/career" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:categorySlug" element={<Products />} />
          <Route path="/products/:categorySlug/:subcategorySlug" element={<Products />} />
          <Route path="/products/:categorySlug/:subcategorySlug/:productSlug" element={<ProductDetail />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;