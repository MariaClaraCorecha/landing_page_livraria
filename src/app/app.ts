import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BookCard } from './book-card/book-card';
import { BookCover } from './book-cover/book-cover';
import { Book, BOOKS, CATEGORIES, Category } from './books';

@Component({
  selector: 'app-root',
  imports: [
    BookCard,
    BookCover,
    ReactiveFormsModule,
    MatBadgeModule,
    MatButtonModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatToolbarModule,
    MatTooltipModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly snackBar = inject(MatSnackBar);

  protected readonly year = new Date().getFullYear();
  protected readonly categories = CATEGORIES;
  protected readonly heroBooks = [BOOKS[1], BOOKS[0], BOOKS[4]];
  protected readonly bookOfMonth = BOOKS[5];

  protected readonly navLinks = [
    { label: 'Vitrine', href: '#vitrine' },
    { label: 'Livro do mês', href: '#destaque' },
    { label: 'Clube', href: '#clube' },
    { label: 'Leitores', href: '#leitores' },
  ];

  protected readonly selectedCategory = signal<Category | 'Todos'>('Todos');
  protected readonly cart = signal<Book[]>([]);
  protected readonly favorites = signal<ReadonlySet<number>>(new Set());

  protected readonly visibleBooks = computed(() => {
    const cat = this.selectedCategory();
    return cat === 'Todos' ? BOOKS : BOOKS.filter((b) => b.category === cat);
  });

  protected readonly benefits = [
    { icon: 'local_shipping', title: 'Frete grátis', text: 'Em compras acima de R$ 99 para todo o Brasil.' },
    { icon: 'auto_stories', title: 'Curadoria humana', text: 'Livreiros que leem de verdade escolhem cada título.' },
    { icon: 'redeem', title: 'Embrulho para presente', text: 'Papel kraft, fita e um bilhete escrito à mão.' },
    { icon: 'local_cafe', title: 'Café na loja', text: 'Leia um capítulo antes de levar. O café é por nossa conta.' },
  ];

  protected readonly testimonials = [
    {
      quote: 'Entrei para comprar um livro e saí com três e um café. A indicação da livreira virou meu livro favorito do ano.',
      name: 'Ana Ribeiro',
      role: 'Leitora desde 2021',
    },
    {
      quote: 'O clube de leitura mudou meus domingos. Chega sempre algo que eu jamais teria escolhido sozinho — e acerta.',
      name: 'Marcos Tavares',
      role: 'Assinante do Clube',
    },
    {
      quote: 'Meus filhos chamam a seção infantil de "a floresta". Já é parada obrigatória todo sábado.',
      name: 'Juliana Costa',
      role: 'Mãe de dois leitores',
    },
  ];

  protected readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  protected selectCategory(cat: Category | 'Todos') {
    this.selectedCategory.set(cat);
  }

  protected addToCart(book: Book) {
    this.cart.update((items) => [...items, book]);
    this.snackBar.open(`“${book.title}” foi para a sacola`, 'Ver sacola', {
      duration: 3000,
    });
  }

  protected toggleFavorite(book: Book) {
    this.favorites.update((favs) => {
      const next = new Set(favs);
      next.has(book.id) ? next.delete(book.id) : next.add(book.id);
      return next;
    });
  }

  protected subscribe() {
    if (this.email.invalid) {
      this.email.markAsTouched();
      return;
    }
    this.snackBar.open('Pronto! Sua primeira carta chega na próxima sexta. 📚', 'Fechar', {
      duration: 4000,
    });
    this.email.reset();
  }
}
