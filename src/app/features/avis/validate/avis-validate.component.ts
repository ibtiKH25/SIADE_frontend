import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AvisStore } from '../store/avis.store';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { FormSectionComponent } from '../../../shared/components/form-section/form-section.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-avis-validate',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    SidebarComponent, HeaderComponent, PageHeaderComponent,
    FormSectionComponent, StatusBadgeComponent, ToastComponent, ConfirmDialogComponent
  ],
  template: `
    <div class="app-layout">
      <app-sidebar [activeRoute]="'/avis'"></app-sidebar>
      <div class="main-area">
        <app-header [breadcrumbs]="breadcrumbs"></app-header>
        <main class="page-content">
          <app-page-header
            [title]="'Validation Avis de Débit No ' + numeroAvisDebit + ' du prêt ' + anneePret"
            subtitle="Veuillez vérifier les informations de l'avis de débit ci-dessous avant de procéder à la validation officielle."
            icon="receipt_long"
          ></app-page-header>

          <div *ngIf="store.loading()" class="loading-overlay"><div class="spinner"></div></div>

          <ng-container *ngIf="item as d">
            <!-- INFORMATIONS (read-only) -->
            <app-form-section title="Informations de l'Avis" icon="info">
              <div class="form-grid form-grid--4">
                <div class="form-group">
                  <label>N° Avis</label>
                  <input type="text" class="form-control" [value]="d.numeroAvisDebit" readonly>
                </div>
                <div class="form-group">
                  <label>Date Avis</label>
                  <input type="text" class="form-control" [value]="formatDate(d.dateAvisDebit)" readonly>
                </div>
                <div class="form-group">
                  <label>Devise</label>
                  <input type="text" class="form-control" [value]="d.codeDevise || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Référence Engagement</label>
                  <input type="text" class="form-control" [value]="d.referenceEngagement || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Montant Devise</label>
                  <input type="text" class="form-control" [value]="formatAmount(d.montantDevise)" readonly>
                </div>
                <div class="form-group">
                  <label>Montant Dinar</label>
                  <input type="text" class="form-control" [value]="formatAmount(d.montantDinarAvisDebit)" readonly>
                </div>
                <div class="form-group">
                  <label>Nature Déboursement</label>
                  <input type="text" class="form-control" [value]="d.natureDeboursement || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Statut</label>
                  <div class="mt-1"><app-status-badge [flag]="d.flagValide"></app-status-badge></div>
                </div>
              </div>
            </app-form-section>

            <!-- BÉNÉFICIAIRE (read-only) -->
            <app-form-section title="Bénéficiaire & Fournisseur" icon="people">
              <div class="form-grid form-grid--4">
                <div class="form-group">
                  <label>Objet</label>
                  <input type="text" class="form-control" [value]="d.objetAvisDebit || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Bénéficiaire</label>
                  <input type="text" class="form-control" [value]="d.libelleBeneficiaire || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Fournisseur</label>
                  <input type="text" class="form-control" [value]="d.codeBeneficiairePrestataire || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Matricule</label>
                  <input type="text" class="form-control" [value]="d.codeBeneficiaireDeboursement || '—'" readonly>
                </div>
                <div class="form-group form-grid--span4">
                  <label>R. Sociale</label>
                  <input type="text" class="form-control" [value]="d.libelleBeneficiairePrestataire || '—'" readonly>
                </div>
              </div>
            </app-form-section>

            <!-- VALIDATION SECTION -->
            <app-form-section *ngIf="d.flagValide !== 'A'" title="Cadre Réservé au Responsable de Validation" icon="person_check">
              <form [formGroup]="validationForm" class="form-grid form-grid--2">
                <div class="form-group">
                  <label for="avis-decision">Validation</label>
                  <select id="avis-decision" class="form-control" formControlName="decision">
                    <option value="">Sélectionner une décision...</option>
                    <option value="A">Accepter</option>
                    <option value="R">Refuser</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="avis-date">Date</label>
                  <input id="avis-date" type="date" class="form-control" formControlName="dateValidation">
                </div>
                <div class="form-group form-grid--span2">
                  <label for="avis-obs">Observation</label>
                  <textarea id="avis-obs" class="form-control" formControlName="observation" placeholder="Saisir les observations détaillées ici..." rows="4"></textarea>
                </div>
              </form>
            </app-form-section>

            <div class="validated-notice" *ngIf="d.flagValide === 'A'">
              <span class="material-icons">check_circle</span>
              <div>
                <strong>Cet avis a été validé</strong>
                <p>Date de validation : {{ formatDate(d.dateValidationAvisDebit) }}</p>
              </div>
            </div>
          </ng-container>

          <div class="form-actions">
            <button class="btn btn-outline-amber" id="cancel-avis-validate" (click)="onCancel()">Annuler</button>
            <button class="btn btn-outline" id="draft-avis-validate" (click)="onCancel()">Brouillon</button>
            <button class="btn btn-primary" id="confirm-avis-validate"
              *ngIf="item?.flagValide !== 'A'"
              [disabled]="store.saving()"
              (click)="onValidate()">
              <span class="material-icons">check_circle</span>
              Valider l'avis
            </button>
          </div>
        </main>
      </div>
    </div>

    <app-confirm-dialog
      [visible]="showConfirm"
      title="Valider l'avis de débit"
      message="Confirmez-vous la validation de cet avis de débit ? Cette action est irréversible."
      confirmText="Valider"
      type="success"
      (confirm)="confirmValidate()"
      (cancel)="showConfirm = false"
    ></app-confirm-dialog>

    <app-toast></app-toast>
  `,
  styles: [`
    .app-layout { display: flex; min-height: 100vh; }
    .main-area { margin-left: var(--sidebar-width); flex: 1; display: flex; flex-direction: column; }
    .page-content { padding: 24px; flex: 1; display: flex; flex-direction: column; gap: 16px; }
    .form-grid { display: grid; gap: 16px; &--2 { grid-template-columns: repeat(2, 1fr); } &--4 { grid-template-columns: repeat(4, 1fr); } }
    .form-grid--span2 { grid-column: span 2; }
    .form-grid--span4 { grid-column: span 4; }
    .mt-1 { margin-top: 4px; }
    .validated-notice { display: flex; align-items: center; gap: 14px; padding: 16px 20px; background: var(--color-success-bg); border: 1px solid var(--color-success); border-radius: var(--radius-md); color: var(--color-success-text); .material-icons { font-size: 28px; } strong { display: block; font-size: 14px; } p { font-size: 12.5px; margin-top: 2px; } }
  `]
})
export class AvisValidateComponent implements OnInit {
  store = inject(AvisStore);
  router = inject(Router);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);

  anneePret = '';
  numeroPret = 0;
  numeroAvisDebit = 0;
  showConfirm = false;

  breadcrumbs = ['Gestion de la dette et des dons', 'Gestion des remboursements', 'Avis de débit'];

  validationForm: FormGroup = this.fb.group({
    decision: ['', Validators.required],
    dateValidation: [new Date().toISOString().slice(0, 10)],
    observation: ['']
  });

  get item() { return this.store.selectedItem(); }

  ngOnInit(): void {
    const p = this.route.snapshot.params;
    this.anneePret = p['anneePret'];
    this.numeroPret = +p['numeroPret'];
    this.numeroAvisDebit = +p['numeroAvisDebit'];
    this.store.loadById({ anneePret: this.anneePret, numeroPret: this.numeroPret, numeroAvisDebit: this.numeroAvisDebit });
  }

  formatDate(d?: string): string {
    if (!d) return '--/--/----';
    if (d.includes('-')) return d;
    if (d.length < 8) return '—';
    return `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)}`;
  }

  formatAmount(n?: number): string {
    if (n == null) return '0.000';
    return new Intl.NumberFormat('fr-TN', { minimumFractionDigits: 3 }).format(n);
  }

  onValidate(): void {
    if (this.validationForm.get('decision')?.value !== 'A') { this.validationForm.markAllAsTouched(); return; }
    this.showConfirm = true;
  }

  confirmValidate(): void {
    this.showConfirm = false;
    this.store.validate({ anneePret: this.anneePret, numeroPret: this.numeroPret, numeroAvisDebit: this.numeroAvisDebit, onSuccess: () => this.router.navigate(['/avis']) });
  }

  onCancel(): void { this.router.navigate(['/avis']); }
}
