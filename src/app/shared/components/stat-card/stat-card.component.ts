import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stat-card" [class.stat-card--alert]="alert">
      <div class="stat-label">{{ label }}</div>
      <div class="stat-value">
        {{ value }}
        <span *ngIf="trend" class="stat-trend" [class.stat-trend--up]="trend.startsWith('+')">{{ trend }}</span>
        <span *ngIf="alert" class="stat-alert-icon material-icons">warning</span>
      </div>
      <div *ngIf="unit" class="stat-unit">{{ unit }}</div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: var(--color-card-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: 18px 22px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      box-shadow: var(--shadow-sm);
      transition: box-shadow var(--transition);

      &:hover { box-shadow: var(--shadow-md); }
      &--alert { border-top: 2px solid var(--color-amber); }
    }

    .stat-label {
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--color-text-secondary);
    }

    .stat-value {
      font-size: 26px;
      font-weight: 700;
      color: var(--color-text-primary);
      display: flex;
      align-items: baseline;
      gap: 8px;
    }

    .stat-trend {
      font-size: 12px;
      font-weight: 600;
      color: var(--color-success);
      background: var(--color-success-bg);
      padding: 2px 6px;
      border-radius: 4px;

      &--up { color: var(--color-success); background: var(--color-success-bg); }
    }

    .stat-alert-icon {
      font-size: 20px;
      color: var(--color-amber);
    }

    .stat-unit {
      font-size: 12px;
      color: var(--color-text-muted);
    }
  `]
})
export class StatCardComponent {
  @Input() label = '';
  @Input() value: string | number = '';
  @Input() trend?: string;
  @Input() unit?: string;
  @Input() alert = false;
}
