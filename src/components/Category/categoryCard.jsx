import useCategoryFetch from "../../Hooks/useCategoryFetch";
import "./categoryCard.css";

/*Höra med kund om hon kommer ha flera kategorier och om alla skall vara syndliga eller bara ett vis antal */
function CategoryCard({ limit = null, columns = 6 }) {
  const { categorys, error } = useCategoryFetch();
  let categoryList = [...categorys];

  if (error) return <p>Fell uppstog: {error}</p>;
  if (categorys.length === 0) return <p>Loading ....</p>;

  if (limit !== null) {
    categoryList = categoryList.slice(0, limit);
  }
  const columnClass = columns === 3 ? "columns-3" : "columns-6";

  return (
    <div className="plasment-of-box">
      <div className={`category-box ${columnClass}`}>
        {categoryList.map((category) => (
          <li key={category} className="category-inner-box">
            {/*behöver rätta till med korekt bild när db är klart och categorier har börjats adera. */}
            <img src="/Flower-Keychains.jpg" alt="Category" />
            <h2>{category}</h2>
          </li>
        ))}
      </div>
    </div>
  );
}
export default CategoryCard;
