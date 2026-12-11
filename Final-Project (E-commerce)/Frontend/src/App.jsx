import { Route, Routes } from "react-router-dom"
import Header from "./components/Header";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Cardlayout from "./pages/Cardlayout";
import Catalog from "./pages/Catalog";
import Sale from "./pages/Sale";
import Blog from "./pages/Blog";
import AboutUs from "./pages/AboutUs";
import Account from "./pages/Account";
import Footer from "./components/Footer";
import Addproduct from "./Admin/pages/Addproduct";
import ProductDetail from "./pages/ProductDetail";



function App() {
  return (
    <>
      <Header />
      <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/collections" element={<Collection />} />
          <Route path="/collections/:slug" element={<Cardlayout />} />

          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:slug" element={<Catalog />} />

          <Route path="/sale" element={<Sale />} />
          <Route path="/sale/:slug" element={<Sale />} />

          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />

          <Route path="/aboutUs" element={<AboutUs />} />
          <Route path="/account" element={<Account />} />

          <Route path="/admin" element={<Addproduct />} />
          <Route path="/products/:id" element={<ProductDetail />} />

      </Routes>
      <Footer />

    </>
  )
}

export default App
