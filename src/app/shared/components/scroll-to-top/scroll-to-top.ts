import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../../core/services/scroll.service';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      class="scroll-top-btn"
      [class.visible]="scroll.showScrollTop()"
      (click)="scroll.scrollToTop()"
      aria-label="Scroll to top">
      <i class="bi bi-chevron-up"></i>
    </button>
  `,
  styles: [`
    .scroll-top-btn {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--gradient-primary);
      color: white;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      cursor: pointer;
      z-index: var(--z-fixed);
      box-shadow: 0 4px 20px rgba(108,99,255,0.4);
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      pointer-events: none;

      &.visible {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
      }

      &:hover {
        transform: translateY(-4px) scale(1.05);
        box-shadow: 0 8px 30px rgba(108,99,255,0.6);
      }
    }
  `]
})
export class ScrollToTopComponent {
  scroll = inject(ScrollService);
}
