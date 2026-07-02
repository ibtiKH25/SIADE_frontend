import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="filter-bar">
      <div class="search-wrap">
        <span class="material-icons search-icon">search</span>
        <input
          id="filter-search"
          type="text"
          class="search-input"
          [placeholder]="placeholder"
          [(ngModel)]="searchValue"
          (ngModelChange)="onSearch($event)"
        />
      </div>
      <button class="btn-filter" id="filter-toggle-btn" (click)="filterToggle.emit()">
        <span class="material-icons">tune</span>
        Filtres
        <span *ngIf="activeFiltersCount > 0" class="filter-count">{{ activeFiltersCount }}</span>
      </button>
      <div class="spacer"></div>
      <button class="btn-icon-action" title="Exporter" id="export-btn" (click)="export.emit()">
        <span class="material-icons">download</span>
      </button>
      <button class="btn-icon-action" title="Imprimer" id="print-btn" (click)="print.emit()">
        <span class="material-icons">print</span>
      </button>
      <button class="btn btn-primary" id="add-btn" (click)="add.emit()">
        <span class="material-icons">add_circle_outline</span>
        {{ addLabel }}
      </button>
    </div>
  `,
  styles: [`
    .filter-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 16px 20px;
      background: var(--color-card-bg);
      border-bottom: 1px solid var(--color-border);
    }

    .search-wrap {
      position: relative;
      flex: 0 0 300px;

      .search-icon {
        position: absolute;
        left: 11px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--color-text-muted);
        font-size: 18px;
        pointer-events: none;
      }
    }

    .search-input {
      width: 100%;
      padding: 8px 12px 8px 38px;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      font-size: 13px;
      color: var(--color-text-primary);
      background: var(--color-body-bg);
      outline: none;
      transition: border-color var(--transition), box-shadow var(--transition);
      &::placeholder { color: var(--color-text-muted); }
      &:focus { border-color: var(--color-primary); box-shadow: 0 0 0 3px rgba(26,86,219,0.1); background: #fff; }
    }

    .btn-filter {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: var(--color-card-bg);
      font-size: 13px;
      font-weight: 500;
      color: var(--color-text-secondary);
      cursor: pointer;
      transition: all var(--transition);
      .material-icons { font-size: 16px; }
      &:hover { border-color: var(--color-primary); color: var(--color-primary); background: var(--color-primary-light); }
    }

    .filter-count {
      background: var(--color-primary);
      color: #fff;
      border-radius: 99px;
      padding: 0 6px;
      font-size: 10px;
      font-weight: 700;
      line-height: 16px;
    }

    .spacer { flex: 1; }

    .btn-icon-action {
      background: none;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: 8px 10px;
      display: flex;
      align-items: center;
      cursor: pointer;
      color: var(--color-text-secondary);
      transition: all var(--transition);
      .material-icons { font-size: 18px; }
      &:hover { border-color: var(--color-primary); color: var(--color-primary); background: var(--color-primary-light); }
    }
  `]
})
export class FilterBarComponent {
  @Input() placeholder = 'Rechercher...';
  @Input() addLabel = 'Ajouter';
  @Input() activeFiltersCount = 0;
  @Output() search = new EventEmitter<string>();
  @Output() filterToggle = new EventEmitter<void>();
  @Output() add = new EventEmitter<void>();
  @Output() export = new EventEmitter<void>();
  @Output() print = new EventEmitter<void>();

  searchValue = '';

  onSearch(value: string): void {
    this.search.emit(value);
  }
}
