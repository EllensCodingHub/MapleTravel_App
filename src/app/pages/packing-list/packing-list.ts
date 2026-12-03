import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface PackingItem {
  id: number;
  name: string;
  category: string;
  packed: boolean;
}

@Component({
  selector: 'app-packing-list',
  imports: [FormsModule],
  templateUrl: './packing-list.html',
  styleUrl: './packing-list.css'
})
export class PackingList {

  newItem = '';
  category = 'Clothing';

  categories = [
    'Clothing',
    'Documents',
    'Toiletries',
    'Electronics',
    'Health',
    'Other'
  ];

  items: PackingItem[] = [
    { id: 1, name: 'Passport', category: 'Documents', packed: false },
    { id: 2, name: 'Flight tickets', category: 'Documents', packed: false },
    { id: 3, name: 'Warm jacket', category: 'Clothing', packed: false },
    { id: 4, name: 'Walking shoes', category: 'Clothing', packed: false },
    { id: 5, name: 'Phone charger', category: 'Electronics', packed: false },
    { id: 6, name: 'Toothbrush', category: 'Toiletries', packed: false }
  ];

  constructor() {
    try {
      const saved = localStorage.getItem('mapleTravelPackingList');

      if (saved) {
        this.items = JSON.parse(saved);
      }
    } catch {
      // Keep the default packing list.
    }
  }

  addItem(): void {
    if (!this.newItem.trim()) return;

    this.items.push({
      id: Date.now(),
      name: this.newItem.trim(),
      category: this.category,
      packed: false
    });

    this.newItem = '';
    this.saveItems();
  }

  toggleItem(item: PackingItem): void {
    item.packed = !item.packed;
    this.saveItems();
  }

  deleteItem(id: number): void {
    this.items = this.items.filter(item => item.id !== id);
    this.saveItems();
  }

  get packedCount(): number {
    return this.items.filter(item => item.packed).length;
  }

  get progress(): number {
    return this.items.length
      ? Math.round(this.packedCount / this.items.length * 100)
      : 0;
  }

  saveItems(): void {
    try {
      localStorage.setItem(
        'mapleTravelPackingList',
        JSON.stringify(this.items)
      );
    } catch {
      // Browser storage is unavailable.
    }
  }
}