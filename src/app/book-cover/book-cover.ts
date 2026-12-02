import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Book } from '../books';

@Component({
  selector: 'app-book-cover',
  templateUrl: './book-cover.html',
  styleUrl: './book-cover.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-style]': 'book().cover.style',
    '[style.--bg]': 'book().cover.bg',
    '[style.--fg]': 'book().cover.fg',
    '[style.--accent]': 'book().cover.accent',
    role: 'img',
    '[attr.aria-label]': '"Capa do livro " + book().title',
  },
})
export class BookCover {
  readonly book = input.required<Book>();
  protected readonly lastName = computed(() => this.book().author.split(' ').at(-1));
}
