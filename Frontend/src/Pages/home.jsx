import Banner from "../Components/SmallerComponents/Banner/banner";
import CategoryCard from "../Components/Category/categoryCard";
import ProducktBox from "../Components/ProducktBox/producktBox";

function Home() {
  return (
    <>
      <Banner />
      <h2>Produkter</h2>
      <ProducktBox limit={4} columns={6} />
      <h2>Categori</h2>
      <CategoryCard limit={6} columns={3} />
      <Banner />
    </>
  );
}

export default Home;
