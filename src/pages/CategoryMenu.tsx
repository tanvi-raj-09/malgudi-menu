import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { menuCategories } from "../data/menu";
import { categories } from "../data/categories";

import CategoryNavigation from "../components/menu/CategoryNavigation";
import MenuList from "../components/menu/MenuList";
import MenuSection from "../components/menu/MenuSection";

export default function CategoryMenu() {
  const { category } = useParams < { category: string } > ();

  // Find a main category
  const currentCategory = menuCategories.find(
    (item) => item.slug === category
  );

  // Find a nested section if the URL is a subcategory
  const matchedSection = menuCategories
    .flatMap((item) =>
      (item.sections ?? []).map((section) => ({
        ...section,
        parentName: item.name,
        parentSlug: item.slug,
      }))
    )
    .find((section) => section.id === category);

  const categoryInfo = categories.find(
    (item) => item.slug === category
  );

  // Neither a category nor a section was found
  if (!currentCategory && !matchedSection) {
    return (
      <main className="page-shell">
        <h1>Category not found</h1>
        <Link to="/">Back to categories</Link>
      </main>
    );
  }

  const heading = matchedSection
    ? matchedSection.name
    : currentCategory!.name;

  return (
    <main className="page-shell menu-page">
      <header className="brand-header menu-navbar">
        <Link
          to={matchedSection
            ? `/subcategories/${matchedSection.parentSlug}`
            : "/"}
          className="nav-back-link"
          aria-label="Go back"
        >
          <ArrowLeft size={21} />
        </Link>

        <img
          src="/images/amma-malgudi-logo.png"
          alt="Amma Malgudi"
          className="brand-logo"
        />
      </header>

      <section className="menu-category-section">
        <div className="menu-category-heading">
          <span className="menu-category-number">
            {String(categoryInfo?.id ?? "").padStart(2, "0")}.
          </span>

          <h2>{heading}</h2>
        </div>

        <CategoryNavigation />

        {/* Direct menu items */}
        {currentCategory && currentCategory.items.length > 0 && (
          <MenuList items={currentCategory.items} />
        )}

        {/* All sections of a main category */}
        {currentCategory?.sections?.map((section) => (
          <MenuSection key={section.id} section={section} />
        ))}

        {/* Only the selected subcategory */}
        {matchedSection && (
          <MenuList items={matchedSection.items} />
        )}
      </section>
    </main>
  );
}