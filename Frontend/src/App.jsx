import "./index.css";
import "./App.css";
import Footer from "./Components/Footer/footer";
import Header from "./Components/Header/header";
import Home from "./Pages/home";
import CategoryPage from "./Pages/categoryPage";
import Convent from "./Pages/convent";
import Profile from "./Pages/profile";
import Links from "./Pages/links";
import ProducktDitail from "./Pages/producktDitail";
//import DebugViewport from "./Components/Dev/debugViewport";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ShoppingCartProvider } from "./Provider/shopingCartProvider";
import ProductFetchProvider from "./Provider/produktFetchProvider";

function App() {
  return (
    <BrowserRouter>
      {/*<DebugViewport />*/}
      <ShoppingCartProvider>
        <ProductFetchProvider>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/category/:categoryName/:id"
              element={<ProducktDitail />}
            />
            <Route path="/category/:categoryName" element={<CategoryPage />} />
            <Route path="/convent" element={<Convent />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/links" element={<Links />} />
          </Routes>
        </ProductFetchProvider>
      </ShoppingCartProvider>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
