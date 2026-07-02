import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AvisStore } from '../store/avis.store';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';
import { DeDebreelDto } from '../../../core/models/api.models';

@Component({
  selector: 'app-avis-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    SidebarComponent, HeaderComponent, PageHeaderComponent,
    StatCardComponent, FilterBarComponent, StatusBadgeComponent,
    PaginationComponent, ConfirmDialogComponent, ToastComponent
  ],
  template: `
    <div class="app-layout">
      <app-sidebar [activeRoute]="'/avis'"></app-sidebar>

      <div class="main-area">
        <app-header [breadcrumbs]="breadcrumbs"></app-header>

        <main class="page-content">
          <app-page-header
            title="Gestion des Avis de Débit"
            subtitle="Interface centrale pour le suivi, la validation et la gestion opérationnelle des avis de tirage et de débit réels liés aux accords de prêts internationaux."
            icon="receipt_long"
          ></app-page-header>

          <div class="stats-grid">
            <app-stat-card label="Total avis" [value]="store.totalElements()" trend="+8%"></app-stat-card>
            <app-stat-card label="En attente" [value]="pendingTotal" [alert]="true"></app-stat-card>
            <app-stat-card label="Validés" [value]="store.validatedCount()"></app-stat-card>
            <app-stat-card label="Ce mois" value="12"></app-stat-card>
          </div>

          <div class="table-card card">
            <app-filter-bar
              placeholder="Rechercher par N° avis ou Réf..."
              addLabel="Ajouter un avis"
              (search)="onSearch($event)"
              (add)="onAdd()"
              (filterToggle)="showFilters = !showFilters"
            ></app-filter-bar>

            <div class="filter-panel" *ngIf="showFilters">
              <div class="filter-grid">
                <div class="form-group">
                  <label for="fa-annee">Année Prêt</label>
                  <input id="fa-annee" type="text" class="form-control" [(ngModel)]="filterForm.anneePret" placeholder="ex: 2025">
                </div>
                <div class="form-group">
                  <label for="fa-num">Numéro Prêt</label>
                  <input id="fa-num" type="number" class="form-control" [(ngModel)]="filterForm.numeroPret">
                </div>
                <div class="form-group">
                  <label for="fa-flag">Statut</label>
                  <select id="fa-flag" class="form-control" [(ngModel)]="filterForm.flagValide">
                    <option value="">Tous</option>
                    <option value="A">Validé</option>
                    <option value="I">Initial</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="fa-devise">Devise</label>
                  <input id="fa-devise" type="text" class="form-control" [(ngModel)]="filterForm.codeDevise" placeholder="ex: EUR">
                </div>
              </div>
              <div class="filter-actions">
                <button class="btn btn-outline" id="reset-avis-filter" (click)="resetFilters()">Réinitialiser</button>
                <button class="btn btn-primary" id="apply-avis-filter" (click)="applyFilters()">Appliquer</button>
              </div>
            </div>

            <div *ngIf="store.loading()" class="loading-overlay"><div class="spinner"></div></div>
            <div *ngIf="store.isEmpty()" class="empty-state">
              <span class="material-icons">receipt_long</span>
              <p>Aucun avis de débit trouvé.</p>
            </div>

            <div class="table-wrap" *ngIf="!store.loading() && store.items().length > 0">
              <table class="data-table" id="avis-table">
                <thead>
                  <tr>
                    <th>N° AVIS</th>
                    <th>DATE AVIS</th>
                    <th>BÉNÉFICIAIRE</th>
                    <th>RÉF ENGAGEMENT</th>
                    <th>MONTANT DEVISE</th>
                    <th>DEVISE</th>
                    <th>STATUT</th>
                    <th class="col-actions">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let item of store.items(); let i = index">
                    <td class="font-semibold text-primary-blue">{{ formatAvisId(item) }}</td>
                    <td>{{ formatDate(item.dateAvisDebit) }}</td>
                    <td>{{ item.libelleBeneficiaire || item.codeBeneficiaireDeboursement || '—' }}</td>
                    <td>{{ item.referenceEngagement || '—' }}</td>
                    <td class="font-semibold">{{ formatAmount(item.montantDevise) }}</td>
                    <td>{{ item.codeDevise || '—' }}</td>
                    <td><app-status-badge [flag]="item.flagValide"></app-status-badge></td>
                    <td class="col-actions">
                      <div class="action-btns">
                        <ng-container *ngIf="item.flagValide === 'A'; else avisEditable">
                          <button class="btn-icon btn-icon--view" [id]="'view-avis-' + i" title="Consulter" (click)="onView(item)">
                            <span class="material-icons">visibility</span>
                          </button>
                        </ng-container>
                        <ng-template #avisEditable>
                          <button class="btn-icon btn-icon--edit" [id]="'edit-avis-' + i" title="Modifier" (click)="onEdit(item)">
                            <span class="material-icons">edit</span>
                          </button>
                          <button class="btn-icon btn-icon--validate" [id]="'validate-avis-' + i" title="Valider" (click)="onValidate(item)">
                            <span class="material-icons">check_circle</span>
                          </button>
                          <button class="btn-icon btn-icon--delete" [id]="'delete-avis-' + i" title="Supprimer" (click)="onDeleteClick(item)">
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

    <app-confirm-dialog
      [visible]="showDeleteDialog"
      title="Supprimer l'avis de débit"
      message="Êtes-vous sûr de vouloir supprimer cet avis de débit ? Cette action est irréversible."
      confirmText="Supprimer"
      type="danger"
      (confirm)="confirmDelete()"
      (cancel)="showDeleteDialog = false"
    ></app-confirm-dialog>

    <app-toast></app-toast>
  `,
  styles: [`
    .app-layout { display: flex; min-height: 100vh; }
    .main-area { margin-left: var(--sidebar-width); flex: 1; display: flex; flex-direction: column; }
    .page-content { padding: 24px; flex: 1; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
    .table-card { overflow: hidden; }
    .table-wrap { overflow-x: auto; }
    .filter-panel { padding: 16px 20px; background: var(--color-body-bg); border-bottom: 1px solid var(--color-border); animation: slideDown 0.2s ease; }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
    .filter-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 12px; }
    .filter-actions { display: flex; justify-content: flex-end; gap: 8px; }
    .text-primary-blue { color: var(--color-primary); font-weight: 600; }
    .action-btns { display: flex; align-items: center; justify-content: flex-end; gap: 2px; }
  `]
})
export class AvisListComponent implements OnInit {
  store = inject(AvisStore);
  router = inject(Router);

