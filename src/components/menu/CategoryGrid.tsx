
import { categories } from "../../data/categories";
import CategoryCard from "./CategoryCard";

export default function CategoryGrid() {
  return (
    <div className="category-grid">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
        />
      ))}
    </div>
  );
}
