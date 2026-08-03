import "./index.css";
import "./App.css";
import Footer from "./components/Footer/footer";
import Header from "./components/Header/header";
import CategoryCard from "./components/Category/categoryCard";
import ProducktBox from "./components/ProducktBox/producktBox";

function App() {
  return (
    <>
      <Header />
      <CategoryCard limit={6} />
      <ProducktBox limit={6} />
      <h1>Hej framtida utvecklare</h1>
      <Footer />
    </>
  );
}

export default App;
