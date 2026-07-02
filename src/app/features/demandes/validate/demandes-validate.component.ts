import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DemandesStore } from '../store/demandes.store';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { FormSectionComponent } from '../../../shared/components/form-section/form-section.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-demandes-validate',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    SidebarComponent, HeaderComponent, PageHeaderComponent,
    FormSectionComponent, StatusBadgeComponent, ToastComponent, ConfirmDialogComponent
  ],
  template: `
    <div class="app-layout">
      <app-sidebar [activeRoute]="'/demandes'"></app-sidebar>

      <div class="main-area">
        <app-header [breadcrumbs]="breadcrumbs"></app-header>

        <main class="page-content">
          <app-page-header
            [title]="'Validation demande de déboursement No ' + numeroDemande + ' du prêt ' + anneePret"
            subtitle="Veuillez vérifier les informations de la demande de déboursement ci-dessous avant de procéder à la validation officielle au niveau du responsable."
            icon="payments"
          ></app-page-header>

          <div *ngIf="store.loading()" class="loading-overlay">
            <div class="spinner"></div>
          </div>

          <ng-container *ngIf="item as d">
            <!-- INFORMATIONS DE LA DEMANDE (read-only) -->
            <app-form-section title="Informations de la Demande" icon="info">
              <div class="form-grid form-grid--4">
                <div class="form-group">
                  <label>Réf engagement</label>
                  <input type="text" class="form-control" [value]="d.referenceEngagement || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Numéro</label>
                  <input type="text" class="form-control" [value]="d.numeroDemande || '0'" readonly>
                </div>
                <div class="form-group">
                  <label>Nature dépense</label>
                  <input type="text" class="form-control" [value]="natureLabel(d.natureDepense)" readonly>
                </div>
                <div class="form-group">
                  <label>Code marché</label>
                  <input type="text" class="form-control" [value]="d.codeMarche || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Année gestion</label>
                  <input type="text" class="form-control" [value]="d.anneeGestion || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Chapitre</label>
                  <input type="text" class="form-control" [value]="d.chapitre ?? '0'" readonly>
                </div>
                <div class="form-group">
                  <label>Section</label>
                  <input type="text" class="form-control" [value]="d.section ?? '0'" readonly>
                </div>
                <div class="form-group">
                  <label>Programme</label>
                  <input type="text" class="form-control" [value]="d.programme ?? '0'" readonly>
                </div>
                <div class="form-group">
                  <label>Unité Op</label>
                  <input type="text" class="form-control" [value]="d.uniteOperationnelle ?? '0'" readonly>
                </div>
                <div class="form-group">
                  <label>Activité</label>
                  <input type="text" class="form-control" [value]="d.activite ?? '0'" readonly>
                </div>
                <div class="form-group form-grid--span2">
                  <label>Libellé</label>
                  <textarea class="form-control" [value]="d.objetDemande || '—'" readonly rows="2"></textarea>
                </div>
              </div>
            </app-form-section>

            <!-- DÉTAILS FINANCIERS (read-only) -->
            <app-form-section title="Détails Financiers" icon="monetization_on">
              <div class="form-grid form-grid--6">
                <div class="form-group">
                  <label>Ref locale</label>
                  <input type="text" class="form-control" [value]="d.reference ?? '0'" readonly>
                </div>
                <div class="form-group">
                  <label>Devise</label>
                  <input type="text" class="form-control" [value]="d.deviseDemande || 'TND - Dinar Tunisien'" readonly>
                </div>
                <div class="form-group">
                  <label>Date</label>
                  <input type="text" class="form-control" [value]="formatDate(d.dateDemande)" readonly>
                </div>
                <div class="form-group">
                  <label>MT demande</label>
                  <input type="text" class="form-control" [value]="formatAmount(d.montantDemandeDevise)" readonly>
                </div>
                <div class="form-group">
                  <label>Mt TND</label>
                  <input type="text" class="form-control" [value]="formatAmount(d.montantDemandeDinar)" readonly>
                </div>
                <div class="form-group">
                  <label>Statut</label>
                  <div class="mt-1">
                    <app-status-badge [flag]="d.flagValidationDemande"></app-status-badge>
                  </div>
                </div>
              </div>
            </app-form-section>

            <!-- BÉNÉFICIAIRE & FOURNISSEUR (read-only) -->
            <app-form-section title="Bénéficiaire & Fournisseur" icon="people">
              <div class="form-grid form-grid--4">
                <div class="form-group">
                  <label>Objet</label>
                  <input type="text" class="form-control" [value]="d.objetDemande || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Bénéficiaire</label>
                  <input type="text" class="form-control" [value]="d.libelleBeneficiairePret || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Fournisseur</label>
                  <input type="text" class="form-control" [value]="d.codeBeneficiairePrestataire || '—'" readonly>
                </div>
                <div class="form-group">
                  <label>Matricule</label>
                  <input type="text" class="form-control" [value]="d.codeBeneficiairePret || '—'" readonly>
                </div>
                <div class="form-group form-grid--span4">
                  <label>R. Sociale</label>
                  <input type="text" class="form-control" [value]="d.libelleBeneficiairePrestataire || '—'" readonly>
                </div>
              </div>
            </app-form-section>

            <!-- CADRE RÉSERVÉ AU RESPONSABLE DE VALIDATION -->
            <app-form-section *ngIf="d.flagValidationDemande !== 'A'" title="Cadre Réservé au Responsable de Validation" icon="person_check">
              <form [formGroup]="validationForm" class="form-grid form-grid--2">
                <div class="form-group">
                  <label for="decision">Validation</label>
                  <select id="decision" class="form-control" formControlName="decision">
                    <option value="">Sélectionner une décision...</option>
                    <option value="A">Accepter</option>
                    <option value="R">Refuser</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="dateValidation">Date</label>
                  <input id="dateValidation" type="date" class="form-control" formControlName="dateValidation">
                </div>
                <div class="form-group form-grid--span2">
                  <label for="observation">Observation</label>
                  <textarea id="observation" class="form-control" formControlName="observation"
                    placeholder="Saisir les observations détaillées ici..." rows="4"></textarea>
                </div>
              </form>
            </app-form-section>

            <!-- Validated notice -->
            <div class="validated-notice" *ngIf="d.flagValidationDemande === 'A'">
              <span class="material-icons">check_circle</span>
              <div>
                <strong>Cette demande a été validée</strong>
                <p>Date de validation : {{ formatDate(d.dateValidation) }}</p>
              </div>
            </div>

          </ng-container>

          <!-- ACTIONS -->
          <div class="form-actions">
            <button class="btn btn-outline-amber" id="cancel-validate-btn" (click)="onCancel()">Annuler</button>
            <button class="btn btn-outline" id="draft-validate-btn" (click)="onCancel()">Brouillon</button>
            <button class="btn btn-primary" id="confirm-validate-btn"
              *ngIf="item?.flagValidationDemande !== 'A'"
              [disabled]="store.saving()"
              (click)="onValidate()">
              <span class="material-icons">check_circle</span>
              Valider la demande
            </button>
          </div>
        </main>
      </div>
    </div>

    <app-confirm-dialog
      [visible]="showConfirm"
      title="Valider la demande"
      message="Confirmez-vous la validation de cette demande ? Cette action est irréversible."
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

    .form-grid {
      display: grid; gap: 16px;
      &--2 { grid-template-columns: repeat(2, 1fr); }
      &--4 { grid-template-columns: repeat(4, 1fr); }
      &--6 { grid-template-columns: repeat(6, 1fr); }
    }
    .form-grid--span2 { grid-column: span 2; }
    .form-grid--span4 { grid-column: span 4; }
    .mt-1 { margin-top: 4px; }

    .validated-notice {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 16px 20px;
      background: var(--color-success-bg);
      border: 1px solid var(--color-success);
      border-radius: var(--radius-md);
      color: var(--color-success-text);
      .material-icons { font-size: 28px; flex-shrink: 0; }
      strong { display: block; font-size: 14px; }
      p { font-size: 12.5px; margin-top: 2px; }
    }
  `]
})
export class DemandesValidateComponent implements OnInit {
  store = inject(DemandesStore);
  router = inject(Router);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);

  anneePret = '';
  numeroPret = 0;
  numeroDemande = 0;
  showConfirm = false;

  breadcrumbs = ['Gestion de la dette et des dons', 'Gestion des remboursements', 'Saisie demande de déboursement'];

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
    this.numeroDemande = +p['numeroDemande'];
    this.store.loadById({ anneePret: this.anneePret, numeroPret: this.numeroPret, numeroDemande: this.numeroDemande });
  }

  natureLabel(v?: string): string {
    return v === '1' ? 'Investissement' : v === '2' ? 'Fonctionnement' : v || '—';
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
    if (this.validationForm.get('decision')?.value !== 'A') {
      this.validationForm.markAllAsTouched();
      return;
    }
    this.showConfirm = true;
  }

  confirmValidate(): void {
    this.showConfirm = false;
    this.store.validate({
      anneePret: this.anneePret,
      numeroPret: this.numeroPret,
      numeroDemande: this.numeroDemande,
      onSuccess: () => this.router.navigate(['/demandes'])
    });
  }

  onCancel(): void { this.router.navigate(['/demandes']); }
}
