import "./index.css";
import "./App.css";
import Footer from "./components/Footer/footer";
import Header from "./components/Header/header";
import CategoryCard from "./components/Category/categoryCard";

function App() {
  return (
    <>
      <Header />
      <CategoryCard limit={6} />
      <h1>Hej framtida utvecklare</h1>
      <Footer />
    </>
  );
}

export default App;
