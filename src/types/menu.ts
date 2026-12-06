export interface MenuItem {
  id: string;
  name: string;
  price?: number;
  image?: string;
  description?: string;
  bestseller?: boolean;
  details?: string;
}

export interface MenuSection {
  id: string;
  name: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  slug: string;
  name: string;
  items: MenuItem[];
  sections?: MenuSection[];
}
