import "./index.css";
import "./App.css";
import Footer from "./Components/Footer/footer";
import Header from "./Components/Header/header";
import Home from "./Pages/home";
//import DebugViewport from "./Components/Dev/debugViewport";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ShoppingCartProvider } from "./Provider/shopingCartProvider";

function App() {
  return (
    <BrowserRouter>
      <ShoppingCartProvider>
        {/*<DebugViewport />*/}
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
      </ShoppingCartProvider>
    </BrowserRouter>
  );
}

export default App;
