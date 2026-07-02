import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-hero">
      <div class="hero-content">
        <div class="hero-icon">
          <span class="material-icons">{{ icon }}</span>
        </div>
        <div class="hero-text">
          <h1 class="hero-title">{{ title }}</h1>
          <p class="hero-subtitle">{{ subtitle }}</p>
        </div>
      </div>
      <div class="hero-deco"></div>
    </div>
  `,
  styles: [`
    .page-hero {
      background: var(--color-header-gradient);
      border-radius: var(--radius-lg);
      padding: 28px 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      margin-bottom: 24px;
      min-height: 110px;
    }

    .hero-content {
      display: flex;
      align-items: center;
      gap: 20px;
      position: relative;
      z-index: 1;
    }

    .hero-icon {
      width: 52px;
      height: 52px;
      background: rgba(255,255,255,0.1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      backdrop-filter: blur(4px);
      .material-icons { color: #fff; font-size: 26px; }
    }

    .hero-title {
      color: #fff;
      font-size: 24px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0;
    }

    .hero-subtitle {
      color: rgba(255,255,255,0.65);
      font-size: 13px;
      margin-top: 6px;
      max-width: 560px;
      line-height: 1.5;
    }

    .hero-deco {
      width: 160px;
      height: 160px;
      border-radius: 50%;
      background: rgba(255,255,255,0.05);
      flex-shrink: 0;
      position: absolute;
      right: -30px;
      top: -30px;

      &::after {
        content: '';
        position: absolute;
        inset: 20px;
        border-radius: 50%;
        background: rgba(255,255,255,0.04);
      }
    }
  `]
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() icon = 'payments';
}
