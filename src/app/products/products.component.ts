import { Component } from '@angular/core';
import { Product } from '../models/product.interface';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {

  showModal: boolean = false;
  selectedProduct?: Product;

  products: Product[] = [
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      price: 50000,
      stock: 10,
      status: "Available",
      description: "High performance laptop",
      brand: "Dell",
      rating: 4.5,
      dateAdded: "2026-01-01"
    },
    {
      id: 2,
      name: "Smartphone",
      category: "Electronics",
      price: 25000,
      stock: 0,
      status: "Out of Stock",
      description: "Latest smartphone",
      brand: "Samsung",
      rating: 4.7,
      dateAdded: "2026-01-02"
    },
    {
      id: 3,
      name: "Headphones",
      category: "Accessories",
      price: 2000,
      stock: 5,
      status: "Limited",
      description: "Noise cancelling headphones",
      brand: "Sony",
      rating: 4.3,
      dateAdded: "2026-01-03"
    },
    {
      id: 4,
      name: "Keyboard",
      category: "Accessories",
      price: 1500,
      stock: 20,
      status: "Available",
      description: "Mechanical keyboard",
      brand: "Logitech",
      rating: 4.4,
      dateAdded: "2026-01-04"
    },
    {
      id: 5,
      name: "Mouse",
      category: "Accessories",
      price: 800,
      stock: 15,
      status: "Available",
      description: "Wireless mouse",
      brand: "Logitech",
      rating: 4.2,
      dateAdded: "2026-01-05"
    },
    {
      id: 6,
      name: "Monitor",
      category: "Electronics",
      price: 12000,
      stock: 8,
      status: "Available",
      description: "24 inch monitor",
      brand: "Acer",
      rating: 4.5,
      dateAdded: "2026-01-06"
    },
    {
      id: 7,
      name: "Printer",
      category: "Electronics",
      price: 7000,
      stock: 4,
      status: "Limited",
      description: "Inkjet printer",
      brand: "HP",
      rating: 4.1,
      dateAdded: "2026-01-07"
    },
    {
      id: 8,
      name: "Tablet",
      category: "Electronics",
      price: 15000,
      stock: 6,
      status: "Available",
      description: "10 inch tablet",
      brand: "Lenovo",
      rating: 4.3,
      dateAdded: "2026-01-08"
    },
    {
      id: 9,
      name: "Webcam",
      category: "Accessories",
      price: 1800,
      stock: 9,
      status: "Available",
      description: "HD webcam",
      brand: "Logitech",
      rating: 4.0,
      dateAdded: "2026-01-09"
    },
    {
      id: 10,
      name: "Speaker",
      category: "Audio",
      price: 3000,
      stock: 3,
      status: "Limited",
      description: "Bluetooth speaker",
      brand: "JBL",
      rating: 4.6,
      dateAdded: "2026-01-10"
    }
  ];

  viewProductDetails(product: Product){
    this.selectedProduct = product;
    this.showModal = true;
  }

  closeModal(){
    this.showModal = false;
  }

}