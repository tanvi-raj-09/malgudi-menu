import type { MenuCategory } from "../types/menu";

export const menuCategories: MenuCategory[] = [
  // 01. IDLI & VADA
  {
    id: "idli-vada",
    slug: "idli-vada",
    name: "Idli & Vada",
    items: [],
    sections: [
      {
        id: "idli",
        name: "Idli",
        items: [
          { id: "idli-2pcs", name: "Idli (2 pcs)", price: 40 },
          { id: "idli-sambar", name: "Idli Sambar (Dipped, 2 pieces)", price: 50 },
          { id: "ghee-podi-idli", name: "Ghee Podi Idli (2 pcs)", price: 90 },
          { id: "fried-idli", name: "Fried Idli", price: 80, bestseller: true },
          { id: "butter-fried-idli", name: "Butter Fried Idli", price: 100 },
          { id: "ghee-fried-idli", name: "Ghee Fried Idli", price: 100 },
        ],
      },
      {
        id: "vada",
        name: "Vada",
        items: [
          { id: "medu-vada", name: "Medu Vada (2 pieces)", price: 60 },
          {
            id: "sambhar-vada",
            name: "Sambhar Vada (2 pieces)",
            price: 70,
            bestseller: true,
          },
        ],
      },
    ],
  },

  // 02. COMBOS
  {
    id: "combos",
    slug: "combos",
    name: "Combos",
    items: [],
    sections: [
      {
        id: "breakfast-combo",
        name: "Breakfast Combo",
        items: [
          {
            id: "idli-vada-combo",
            name: "Idli Vada Combo",
            price: 60,
            bestseller: true,
            details: "1 piece Idli & 1 Vada",
          },
          {
            id: "idli-dosa-combo",
            name: "Idli Dosa Combo",
            price: 70,
            bestseller: true,
            details: "1 piece Idli & Masala Dosa",
          },
          {
            id: "breakfast-combo-2",
            name: "Breakfast Combo for 2",
            price: 320,
            details:
              "Idli (2 pcs), Vada (2 pcs), Upma, Mix Veg Uttapam, 2 Coffee",
          },
          {
            id: "family-combo-4",
            name: "Family Combo for 4",
            price: 520,
            details:
              "Idli (4 pcs), Vada (2 pcs), Upma, any 2 Dosa or Uttapam under ₹100, 4 Coffee",
          },
        ],
      },
      {
        id: "speciality-combo",
        name: "Speciality Combo",
        items: [
          {
            id: "small-combo",
            name: "Small Combo",
            price: 349,
            details:
              "Veg Fried Rice + Dry Manchurian + Spring Roll OR Veg Fried Rice + Paneer Chilly + Spring Roll",
          },
        ],
      },
    ],
  },

  // 03. DOSAS
  {
    id: "dosas",
    slug: "dosas",
    name: "Dosas",
    items: [],
    sections: [
      {
        id: "dosa-variety",
        name: "Dosa Variety",
        items: [
          { id: "plain-dosa", name: "Plain Dosa", price: 50 },
          { id: "plain-onion-dosa", name: "Plain Onion Dosa", price: 60 },
          {
            id: "masala-dosa",
            name: "Masala Dosa",
            price: 60,
            bestseller: true,
          },
          {
            id: "cut-piece-dosa",
            name: "Cut Piece Dosa",
            price: 70,
            bestseller: true,
          },
          { id: "press-masala-dosa", name: "Press Masala Dosa", price: 70 },
          { id: "onion-masala-dosa", name: "Onion Masala Dosa", price: 70 },
          { id: "onion-press-masala", name: "Onion Press Masala", price: 80 },
          { id: "cheese-masala-dosa", name: "Cheese Masala Dosa", price: 100 },
          { id: "set-dosa", name: "Set Dosa", price: 90 },
        ],
      },
      {
        id: "butter-ghee-dosas",
        name: "Butter & Ghee Dosas",
        items: [
          {
            id: "ghee-roast-plain",
            name: "Ghee Roast Dosa (Plain)",
            price: 90,
          },
          {
            id: "ghee-roast-masala",
            name: "Ghee Roast Dosa (Masala)",
            price: 100,
          },
          { id: "butter-plain-dosa", name: "Butter Plain Dosa", price: 90 },
          { id: "butter-masala-dosa", name: "Butter Masala Dosa", price: 100 },
          { id: "ghee-plain-onion", name: "Ghee Plain Onion Dosa", price: 100 },
          {
            id: "ghee-onion-masala",
            name: "Ghee Onion Masala Dosa",
            price: 110,
          },
          {
            id: "butter-plain-onion",
            name: "Butter Plain Onion Dosa",
            price: 100,
          },
          {
            id: "butter-onion-masala",
            name: "Butter Onion Masala Dosa",
            price: 110,
          },
          { id: "ghee-cut-piece", name: "Ghee Cut Piece Dosa", price: 110 },
          { id: "butter-cut-piece", name: "Butter Cut Piece Dosa", price: 110 },
          {
            id: "ghee-press-masala",
            name: "Ghee Press Masala Dosa",
            price: 110,
          },
          {
            id: "butter-press-masala",
            name: "Butter Press Masala Dosa",
            price: 110,
          },
          {
            id: "ghee-onion-press-masala",
            name: "Ghee Onion Press Masala Dosa",
            price: 120,
          },
          {
            id: "butter-onion-press-masala",
            name: "Butter Onion Press Masala Dosa",
            price: 120,
          },
        ],
      },
      {
        id: "speciality-dosa",
        name: "Speciality Dosas",
        items: [
          { id: "benne-masala-dosa", name: "Benne Masala Dosa", price: 150 },
          { id: "benne-podi-masala", name: "Benne Podi Masala", price: 170 },
          { id: "podi-dosa", name: "Podi Dosa", price: 110 },
          {
            id: "podi-masala-dosa",
            name: "Podi Masala Dosa",
            price: 120,
            bestseller: true,
          },
          { id: "raagi-dosa", name: "Raagi Dosa", price: 120 },
          {
            id: "raagi-masala-dosa",
            name: "Raagi Masala Dosa",
            price: 130,
            bestseller: true,
          },
          { id: "rava-dosa", name: "Rava Dosa", price: 110 },
          {
            id: "rava-masala-dosa",
            name: "Rava Masala Dosa",
            price: 120,
            bestseller: true,
          },
          { id: "schezwan-dosa", name: "Schezwan Dosa", price: 100 },
          {
            id: "schezwan-masala-dosa",
            name: "Schezwan Masala Dosa",
            price: 110,
          },
        ],
      },
    ],
  },

  // 04. UTTAPAM
  {
    id: "uttapam",
    slug: "uttapam",
    name: "Uttapam",
    items: [
      { id: "plain-uttapam", name: "Plain Uttapam", price: 50 },
      {
        id: "onion-uttapam",
        name: "Onion Uttapam",
        price: 70,
        bestseller: true,
      },
      { id: "tomato-uttapam", name: "Tomato Uttapam", price: 70 },
      { id: "carrot-uttapam", name: "Carrot Uttapam", price: 70 },
      {
        id: "mix-veg-uttapam",
        name: "Mix Veg Uttapam",
        price: 80,
        bestseller: true,
      },
      { id: "masala-uttapam", name: "Masala Uttapam", price: 80 },
      { id: "schezwan-uttapam", name: "Schezwan Uttapam", price: 90 },
    ],
  },

  // 05. RICE
  {
    id: "rice",
    slug: "rice",
    name: "Rice",
    items: [],
    sections: [
      {
        id: "flavoured-rice",
        name: "Flavoured Rice",
        items: [
          { id: "tamarind-rice", name: "Tamarind Rice", price: 80 },
          { id: "lemon-rice", name: "Lemon Rice", price: 80, bestseller: true },
          { id: "curd-rice", name: "Curd Rice", price: 80 },
          { id: "sambhar-rice", name: "Sambhar Rice", price: 80 },
          {
            id: "tomato-rice",
            name: "Tomato Rice",
            price: 90,
            bestseller: true,
          },
        ],
      },
      {
        id: "rice-bowls",
        name: "Rice Bowls",
        items: [
          { id: "paneer-rice-bowl", name: "Paneer Rice Bowl", price: 199 },
          {
            id: "manchurian-rice-bowl",
            name: "Manchurian Rice Bowl",
            price: 199,
          },
          { id: "veg-fried-rice", name: "Veg Fried Rice", price: 159 },
          { id: "schezwan-rice", name: "Schezwan Rice", price: 199 },
          { id: "chole-rice", name: "Chole Rice", price: 70 },
          { id: "rajma-rice", name: "Rajma Rice", price: 70 },
        ],
      },
    ],
  },

  // 06. PARATHAS & MORE
  {
    id: "parathas-more",
    slug: "parathas-more",
    name: "Parathas & More",
    items: [],
    sections: [
      {
        id: "parathas",
        name: "Parathas & More",
        items: [
          { id: "paneer-paratha", name: "Paneer Paratha", price: 100 },
          { id: "aloo-paratha", name: "Aloo Paratha", price: 80 },
          { id: "pyaaz-paratha", name: "Pyaaz Paratha", price: 80 },
          { id: "chole-bhature", name: "Chole Bhature", price: 100 },
          { id: "podi-korma", name: "Podi Korma", price: 70 },
        ],
      },
      {
        id: "speciality-breakfast",
        name: "Speciality Breakfast",
        items: [
          { id: "paniyaram", name: "Paniyaram", price: 80 },
          { id: "ghee-upma", name: "Ghee Upma", price: 80 },
          { id: "sandwich", name: "Sandwich", price: 90 },
        ],
      },
    ],
  },

  // 07. BEVERAGES
  {
    id: "beverages",
    slug: "beverages",
    name: "Beverages",
    items: [
      { id: "tea", name: "Tea", price: 20 },
      { id: "coffee", name: "Coffee", price: 30 },
      { id: "filter-coffee", name: "Filter Coffee", price: 40 },
      { id: "cold-coffee", name: "Cold Coffee", price: 100 },
      { id: "butter-milk", name: "Butter Milk", price: 50 },
      { id: "lassi", name: "Lassi" },
      { id: "water-bottle", name: "Water Bottle" },
    ],
  },

  // 08. DESSERTS
  {
    id: "desserts",
    slug: "desserts",
    name: "Desserts",
    items: [{ id: "payasam", name: "Payasam", price: 90 }],
  },

  // 09. MEAL
  {
    id: "meal",
    slug: "meal",
    name: "Meal",
    items: [],
    sections: [
      {
        id: "thali",
        name: "Thali",
        items: [
          {
            id: "roti-meal",
            name: "Roti Meal",
            price: 90,
            details: "4 Roti, Dal, Sabji, Pickle",
          },
          {
            id: "rice-meal",
            name: "Rice Meal",
            price: 100,
            details: "Rice, Dal, Sabji, Pickle",
          },
          {
            id: "combo-meal",
            name: "Combo Meal",
            price: 140,
            details: "2 Roti, Rice, Dal, Sabji, Pickle",
          },
        ],
      },
      {
        id: "mini-meal",
        name: "Mini Meal",
        items: [
          {
            id: "mini-roti-meal",
            name: "Roti Meal",
            price: 50,
            details: "2 Roti & Sabji",
          },
        ],
      },
      {
        id: "buffet",
        name: "Buffet",
        items: [
          {
            id: "unlimited-buffet",
            name: "Unlimited Buffet",
            price: 299,
            details: "Rice, Roti, 2 Sabji, Rayta, Dal, Papad, Payasam",
          },
          {
            id: "weekend-buffet",
            name: "Weekend Buffet",
            price: 299,
            details: "Rice, Sambar, 2 Sabji, Rasam, Appalam, Payasam",
          },
        ],
      },
    ],
  },

  // 10. CHINESE & MORE
  {
    id: "chinese-more",
    slug: "chinese-more",
    name: "Chinese & More",
    items: [
      { id: "gravy-manchurian", name: "Gravy Manchurian", price: 149 },
      { id: "dry-manchurian", name: "Dry Manchurian", price: 149 },
      { id: "paneer-chilly", name: "Paneer Chilly", price: 159 },
      { id: "crispy-corn", name: "Crispy Corn", price: 159 },
      { id: "spring-roll", name: "Spring Roll", price: 129 },
      { id: "veg-hakka-noodles", name: "Veg Hakka Noodles", price: 159 },
      { id: "vegetable-maggi", name: "Vegetable Maggi", price: 80 },
    ],
  },

  // 11. SOUP
  {
    id: "soup",
    slug: "soup",
    name: "Soup",
    items: [
      { id: "veg-manchow-soup", name: "Veg Manchow Soup", price: 129 },
      { id: "veg-hot-sour-soup", name: "Veg Hot & Sour Soup", price: 129 },
      { id: "veg-sweet-corn-soup", name: "Veg Sweet Corn Soup", price: 129 },
    ],
  },

  // 12. GRAND PLATTER
  {
    id: "grand-platter",
    slug: "grand-platter",
    name: "Grand Platter",
    items: [
      {
        id: "grand-platter-1099",
        name: "Grand Platter",
        price: 1099,
        details:
          "Veg Fried Rice, Schezwan Rice, Veg Hakka Noodles, Paneer Chilli, Gravy Manchurian, Crispy Corn, 3 Spring Rolls",
      },
    ],
  },
];

export const loyaltyProgramme = {
  name: "Kudumbam Loyalty Pass",
  offer: "20% OFF",
  description: "Earn 20% discount once you complete 9 delightful visits.",
};
