import useCategoryFetch from "../../Hooks/useCategoryFetch";
import "./categoryCard.css";

/*Höra med kund om hon kommer ha flera kategorier och om alla skall vara syndliga eller bara ett vis antal */
function CategoryCard({ limit = null }) {
  const { categorys, error } = useCategoryFetch();
  let categoryList = [...categorys];

  if (error) return <p>Fell uppstog: {error}</p>;
  if (categorys.length === 0) return <p>Loading ....</p>;

  if (limit !== null) {
    categoryList = categoryList.slice(0, limit);
  }

  return (
    <div className="plasment-of-box">
      {/* */}
      <div className="category-box">
        {categoryList.map((category) => (
          <li key={category.id} className="category-inner-box">
            {/*behöver rätta till med korekt bild när db är klart och categorier har börjats adera. */}
            <img src="/src/assets/Flower-Keychains.jpg" alt="Category" />
            <h2>{category}</h2>
          </li>
        ))}
      </div>
    </div>
  );
}
export default CategoryCard;
