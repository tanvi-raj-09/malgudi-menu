import {
  Coffee,
  CookingPot,
  Flame,
  Utensils,
  type LucideIcon,
} from "lucide-react";

interface SubCategory {
  id: number;
  slug: string;
  name: string;
  image: string;
  Icon: LucideIcon;
}

export const subcategories: Record<string, SubCategory[]> = {
  combos: [
    {
      id: 1,
      slug: "breakfast-combo",
      name: "Breakfast Combo",
      image: "/images/categories/combo.jpg",
      Icon: Coffee,
    },
    {
      id: 2,
      slug: "speciality-combo",
      name: "Speciality Combo",
      image: "/images/categories/Healthy Meal.jpg",
      Icon: Utensils,
    },
  ],

  dosas: [
    {
      id: 1,
      slug: "dosa-variety",
      name: "Dosa Variety",
      image: "/images/categories/dosa.jpg",
      Icon: CookingPot,
    },
    {
      id: 2,
      slug: "butter-ghee-dosas",
      name: "Butter & Ghee Dosas",
      image: "/images/categories/dosa.jpg",
      Icon: Flame,
    },
    {
      id: 3,
      slug: "speciality-dosa",
      name: "Speciality Dosa",
      image: "/images/categories/dosa.jpg",
      Icon: Utensils,
    },
  ],

  rice: [
    {
      id: 1,
      slug: "rice-bowls",
      name: "Rice Bowls",
      image: "/images/categories/rice.jpg",
      Icon: CookingPot,
    },
    {
      id: 2,
      slug: "flavoured-rice",
      name: "Flavoured Rice",
      image: "/images/categories/rice.jpg",
      Icon: Utensils,
    },
  ],

  meal: [
    {
      id: 1,
      slug: "thali",
      name: "Thali",
      image: "/images/categories/platter.jpg",
      Icon: Utensils,
    },
    {
      id: 2,
      slug: "mini-meal",
      name: "Mini Meal",
      image: "/images/categories/combo.jpg",
      Icon: Coffee,
    },
  ],
};
