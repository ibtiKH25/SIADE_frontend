import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pagination" *ngIf="totalElements > 0">
      <div class="page-size">
        <select id="page-size-select" class="size-select" [(ngModel)]="currentSize" (change)="onSizeChange()">
          <option *ngFor="let s of pageSizes" [value]="s">{{ s }}</option>
        </select>
      </div>
      <div class="page-info">
        {{ rangeStart }} - {{ rangeEnd }} de {{ totalElements }}
      </div>
      <div class="page-controls">
        <button class="page-btn" id="first-page-btn" [disabled]="currentPage === 0" (click)="goTo(0)" title="Première page">
          <span class="material-icons">first_page</span>
        </button>
        <button class="page-btn" id="prev-page-btn" [disabled]="currentPage === 0" (click)="goTo(currentPage - 1)" title="Page précédente">
          <span class="material-icons">chevron_left</span>
        </button>
        <span class="page-label">Page {{ currentPage + 1 }} de {{ totalPages }}</span>
        <button class="page-btn" id="next-page-btn" [disabled]="currentPage >= totalPages - 1" (click)="goTo(currentPage + 1)" title="Page suivante">
          <span class="material-icons">chevron_right</span>
        </button>
        <button class="page-btn" id="last-page-btn" [disabled]="currentPage >= totalPages - 1" (click)="goTo(totalPages - 1)" title="Dernière page">
          <span class="material-icons">last_page</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .pagination {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 20px;
      border-top: 1px solid var(--color-border);
      background: var(--color-card-bg);
    }

    .size-select {
      padding: 6px 28px 6px 10px;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      font-size: 12.5px;
      color: var(--color-text-primary);
      background: var(--color-body-bg);
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394a3b8' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 8px center;
      cursor: pointer;
      outline: none;
      transition: border-color var(--transition);
      &:focus { border-color: var(--color-primary); }
    }

    .page-info {
      font-size: 12.5px;
      color: var(--color-text-secondary);
      white-space: nowrap;
    }

    .page-controls {
      display: flex;
      align-items: center;
      gap: 2px;
      margin-left: auto;
    }

    .page-btn {
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: var(--color-card-bg);
      cursor: pointer;
      color: var(--color-text-secondary);
      transition: all var(--transition);
      .material-icons { font-size: 16px; }

      &:hover:not(:disabled) {
        border-color: var(--color-primary);
        color: var(--color-primary);
        background: var(--color-primary-light);
      }
      &:disabled { opacity: 0.4; cursor: not-allowed; }
    }

    .page-label {
      font-size: 12.5px;
      color: var(--color-text-secondary);
      padding: 0 8px;
      white-space: nowrap;
    }
  `]
})
export class PaginationComponent implements OnChanges {
  @Input() totalElements = 0;
  @Input() totalPages = 0;
  @Input() currentPage = 0;
  @Input() pageSize = 10;
  @Output() pageChange = new EventEmitter<number>();
  @Output() sizeChange = new EventEmitter<number>();

  pageSizes = [5, 10, 20, 50];
  currentSize = 10;

  ngOnChanges(): void {
    this.currentSize = this.pageSize;
  }

  get rangeStart(): number {
    return this.totalElements === 0 ? 0 : this.currentPage * this.currentSize + 1;
  }

  get rangeEnd(): number {
    return Math.min((this.currentPage + 1) * this.currentSize, this.totalElements);
  }

  goTo(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.pageChange.emit(page);
    }
  }

  onSizeChange(): void {
    this.sizeChange.emit(Number(this.currentSize));
  }
}
