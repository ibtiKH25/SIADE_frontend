import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AvisStore } from '../store/avis.store';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { FormSectionComponent } from '../../../shared/components/form-section/form-section.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';

@Component({
  selector: 'app-avis-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    SidebarComponent, HeaderComponent, PageHeaderComponent,
    FormSectionComponent, ToastComponent
  ],
  template: `
    <div class="app-layout">
      <app-sidebar [activeRoute]="'/avis'"></app-sidebar>

      <div class="main-area">
        <app-header [breadcrumbs]="breadcrumbs"></app-header>

        <main class="page-content">
          <app-page-header
            [title]="pageTitle"
            subtitle="Formulaire d'enregistrement des avis de tirage et avis de débit réels liés aux accords de prêts internationaux."
            icon="receipt_long"
          ></app-page-header>

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-layout">

            <!-- INFORMATIONS GÉNÉRALES -->
            <app-form-section title="Informations Générales" icon="info">
              <div class="form-grid form-grid--3">
                <div class="form-group">
                  <label for="numeroAvisDebit">N° Avis Débit</label>
                  <input id="numeroAvisDebit" type="number" class="form-control" formControlName="numeroAvisDebit" placeholder="1">
                  <span class="field-error" *ngIf="fc('numeroAvisDebit').invalid && fc('numeroAvisDebit').touched">Champ requis</span>
                </div>
                <div class="form-group">
                  <label for="anneePret">Année Prêt</label>
                  <input id="anneePret" type="text" class="form-control" formControlName="anneePret" placeholder="ex: 2026" maxlength="4">
                  <small style="font-size:11px;color:#8a9bb0">4 chiffres (ex: 2026)</small>
                  <span class="field-error" *ngIf="fc('anneePret').invalid && fc('anneePret').touched">Champ requis</span>
                </div>
                <div class="form-group">
                  <label for="numeroPret">Numéro Prêt</label>
                  <input id="numeroPret" type="number" class="form-control" formControlName="numeroPret" placeholder="1">
                  <span class="field-error" *ngIf="fc('numeroPret').invalid && fc('numeroPret').touched">Champ requis</span>
                </div>
              </div>
            </app-form-section>

            <!-- DÉTAILS DE L'AVIS -->
            <app-form-section title="Détails de l'Avis" icon="description">
              <div class="form-grid form-grid--3">
                <div class="form-group">
                  <label for="dateAvisDebit">Date Avis</label>
                  <input id="dateAvisDebit" type="date" class="form-control" formControlName="dateAvisDebit">
                </div>
                <div class="form-group">
                  <label for="codeDevise">Devise</label>
                  <select id="codeDevise" class="form-control" formControlName="codeDevise">
                    <option value="">Sélectionner...</option>
                    <option value="TND">TND - Dinar Tunisien</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="USD">USD - Dollar américain</option>
                    <option value="JPY">JPY - Yen Japonais</option>
                    <option value="GBP">GBP - Livre Sterling</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="dateValeurAvisDebit">Date Valeur</label>
                  <input id="dateValeurAvisDebit" type="date" class="form-control" formControlName="dateValeurAvisDebit">
                </div>
                <div class="form-group">
                  <label for="montantDevise">Montant Devise</label>
                  <input id="montantDevise" type="number" step="0.001" class="form-control" formControlName="montantDevise" placeholder="0.000">
                </div>
                <div class="form-group">
                  <label for="montantDinarAvisDebit">Montant Dinar</label>
                  <input id="montantDinarAvisDebit" type="number" step="0.001" class="form-control" formControlName="montantDinarAvisDebit" placeholder="0.000">
                </div>
                <div class="form-group">
                  <label for="coursConversionDinar">Cours Conversion</label>
                  <input id="coursConversionDinar" type="number" step="0.0001" class="form-control" formControlName="coursConversionDinar" placeholder="0.0000">
                </div>
                <div class="form-group">
                  <label for="referenceAvisDebit">Référence Avis</label>
                  <input id="referenceAvisDebit" type="text" class="form-control" formControlName="referenceAvisDebit">
                </div>
                <div class="form-group">
                  <label for="referenceEngagement">Réf Engagement</label>
                  <input id="referenceEngagement" type="text" class="form-control" formControlName="referenceEngagement" maxlength="17">
                </div>
                <div class="form-group">
                  <label for="natureDeboursement">Nature Déboursement</label>
                  <select id="natureDeboursement" class="form-control" formControlName="natureDeboursement">
                    <option value="">Sélectionner...</option>
                    <option value="FIN">FIN</option>
                    <option value="FRL">FRL</option>
                    <option value="COM">COM</option>
                  </select>
                </div>
                <div class="form-group form-grid--span3">
                  <label for="objetAvisDebit">Objet de l'avis</label>
                  <input id="objetAvisDebit" type="text" class="form-control" formControlName="objetAvisDebit" placeholder="Objet..." maxlength="50">
                </div>
              </div>
            </app-form-section>

            <!-- BÉNÉFICIAIRE -->
            <app-form-section title="Bénéficiaire" icon="people">
              <div class="form-grid form-grid--2">
                <div class="form-group">
                  <label for="codeBeneficiaireDeboursement">Code Bénéficiaire</label>
                  <input id="codeBeneficiaireDeboursement" type="text" class="form-control" formControlName="codeBeneficiaireDeboursement">
                </div>
                <div class="form-group">
                  <label for="libelleBeneficiaire">Libellé Bénéficiaire</label>
                  <input id="libelleBeneficiaire" type="text" class="form-control" formControlName="libelleBeneficiaire" placeholder="Saisir le bénéficiaire...">
                </div>
                <div class="form-group">
                  <label for="codeBeneficiairePrestataire">Code Prestataire</label>
                  <input id="codeBeneficiairePrestataire" type="text" class="form-control" formControlName="codeBeneficiairePrestataire">
                </div>
                <div class="form-group">
                  <label for="libelleBeneficiairePrestataire">R. Sociale Prestataire</label>
                  <input id="libelleBeneficiairePrestataire" type="text" class="form-control" formControlName="libelleBeneficiairePrestataire">
                </div>
              </div>
            </app-form-section>

            <!-- DONNÉES COMPTABLES -->
            <app-form-section title="Données Comptables" icon="account_balance_wallet">
              <div class="form-grid form-grid--3">
                <div class="form-group">
                  <label for="numeroDemande">N° Demande liée</label>
                  <input id="numeroDemande" type="number" class="form-control" formControlName="numeroDemande">
                </div>
                <div class="form-group">
                  <label for="numeroMouvementComptable">N° Mouvement Comptable</label>
                  <input id="numeroMouvementComptable" type="number" class="form-control" formControlName="numeroMouvementComptable">
                </div>
                <div class="form-group">
                  <label for="numeroOrdonnanceAdeb">N° Ordonnance ADEB</label>
                  <input id="numeroOrdonnanceAdeb" type="number" class="form-control" formControlName="numeroOrdonnanceAdeb">
                </div>
                <div class="form-group form-grid--span3">
                  <label for="observation">Observation</label>
                  <textarea id="observation" class="form-control" formControlName="observation" placeholder="Observations..." rows="2" maxlength="50"></textarea>
                </div>
              </div>
            </app-form-section>

            <div class="form-actions">
              <button type="button" class="btn btn-outline-amber" id="avis-cancel-btn" (click)="onCancel()">Annuler</button>
              <button type="button" class="btn btn-outline" id="avis-draft-btn" (click)="onDraft()">Brouillon</button>
              <button type="submit" class="btn btn-primary" id="avis-submit-btn" [disabled]="store.saving()">
                <span class="material-icons">check_circle</span>
                {{ submitLabel }}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
    <app-toast></app-toast>
  `,
  styles: [`
    .app-layout { display: flex; min-height: 100vh; }
    .main-area { margin-left: var(--sidebar-width); flex: 1; display: flex; flex-direction: column; }
    .page-content { padding: 24px; flex: 1; }
    .form-layout { display: flex; flex-direction: column; gap: 16px; }
    .form-grid { display: grid; gap: 16px; &--2 { grid-template-columns: repeat(2, 1fr); } &--3 { grid-template-columns: repeat(3, 1fr); } }
    .form-grid--span3 { grid-column: span 3; }
  `]
})
export class AvisFormComponent implements OnInit {
  store = inject(AvisStore);
  router = inject(Router);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);

  isEdit = false;
  anneePret = '';
  numeroPret = 0;
  numeroAvisDebit = 0;
  breadcrumbs = ['Gestion de la dette et des dons', 'Gestion des remboursements', 'Avis de débit'];

  get pageTitle(): string {
    return this.isEdit ? 'Modifier l\'avis de débit' : 'Saisie Avis de Débit';
  }

  get submitLabel(): string {
    return this.isEdit ? 'Enregistrer les modifications' : 'Valider l\'avis';
  }

  form: FormGroup = this.fb.group({
    anneePret: ['', Validators.required],
    numeroPret: [null, Validators.required],
    numeroAvisDebit: [null, Validators.required],
    dateAvisDebit: [''],
    objetAvisDebit: [''],
    montantDevise: [null],
    montantDinarAvisDebit: [null],
    montantDeviseAvis: [null],
    montantDeviseB: [null],
    montantEquivalentDevisePret: [null],
    coursConversionDinar: [null],
    codeDevise: [''],
    deviseAvisDebit: [''],
    codeBeneficiaireDeboursement: [''],
    libelleBeneficiaire: [''],
    codeBeneficiairePrestataire: [''],
    libelleBeneficiairePrestataire: [''],
    dateValeurAvisDebit: [''],
    dateCoursConversion: [''],
    dateSaisieAvisDebit: [''],
    referenceAvisDebit: [''],
    referenceEngagement: [''],
    natureDeboursement: [''],
    codeUtilisateurPaiement: [''],
    codeUtilisation: [''],
    numeroDemande: [null],
    numeroMouvementComptable: [null],
    numeroOrdonnanceAdeb: [null],
    flagValide: ['I'],
    observation: ['']
  });

  ngOnInit(): void {
    const params = this.route.snapshot.params;
    if (params['anneePret']) {
      this.isEdit = true;
      this.anneePret = params['anneePret'];
      this.numeroPret = +params['numeroPret'];
      this.numeroAvisDebit = +params['numeroAvisDebit'];
      this.store.loadById({ anneePret: this.anneePret, numeroPret: this.numeroPret, numeroAvisDebit: this.numeroAvisDebit });

      const check = setInterval(() => {
        const item = this.store.selectedItem();
        if (item) {
          clearInterval(check);
          this.patchForm(item);
        }
      }, 100);
    }
  }

  patchForm(item: any): void {
    this.form.patchValue({
      ...item,
      dateAvisDebit: this.apiToInputDate(item.dateAvisDebit),
      dateValeurAvisDebit: this.apiToInputDate(item.dateValeurAvisDebit)
    });
  }

  apiToInputDate(d: string): string {
    if (!d || d.length < 8) return '';
    return `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
  }

  inputToApiDate(d: string): string | null {
    return d ? d.replace(/-/g, '') : null;
  }

  fc(name: string) { return this.form.get(name)!; }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.value;
    const cleansed = Object.keys(v).reduce((acc: any, key) => {
      let val = v[key];
      if (typeof val === 'string') val = val.trim();
      acc[key] = val === '' ? null : val;
      return acc;
    }, {});
    
    const req = {
      ...cleansed,
      dateAvisDebit: this.inputToApiDate(v.dateAvisDebit),
      dateValeurAvisDebit: this.inputToApiDate(v.dateValeurAvisDebit),
      dateCoursConversion: this.inputToApiDate(v.dateCoursConversion),
      dateSaisieAvisDebit: this.inputToApiDate(v.dateSaisieAvisDebit)
    };

    if (this.isEdit) {
      this.store.update({ anneePret: this.anneePret, numeroPret: this.numeroPret, numeroAvisDebit: this.numeroAvisDebit, req, onSuccess: () => this.router.navigate(['/avis']) });
    } else {
      this.store.create({ req, onSuccess: () => this.router.navigate(['/avis']) });
    }
  }

  onDraft(): void { this.form.patchValue({ flagValide: 'I' }); this.onSubmit(); }
  onCancel(): void { this.router.navigate(['/avis']); }
}
