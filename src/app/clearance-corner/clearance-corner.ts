
import { Component } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ClearanceProduct {
  category: string;
  sku: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  available: boolean;
  units: string[];
}

@Component({
  selector: 'app-clearance-corner',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, NgFor, NgIf],
  templateUrl: './clearance-corner.html',
  styleUrl: './clearance-corner.css'
})
export class ClearanceCornerComponent {

  selectedAddress = '';
  selectedCategory = 'All';

  categories = [
    'All',
    'Sleep',
    'Mobility',
    'Respiratory',
    'Commodes'
  ];

  products: ClearanceProduct[] = [
    {
      category: 'Sleep',
      sku: 'CPM-DENL',
      name: 'DreamEasy Nasal Mask with Headgear, Large',
      price: 29.04,
      quantity: 0,
      unit: '1/Each',
      available: true,
      units: ['1/Each']
    },
    {
      category: 'Mobility',
      sku: 'CMF-001BP',
      name: 'Viverity Cane Strap, Wisteria Rose',
      price: 0,
      quantity: 0,
      unit: '1/Each',
      available: true,
      units: ['1/Each']
    },
    {
      category: 'Respiratory',
      sku: 'CX-500',
      name: 'Cliq 50 PSI Compressor',
      price: 297.22,
      quantity: 0,
      unit: '1/Each',
      available: true,
      units: ['1/Each']
    },
    {
      category: 'Mobility',
      sku: 'WKAAW2B',
      name: 'ProBasics Aluminum Two Button Release Folding Walker With Wheels, 4CS',
      price: 86.86,
      quantity: 0,
      unit: '4/CS',
      available: true,
      units: ['4/CS', '1/Each']
    },
    {
      category: 'Commodes',
      sku: 'BSFC',
      name: 'ProBasics Folding Commode with Full Seat',
      price: 110.54,
      quantity: 0,
      unit: '4/CS',
      available: true,
      units: ['4/CS', '1/Each']
    }
  ];

  get filteredProducts(): ClearanceProduct[] {
    if (this.selectedCategory === 'All') {
      return this.products;
    }

    return this.products.filter(
      product => product.category === this.selectedCategory
    );
  }

  get grandTotal(): number {
    return this.products.reduce(
      (total, product) =>
        total + (product.price * product.quantity),
      0
    );
  }

  get totalQuantity(): number {
    return this.products.reduce(
      (total, product) => total + product.quantity,
      0
    );
  }

  getLineTotal(product: ClearanceProduct): number {
    return product.price * product.quantity;
  }

  clearForm(): void {
    this.products.forEach(product => {
      product.quantity = 0;
    });

    this.selectedAddress = '';
    this.selectedCategory = 'All';
  }

  addToCart(): void {
    const selectedProducts = this.products.filter(
      product => product.quantity > 0
    );

    if (!this.selectedAddress) {
      alert('Please select a delivery address.');
      return;
    }

    if (selectedProducts.length === 0) {
      alert('Please enter a quantity for at least one product.');
      return;
    }

    console.log('Delivery Address:', this.selectedAddress);
    console.log('Selected Products:', selectedProducts);
    console.log('Total:', this.grandTotal);

    alert('Products are ready to be added to your cart.');
  }

}
