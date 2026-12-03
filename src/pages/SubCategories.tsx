import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { categories } from "../data/categories";
import { subcategories } from "../data/subcategories";
import CategoryCard from "../components/menu/CategoryCard";

export default function SubCategories() {
  const { category } = useParams<{ category: string }>();

  const currentCategory = categories.find(
    (item) => item.slug === category
  );

  const currentSubcategories = category
    ? subcategories[category]
    : undefined;

  if (!currentCategory || !currentSubcategories) {
    return (
      <main className="page-shell">
        <h2>Subcategories not found</h2>
        <Link to="/">Back to categories</Link>
      </main>
    );
  }

  return (
    <main className="page-shell">


      <div className="header-divider" />

      <Link to="/" className="menu-back-link">
        <ArrowLeft size={16} />
        <span>Our Categories</span>
      </Link>

      <section className="category-section">
        <h2 className="section-heading">
          {currentCategory.name}
        </h2>

        <CategoryGridForSubcategories
          items={currentSubcategories}
        />
      </section>
    </main>
  );
}

function CategoryGridForSubcategories({
  items,
}: {
  items: typeof subcategories[string];
}) {
  return (
    <div className="category-grid">
      {items.map((item) => (
        <CategoryCard
          key={item.id}
          category={item}
        />
      ))}
    </div>
  );
}