import "./index.css";
import "./App.css";
import Footer from "./Components/Footer/footer";
import Header from "./Components/Header/header";
import Home from "./Pages/home";
//import DebugViewport from "./Components/Dev/debugViewport";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      {/*<DebugViewport />*/}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
