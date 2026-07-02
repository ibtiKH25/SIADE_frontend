import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="form-section card">
      <div class="section-header">
        <div class="section-icon">
          <span class="material-icons">{{ icon }}</span>
        </div>
        <h3 class="section-title">{{ title }}</h3>
      </div>
      <div class="section-body">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .form-section {
      padding: 0;
      overflow: hidden;
    }

    .section-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 20px;
      border-bottom: 1px solid var(--color-border);
      background: var(--color-body-bg);
    }

    .section-icon {
      .material-icons {
        font-size: 18px;
        color: var(--color-primary);
      }
    }

    .section-title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--color-text-secondary);
    }

    .section-body {
      padding: 20px;
    }
  `]
})
export class FormSectionComponent {
  @Input() title = '';
  @Input() icon = 'info';
}
