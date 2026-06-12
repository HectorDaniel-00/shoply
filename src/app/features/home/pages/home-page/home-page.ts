import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Category {
  id: number;
  label: string;
  icon: string;
}

@Component({
  selector: 'home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
})
export class HomePage {
  categories = signal<Category[]>([
    { id: 1, label: 'Electrónica', icon: '⚡' },
    { id: 2, label: 'Moda', icon: '👕' },
    { id: 3, label: 'Hogar', icon: '🏠' },
    { id: 4, label: 'Deportes', icon: '⚽' },
  ]);
}
