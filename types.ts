
export enum Category {
  FISH = 'Fish Farm',
  PALM = 'Palm Products',
  FRUITS = 'Fruits',
  VEGETABLES = 'Vegetables',
  SERVICES = 'Consultation',
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  stock: number;
}

export interface CategoryPreviewData {
  name: Category;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}