import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { ProductService } from '../../../Services/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './edit-product.component.html',
  styleUrl: './edit-product.component.scss'
})
export class EditProductComponent implements OnChanges {

  constructor(private productService: ProductService) {}

  @Input() product!: Product;

  productEdit: { product: Product, isEditing: boolean } = {
    product: {} as Product, // Initialize with an empty object
    isEditing: false
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product'] && this.product) {
      // Create a deep copy of the product object
      this.productEdit.product = { ...this.product };
    }
  }

  toggleEditMode() {
    this.productEdit.isEditing = !this.productEdit.isEditing;
  }

  updateProduct() {
    this.productService.updateProduct(this.productEdit.product).subscribe({
      next : (response) => {
        console.log('Product updated successfully', response);
        this.toggleEditMode(); // Exit edit mode on success
      },
      error :(error) => {
        console.error('Error updating product', error);
      }
    });
  }
}