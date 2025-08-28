import { Product } from "./product";

export interface CartItem{
    _id : String,
    product : Product,
    quantity : number
}
