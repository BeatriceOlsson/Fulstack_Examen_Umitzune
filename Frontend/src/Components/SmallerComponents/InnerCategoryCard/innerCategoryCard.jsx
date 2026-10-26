import { Link } from "react-router-dom";
import "./InnerCategoryCard.css";

function InnerCategoryCard({ category }) {
  const categoryParam = encodeURIComponent(category);

  return (
    <Link to={`/category/${categoryParam}`}>
      <li key={category} className="category-inner-box">
        <img src="/Flower-Keychains.jpg" alt="Category" />
        <h2>{category}</h2>
      </li>
    </Link>
  );
}

export default InnerCategoryCard;
