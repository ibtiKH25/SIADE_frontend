import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-backdrop" *ngIf="visible" (click)="onBackdropClick($event)">
      <div class="modal-box" id="confirm-dialog">
        <div class="modal-icon" [ngClass]="'modal-icon--' + type">
          <span class="material-icons">{{ iconMap[type] }}</span>
        </div>
        <h3 class="modal-title">{{ title }}</h3>
        <p class="modal-message">{{ message }}</p>
        <div class="modal-actions">
          <button class="btn btn-outline" id="cancel-dialog-btn" (click)="cancel.emit()">
            Annuler
          </button>
          <button class="btn" id="confirm-dialog-btn" [ngClass]="confirmClass" (click)="confirm.emit()">
            <span class="material-icons">{{ iconMap[type] }}</span>
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-icon {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 16px;
      .material-icons { font-size: 26px; }
    }
    .modal-icon--danger { background: var(--color-danger-bg); color: var(--color-danger); }
    .modal-icon--warning { background: var(--color-warning-bg); color: var(--color-warning); }
    .modal-icon--success { background: var(--color-success-bg); color: var(--color-success); }

    .modal-title {
      text-align: center;
      font-size: 17px;
      font-weight: 700;
      margin-bottom: 10px;
    }

    .modal-message {
      text-align: center;
      font-size: 13.5px;
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin-bottom: 24px;
    }

    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: center;
    }
  `]
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Input() title = 'Confirmer';
  @Input() message = 'Êtes-vous sûr de vouloir effectuer cette action ?';
  @Input() confirmText = 'Confirmer';
  @Input() type: 'danger' | 'warning' | 'success' = 'danger';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  iconMap: Record<string, string> = {
    danger: 'delete',
    warning: 'check_circle',
    success: 'check_circle'
  };

  get confirmClass(): string {
    return this.type === 'danger' ? 'btn-danger' : this.type === 'success' ? 'btn-success' : 'btn-primary';
  }

  onBackdropClick(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.cancel.emit();
    }
  }
}
