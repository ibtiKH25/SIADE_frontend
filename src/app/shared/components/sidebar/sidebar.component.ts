import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface NavItem {
  label: string;
  icon: string;
  route?: string;
  children?: NavItem[];
  active?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">
          <span class="material-icons">account_balance</span>
        </div>
        <div class="logo-text">
          <div class="logo-republic">RÉPUBLIQUE TUNISIENNE</div>
          <div class="logo-ministry">MINISTÈRE DES FINANCES</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        <ul>
          <li *ngFor="let item of navItems">
            <a
              [class.active]="isActive(item)"
              [routerLink]="item.route || null"
              class="nav-item"
              (click)="item.route ? null : $event.preventDefault()"
            >
              <span class="material-icons nav-icon">{{ item.icon }}</span>
              <span class="nav-label">{{ item.label }}</span>
            </a>
            <ul *ngIf="item.children && isActive(item)" class="sub-nav">
              <li *ngFor="let child of item.children">
                <a [routerLink]="child.route" class="nav-sub-item" routerLinkActive="active-sub">
                  <span class="material-icons nav-icon-sm">arrow_right</span>
                  {{ child.label }}
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>

      <div class="sidebar-footer">
        <a href="#" class="nav-item">
          <span class="material-icons nav-icon">settings</span>
          <span class="nav-label">Paramètres</span>
        </a>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: var(--sidebar-width);
      background: var(--color-sidebar-bg);
      height: 100vh;
      position: fixed;
      left: 0;
      top: 0;
      display: flex;
      flex-direction: column;
      border-right: 1px solid var(--color-sidebar-border);
      z-index: 100;
    }

    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 18px;
      border-bottom: 1px solid var(--color-sidebar-border);
      min-height: 70px;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: rgba(232, 160, 32, 0.15);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      .material-icons { color: var(--color-amber); font-size: 22px; }
    }

    .logo-text {
      .logo-republic {
        font-size: 8.5px;
        color: rgba(255,255,255,0.45);
        letter-spacing: 0.06em;
        text-transform: uppercase;
        font-weight: 500;
        line-height: 1.2;
      }
      .logo-ministry {
        font-size: 10.5px;
        color: #ffffff;
        font-weight: 700;
        letter-spacing: 0.02em;
        line-height: 1.3;
        margin-top: 2px;
      }
    }

    .sidebar-nav {
      flex: 1;
      overflow-y: auto;
      padding: 12px 10px;

      ul { list-style: none; display: flex; flex-direction: column; gap: 2px; }
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--color-sidebar-text);
      cursor: pointer;
      transition: all var(--transition);
      text-decoration: none;
      font-size: 13px;
      font-weight: 500;

      &:hover {
        background: rgba(255,255,255,0.06);
        color: var(--color-sidebar-text-hover);
      }

      &.active {
        background: var(--color-sidebar-active-bg);
        color: var(--color-sidebar-active);
        .nav-icon { color: var(--color-sidebar-active); }
      }
    }

    .nav-icon { font-size: 18px; flex-shrink: 0; color: inherit; }
    .nav-label { flex: 1; }

    .sub-nav {
      margin-left: 16px;
      margin-top: 4px;
      gap: 1px !important;
    }

    .nav-sub-item {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 6px;
      color: rgba(255,255,255,0.5);
      font-size: 12.5px;
      text-decoration: none;
      transition: all var(--transition);
      cursor: pointer;

      &:hover { color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.04); }
      &.active-sub { color: var(--color-sidebar-active); font-weight: 600; }
    }

    .nav-icon-sm { font-size: 14px; }

    .sidebar-footer {
      border-top: 1px solid var(--color-sidebar-border);
      padding: 10px;
    }
  `]
})
export class SidebarComponent {
  @Input() activeRoute = '';

  navItems: NavItem[] = [
    { label: 'Dettes de l\'État', icon: 'account_balance', route: undefined },
    { label: 'Dettes garanties par l\'État', icon: 'shield', route: undefined },
    { label: 'Dettes accordées', icon: 'handshake', route: undefined },
    { label: 'Référentiels', icon: 'menu_book', route: undefined },
    {
      label: 'Opérations de Gestion',
      icon: 'payments',
      route: '/demandes',
      children: [
        { label: 'Demandes de Déboursement', icon: '', route: '/demandes' },
        { label: 'Avis de Débit', icon: '', route: '/avis' }
      ]
    }
  ];

  isActive(item: NavItem): boolean {
    if (!item.route) return false;
    return this.activeRoute.startsWith(item.route.split('/')[1] ? '/' + item.route.split('/')[1] : item.route);
  }
}
