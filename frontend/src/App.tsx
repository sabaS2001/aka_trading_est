import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Loader from "./components/loader/loader";
import OrganizationSchema from "./components/seo/organizationSchema";

const Home = lazy(() => import("./pages/home/home"));
const About = lazy(() => import("./pages/about/about"));
const Contact = lazy(() => import("./pages/contact/contact"));
const Products = lazy(() => import("./pages/products/products"));
const News = lazy(() => import("./pages/news/news"));
const NewsDetail = lazy(() => import("./pages/newsDetail/newsDetail"));
const References = lazy(() => import("./pages/references/references"));
const ReferenceDetail = lazy(() => import("./pages/referenceDetail/referenceDetail"));
const Careers = lazy(() => import("./pages/careers/careers"));
const NotFound = lazy(() => import("./pages/notFound/notFound"));

function App() {
  return (
    <HelmetProvider>
      <OrganizationSchema />
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/reference" element={<References />} />
            <Route path="/reference/:id" element={<ReferenceDetail />} />
            <Route path="/career" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:categorySlug" element={<Products />} />
            <Route path="/products/:categorySlug/:subcategorySlug" element={<Products />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;