  breadcrumbs = ['Gestion de la dette et des dons', 'Gestion des remboursements', 'Avis de débit'];
  showFilters = false;
  showDeleteDialog = false;
  itemToDelete: DeDebreelDto | null = null;
  pendingTotal = 18;

  filterForm: any = { anneePret: '', numeroPret: null, flagValide: '', codeDevise: '' };

  ngOnInit(): void {
    this.store.loadPage();
  }

  formatAvisId(item: DeDebreelDto): string {
    return `${item.anneePret}/AV/${String(item.numeroAvisDebit).padStart(3, '0')}`;
  }

  formatDate(d?: string): string {
    if (!d || d.length < 8) return '—';
    return `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)}`;
  }

  formatAmount(n?: number): string {
    if (n == null) return '—';
    return new Intl.NumberFormat('fr-TN', { minimumFractionDigits: 3 }).format(n);
  }

  onSearch(value: string): void {
    this.store.setFilter({ ...this.store.filter(), anneePret: value || undefined });
    this.store.loadPage();
  }

  applyFilters(): void {
    const f: any = {};
    if (this.filterForm.anneePret) f.anneePret = this.filterForm.anneePret;
    if (this.filterForm.numeroPret) f.numeroPret = this.filterForm.numeroPret;
    if (this.filterForm.flagValide) f.flagValide = this.filterForm.flagValide;
    if (this.filterForm.codeDevise) f.codeDevise = this.filterForm.codeDevise;
    this.store.setFilter(f);
    this.store.loadPage();
  }

  resetFilters(): void {
    this.filterForm = { anneePret: '', numeroPret: null, flagValide: '', codeDevise: '' };
    this.store.setFilter({});
    this.store.loadPage();
  }

  onAdd(): void { this.router.navigate(['/avis/new']); }
  onView(item: DeDebreelDto): void { this.router.navigate(['/avis', item.anneePret, item.numeroPret, item.numeroAvisDebit, 'validate']); }
  onEdit(item: DeDebreelDto): void { this.router.navigate(['/avis', item.anneePret, item.numeroPret, item.numeroAvisDebit, 'edit']); }
  onValidate(item: DeDebreelDto): void { this.router.navigate(['/avis', item.anneePret, item.numeroPret, item.numeroAvisDebit, 'validate']); }

  onDeleteClick(item: DeDebreelDto): void { this.itemToDelete = item; this.showDeleteDialog = true; }

  confirmDelete(): void {
    if (!this.itemToDelete) return;
    const { anneePret, numeroPret, numeroAvisDebit } = this.itemToDelete;
    this.store.delete({ anneePret, numeroPret: numeroPret!, numeroAvisDebit: numeroAvisDebit!, onSuccess: () => {
      this.showDeleteDialog = false;
      this.itemToDelete = null;
      this.store.loadPage();
    }});
  }

  onPageChange(page: number): void { this.store.setPage(page); this.store.loadPage(); }
  onSizeChange(size: number): void { this.store.setPageSize(size); this.store.loadPage(); }
}
