import { Link } from "react-router-dom";
import "./InnerCategoryCard.css";

function InnerCategoryCard({ category }) {
  const categoryParam = encodeURIComponent(category.name);
  console.log(category);

  return (
    <Link to={`/category/${categoryParam}`}>
      <li key={category} className="category-inner-box">
        <img
          src={`data:image/png;base64,${category.image}`}
          alt={category.name}
        />
        <h2>{category.name}</h2>
      </li>
    </Link>
  );
}

export default InnerCategoryCard;
