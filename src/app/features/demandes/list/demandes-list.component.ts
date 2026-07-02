import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DemandesStore } from '../store/demandes.store';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';
import { DeDebprevDto } from '../../../core/models/api.models';

@Component({
  selector: 'app-demandes-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    SidebarComponent, HeaderComponent, PageHeaderComponent,
    StatCardComponent, FilterBarComponent, StatusBadgeComponent,
    PaginationComponent, ConfirmDialogComponent, ToastComponent
  ],
  template: `
    <div class="app-layout">
      <app-sidebar [activeRoute]="'/demandes'"></app-sidebar>

      <div class="main-area">
        <app-header [breadcrumbs]="breadcrumbs"></app-header>

        <main class="page-content">
          <app-page-header
            title="Gestion des demandes"
            subtitle="Interface centrale pour le suivi, la validation et la gestion opérationnelle des demandes de décaissement liées aux accords de prêts internationaux."
            icon="payments"
          ></app-page-header>

          <!-- Stats row -->
          <div class="stats-grid">
            <app-stat-card label="Total demandes" [value]="store.totalElements()" trend="+12%"></app-stat-card>
            <app-stat-card label="En attente" [value]="pendingTotal" [alert]="true"></app-stat-card>
            <app-stat-card label="Moyenne traitement" value="4.5 jrs" unit="jours"></app-stat-card>
            <app-stat-card label="Validées (mois)" [value]="store.validatedCount()"></app-stat-card>
          </div>

          <!-- Table card -->
          <div class="table-card card">
            <app-filter-bar
              placeholder="Rechercher par N° ou Réf..."
              addLabel="Ajouter une demande"
              (search)="onSearch($event)"
              (add)="onAdd()"
              (filterToggle)="showFilters = !showFilters"
            ></app-filter-bar>

            <!-- Filter panel -->
            <div class="filter-panel" *ngIf="showFilters">
              <div class="filter-grid">
                <div class="form-group">
                  <label for="f-annee">Année Prêt</label>
                  <input id="f-annee" type="text" class="form-control" [(ngModel)]="filterForm.anneePret" placeholder="ex: 2025">
                </div>
                <div class="form-group">
                  <label for="f-num">Numéro Prêt</label>
                  <input id="f-num" type="number" class="form-control" [(ngModel)]="filterForm.numeroPret" placeholder="ex: 1">
                </div>
                <div class="form-group">
                  <label for="f-flag">Statut</label>
                  <select id="f-flag" class="form-control" [(ngModel)]="filterForm.flagValidationDemande">
                    <option value="">Tous</option>
                    <option value="A">Validé</option>
                    <option value="I">Initial</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="f-nature">Nature dépense</label>
                  <select id="f-nature" class="form-control" [(ngModel)]="filterForm.natureDepense">
                    <option value="">Toutes</option>
                    <option value="1">Type 1</option>
                    <option value="2">Type 2</option>
                  </select>
                </div>
              </div>
              <div class="filter-actions">
                <button class="btn btn-outline" id="reset-filter-btn" (click)="resetFilters()">Réinitialiser</button>
                <button class="btn btn-primary" id="apply-filter-btn" (click)="applyFilters()">Appliquer</button>
              </div>
            </div>

            <!-- Loading state -->
            <div *ngIf="store.loading()" class="loading-overlay">
              <div class="spinner"></div>
            </div>

            <!-- Empty state -->
            <div *ngIf="store.isEmpty()" class="empty-state">
              <span class="material-icons">inbox</span>
              <p>Aucune demande trouvée.</p>
            </div>

            <!-- Table -->
            <div class="table-wrap" *ngIf="!store.loading() && store.items().length > 0">
              <table class="data-table" id="demandes-table">
                <thead>
                  <tr>
                    <th>N° DEMANDE</th>
                    <th>DATE</th>
                    <th>PRÊTEUR / BÉNÉFICIAIRE</th>
                    <th>RÉF ENGAGEMENT</th>
                    <th>MONTANT (TND)</th>
                    <th>DEVISE</th>
                    <th>STATUT</th>
                    <th class="col-actions">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let item of store.items(); let i = index">
                    <td class="font-semibold text-primary-blue">
                      {{ formatDemandId(item) }}
                    </td>
                    <td>{{ formatDate(item.dateDemande) }}</td>
                    <td>{{ item.libelleBeneficiairePret || item.codeBeneficiairePret || '—' }}</td>
                    <td>{{ item.referenceEngagement || '—' }}</td>
                    <td class="font-semibold">{{ formatAmount(item.montantDemandeDinar) }}</td>
                    <td>{{ item.deviseDemande || 'TND' }}</td>
                    <td>
                      <app-status-badge [flag]="item.flagValidationDemande"></app-status-badge>
                    </td>
                    <td class="col-actions">
                      <div class="action-btns">
                        <ng-container *ngIf="item.flagValidationDemande === 'A'; else editable">
                          <button class="btn-icon btn-icon--view" [id]="'view-btn-' + i"
                            title="Consulter" (click)="onView(item)">
                            <span class="material-icons">visibility</span>
                          </button>
                        </ng-container>
                        <ng-template #editable>
                          <button class="btn-icon btn-icon--edit" [id]="'edit-btn-' + i"
                            title="Modifier" (click)="onEdit(item)">
                            <span class="material-icons">edit</span>
                          </button>
                          <button class="btn-icon btn-icon--validate" [id]="'validate-btn-' + i"
                            title="Valider" (click)="onValidate(item)">
                            <span class="material-icons">check_circle</span>
                          </button>
                          <button class="btn-icon btn-icon--delete" [id]="'delete-btn-' + i"
                            title="Supprimer" (click)="onDeleteClick(item)">
                            <span class="material-icons">delete</span>
                          </button>
                        </ng-template>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <app-pagination
              [totalElements]="store.totalElements()"
              [totalPages]="store.totalPages()"
              [currentPage]="store.currentPage()"
              [pageSize]="store.pageSize()"
              (pageChange)="onPageChange($event)"
              (sizeChange)="onSizeChange($event)"
            ></app-pagination>
          </div>
        </main>
      </div>
    </div>

    <!-- Confirm Delete Dialog -->
    <app-confirm-dialog
      [visible]="showDeleteDialog"
      title="Supprimer la demande"
      message="Êtes-vous sûr de vouloir supprimer cette demande ? Cette action est irréversible."
      confirmText="Supprimer"
      type="danger"
      (confirm)="confirmDelete()"
      (cancel)="showDeleteDialog = false"
    ></app-confirm-dialog>

    <app-toast></app-toast>
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
    }

    .main-area {
      margin-left: var(--sidebar-width);
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .page-content {
      padding: 24px;
      flex: 1;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .table-card {
      overflow: hidden;
    }

    .table-wrap {
      overflow-x: auto;
    }

    .filter-panel {
      padding: 16px 20px;
      background: var(--color-body-bg);
      border-bottom: 1px solid var(--color-border);
      animation: slideDown 0.2s ease;
    }

    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .filter-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 12px;
    }

    .filter-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }

    .text-primary-blue { color: var(--color-primary); font-weight: 600; }

    .action-btns {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 2px;
    }
  `]
})
export class DemandesListComponent implements OnInit {
  store = inject(DemandesStore);
  router = inject(Router);

