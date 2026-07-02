import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type StatusType = 'validated' | 'pending' | 'draft' | 'initial';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [ngClass]="'badge--' + statusClass">
      <span class="material-icons dot-icon">{{ dotIcon }}</span>
      {{ label }}
    </span>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 10px;
      border-radius: 99px;
      font-size: 11.5px;
      font-weight: 600;
    }
    .badge--validated { background: var(--color-success-bg); color: var(--color-success-text); }
    .badge--pending { background: var(--color-warning-bg); color: var(--color-warning-text); }
    .badge--draft { background: var(--color-purple-bg); color: var(--color-purple-text); }
    .badge--initial { background: var(--color-border-light); color: var(--color-text-secondary); }
    .dot-icon { font-size: 10px; }
  `]
})
export class StatusBadgeComponent {
  @Input() set flag(value: string | undefined) {
    if (value === 'A') {
      this.statusClass = 'validated';
      this.label = 'Validé';
      this.dotIcon = 'check_circle';
    } else if (value === 'I') {
      this.statusClass = 'draft';
      this.label = 'Brouillon';
      this.dotIcon = 'radio_button_unchecked';
    } else {
      this.statusClass = 'pending';
      this.label = 'En attente';
      this.dotIcon = 'access_time';
    }
  }

  statusClass: StatusType = 'initial';
  label = 'Initial';
  dotIcon = 'radio_button_unchecked';
}
