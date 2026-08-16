import Banner from "../Components/Banner/banner";
import CategoryCard from "../Components/Category/categoryCard";
import ProducktBox from "../Components/ProducktBox/producktBox";

function Home() {
  return (
    <>
      <Banner />
      <CategoryCard limit={6} />
      <ProducktBox limit={6} />
      <Banner />
    </>
  );
}

export default Home;
