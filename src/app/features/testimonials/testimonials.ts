import { Component, inject, signal, OnDestroy, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  private data = inject(PortfolioDataService);

  readonly testimonials = this.data.testimonials;
  readonly activeIndex  = signal(0);
  readonly isAnimating  = signal(false);

  private autoTimer?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    clearInterval(this.autoTimer);
  }

  get totalCount() { return this.testimonials().length; }

  goTo(index: number) {
    if (this.isAnimating()) return;
    this.isAnimating.set(true);
    this.activeIndex.set((index + this.totalCount) % this.totalCount);
    setTimeout(() => this.isAnimating.set(false), 400);
  }

  prev() { this.goTo(this.activeIndex() - 1); }
  next() { this.goTo(this.activeIndex() + 1); }

  getRating(n: number): boolean[] {
    return Array(5).fill(false).map((_, i) => i < n);
  }

  private startAutoPlay() {
    this.autoTimer = setInterval(() => this.next(), 5000);
  }

  pauseAuto() { clearInterval(this.autoTimer); }
  resumeAuto() { this.startAutoPlay(); }
}