  breadcrumbs = ['Gestion de la dette et des dons', 'Gestion des remboursements', 'Saisie demande de déboursement'];

  showFilters = false;
  showDeleteDialog = false;
  itemToDelete: DeDebprevDto | null = null;
  pendingTotal = 42;

  filterForm: any = {
    anneePret: '',
    numeroPret: null,
    flagValidationDemande: '',
    natureDepense: ''
  };

  ngOnInit(): void {
    this.store.loadPage();
  }

  formatDemandId(item: DeDebprevDto): string {
    return `${item.anneePret}/DEM/${String(item.numeroDemande).padStart(3, '0')}`;
  }

  formatDate(d?: string): string {
    if (!d || d.length < 8) return '—';
    return `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)}`;
  }

  formatAmount(n?: number): string {
    if (n == null) return '—';
    return new Intl.NumberFormat('fr-TN', { minimumFractionDigits: 2 }).format(n);
  }

  onSearch(value: string): void {
    // Filter by reference locally or trigger server filter
    this.store.setFilter({ ...this.store.filter(), anneePret: value || undefined });
    this.store.loadPage();
  }

  applyFilters(): void {
    const f: any = {};
    if (this.filterForm.anneePret) f.anneePret = this.filterForm.anneePret;
    if (this.filterForm.numeroPret) f.numeroPret = this.filterForm.numeroPret;
    if (this.filterForm.flagValidationDemande) f.flagValidationDemande = this.filterForm.flagValidationDemande;
    if (this.filterForm.natureDepense) f.natureDepense = this.filterForm.natureDepense;
    this.store.setFilter(f);
    this.store.loadPage();
  }

  resetFilters(): void {
    this.filterForm = { anneePret: '', numeroPret: null, flagValidationDemande: '', natureDepense: '' };
    this.store.setFilter({});
    this.store.loadPage();
  }

  onAdd(): void { this.router.navigate(['/demandes/new']); }
  onView(item: DeDebprevDto): void { this.router.navigate(['/demandes', item.anneePret, item.numeroPret, item.numeroDemande, 'validate']); }
  onEdit(item: DeDebprevDto): void { this.router.navigate(['/demandes', item.anneePret, item.numeroPret, item.numeroDemande, 'edit']); }
  onValidate(item: DeDebprevDto): void { this.router.navigate(['/demandes', item.anneePret, item.numeroPret, item.numeroDemande, 'validate']); }

  onDeleteClick(item: DeDebprevDto): void {
    this.itemToDelete = item;
    this.showDeleteDialog = true;
  }

  confirmDelete(): void {
    if (!this.itemToDelete) return;
    const { anneePret, numeroPret, numeroDemande } = this.itemToDelete;
    this.store.delete({ anneePret, numeroPret: numeroPret!, numeroDemande: numeroDemande!, onSuccess: () => {
      this.showDeleteDialog = false;
      this.itemToDelete = null;
      this.store.loadPage();
    }});
  }

  onPageChange(page: number): void {
    this.store.setPage(page);
    this.store.loadPage();
  }

  onSizeChange(size: number): void {
    this.store.setPageSize(size);
    this.store.loadPage();
  }
}
