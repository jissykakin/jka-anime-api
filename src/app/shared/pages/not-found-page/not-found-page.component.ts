import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'shared-not-found-page',
  imports: [],
  template: `
    <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800">
      <h1 class="text-6xl font-bold mb-4">404</h1>
      <p class="text-lg mb-6">Oops! The page you're looking for doesn't exist.</p>
      <a
        routerLink="/"
        class="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        Go back Home
      </a>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPageComponent { }
