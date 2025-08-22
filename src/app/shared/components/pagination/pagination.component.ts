import { ChangeDetectionStrategy, Component, computed, EventEmitter, input, linkedSignal, Output, output } from '@angular/core';

@Component({
  selector: 'shared-pagination',
  imports: [],
  templateUrl: './pagination.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent {

  totalPages = input.required<number>();
  currentPage = input.required<number>();
  hasNext = input.required<boolean>();
  @Output() pageChange = new EventEmitter<number>(); // evento al cambiar página



  readonly pages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const delta = 2; // cantidad de páginas a mostrar a izquierda y derecha

    const start = Math.max(0, current - delta);
    const end = Math.min(total - 1, current + delta);

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
});



  prevPage() {
    if (this.currentPage() > 1) {
      this.pageChange.emit(this.currentPage() - 1);
    }
  }

  nextPage() {
    if (this.hasNext()) {
      this.pageChange.emit(this.currentPage() + 1);
    }
  }

  goToPage(p: number) {
    this.pageChange.emit(p);
  }

}
