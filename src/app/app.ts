import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet }              from '@angular/router';
import { CommonModule }              from '@angular/common';
import { HeaderComponent }           from './layout/header/header';
import { FooterComponent }           from './layout/footer/footer';
import { ScrollToTopComponent }      from './shared/components/scroll-to-top/scroll-to-top';
import { ThemeService }              from './core/services/theme.service';
import { ScrollService }             from './core/services/scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ScrollToTopComponent
  ],
  templateUrl: './app.html',
  styleUrl:    './app.scss'
})
export class App implements OnInit {
  private theme  = inject(ThemeService);
  private scroll = inject(ScrollService);

  readonly isDark = this.theme.isDark;

  ngOnInit() {
    // Services are self-initializing via constructors
  }
}
