import { Review } from "./review";

export interface Product {
  _id: string;
  name: string;
  description?: string;
  brand?: string;
  category?: string;
  image_url?: string;
  reviews: Review[];
  price: number;   // required
  stock: number;   // required, min 0
}