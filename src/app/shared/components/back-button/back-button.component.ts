import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'shared-back-button',
  imports: [],
  template: `
    <button
    (click)="goBack()"
    class="absolute top-4 right-4 flex items-center gap-2 px-3 py-2
          bg-gray-800/80 text-white rounded-full shadow-lg
          hover:bg-gray-700 transition"
  >
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
    </svg>
  </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackButtonComponent {
  constructor(private location: Location) {}

  goBack() {
    this.location.back(); // Regresa a la página anterior
  }
}
