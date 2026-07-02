import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="app-header">
      <nav class="breadcrumb" aria-label="breadcrumb">
        <span *ngFor="let crumb of breadcrumbs; let last = last" class="crumb-item">
          <span [class.crumb-link]="!last" [class.crumb-active]="last">{{ crumb }}</span>
          <span *ngIf="!last" class="crumb-sep material-icons">chevron_right</span>
        </span>
      </nav>
      <div class="header-actions">
        <button class="btn-icon" title="Notifications" id="notif-btn">
          <span class="material-icons">notifications</span>
        </button>
        <div class="user-menu" id="user-menu">
          <div class="user-avatar">FH</div>
          <span class="user-name">Fethia Laghouanem</span>
          <span class="material-icons user-caret">expand_more</span>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      height: var(--header-height);
      background: var(--color-card-bg);
      border-bottom: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .crumb-item {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .crumb-link {
      color: var(--color-text-secondary);
      font-size: 13px;
      cursor: pointer;
      &:hover { color: var(--color-primary); }
    }

    .crumb-active {
      color: var(--color-amber);
      font-size: 13px;
      font-weight: 600;
    }

    .crumb-sep {
      font-size: 14px;
      color: var(--color-text-muted);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-icon {
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      border-radius: 8px;
      color: var(--color-text-secondary);
      transition: all var(--transition);
      display: flex;
      .material-icons { font-size: 20px; }
      &:hover { background: var(--color-border-light); color: var(--color-text-primary); }
    }

    .user-menu {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 8px;
      cursor: pointer;
      transition: background var(--transition);
      &:hover { background: var(--color-border-light); }
    }

    .user-avatar {
      width: 32px;
      height: 32px;
      background: var(--color-primary);
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
    }

    .user-name {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-text-primary);
    }

    .user-caret {
      font-size: 18px;
      color: var(--color-text-muted);
    }
  `]
})
export class HeaderComponent {
  @Input() breadcrumbs: string[] = ['Gestion de la dette et des dons', 'Gestion des remboursements'];
}
