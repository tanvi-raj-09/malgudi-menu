import { Link } from "react-router-dom";
import type { ElementType } from "react";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  category: {
    slug: string;
    name: string;
    image: string;
    Icon: ElementType;
    hasSubcategories?: boolean;
  };
}

export default function CategoryCard({
  category,
}: CategoryCardProps) {
  const Icon = category.Icon;

  const destination = category.hasSubcategories
    ? `/subcategories/${category.slug}`
    : `/menu/${category.slug}`;

  return (
    <Link to={destination} className="category-card">
      <div className="category-image">
        <img
          src={category.image}
          alt={category.name.replace(/\n/g, " ")}
        />
      </div>

      <div className="category-info">
        <div className="category-details">
          <Icon
            className="category-icon"
            strokeWidth={1.7}
          />

          <h3>
            {category.name.split("\n").map((line, index) => (
              <span key={index}>
                {line}
                {index !== category.name.split("\n").length - 1 && <br />}
              </span>
            ))}
          </h3>
        </div>

        <ArrowRight
          className="category-arrow"
          strokeWidth={1.6}
        />
      </div>
    </Link>
  );
}