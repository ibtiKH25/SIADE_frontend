import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DemandesStore } from '../store/demandes.store';
import { DebprevService } from '../../../core/services/debprev.service';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { FormSectionComponent } from '../../../shared/components/form-section/form-section.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';

@Component({
  selector: 'app-demandes-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    SidebarComponent, HeaderComponent, PageHeaderComponent,
    FormSectionComponent, ToastComponent
  ],
  template: `
    <div class="app-layout">
      <app-sidebar [activeRoute]="'/demandes'"></app-sidebar>

      <div class="main-area">
        <app-header [breadcrumbs]="breadcrumbs"></app-header>

        <main class="page-content">
          <app-page-header
            [title]="isEdit ? 'Modifier la demande' : 'Saisie demande de déboursement'"
            subtitle="Formulaire d'enregistrement des nouvelles demandes de déboursement liées aux accords de prêts internationaux et engagements étatiques."
            icon="payments"
          ></app-page-header>

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-layout">

            <!-- INFORMATIONS GÉNÉRALES -->
            <app-form-section title="Informations Générales" icon="info">
              <div class="form-grid form-grid--2">
                <div class="form-group">
                  <label for="numeroDemande">Demande N°</label>
                  <input id="numeroDemande" type="number" class="form-control" formControlName="numeroDemande" placeholder="ex: 1">
                  <span class="field-error" *ngIf="fc('numeroDemande').invalid && fc('numeroDemande').touched">Champ requis (entier ≥ 1)</span>
                </div>
                <div class="form-group">
                  <label for="anneePret">Année Prêt</label>
                  <input id="anneePret" type="text" class="form-control" formControlName="anneePret" placeholder="ex: 2026" maxlength="4">
                  <small class="field-hint">Année sur 4 chiffres (ex: 2026)</small>
                  <span class="field-error" *ngIf="fc('anneePret').invalid && fc('anneePret').touched">Champ requis</span>
                </div>
                <div class="form-group">
                  <label for="numeroPret">Numéro Prêt</label>
                  <input id="numeroPret" type="number" class="form-control" formControlName="numeroPret" placeholder="ex: 1">
                  <span class="field-error" *ngIf="fc('numeroPret').invalid && fc('numeroPret').touched">Champ requis (entier ≥ 1)</span>
                </div>
              </div>
            </app-form-section>

            <!-- BÉNÉFICIAIRE & FOURNISSEUR -->
            <app-form-section title="Bénéficiaire & Fournisseur" icon="people">
              <div class="form-grid form-grid--2">
                <div class="form-group">
                  <label for="referenceEngagement">Réf engagement</label>
                  <input id="referenceEngagement" type="text" class="form-control" formControlName="referenceEngagement" placeholder="" maxlength="18">
                </div>
                <div class="form-group">
                  <label for="numeroDemande2">Numéro</label>
                  <input id="numeroDemande2" type="number" class="form-control" formControlName="numeroDemande" placeholder="0" [readonly]="true">
                </div>
                <div class="form-group">
                  <label for="natureDepense">Nature dépense</label>
                  <select id="natureDepense" class="form-control" formControlName="natureDepense">
                    <option value="">Sélectionner une nature</option>
                    <option value="1">Investissement</option>
                    <option value="2">Fonctionnement</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="codeMarche">Code marché</label>
                  <input id="codeMarche" type="number" class="form-control" formControlName="codeMarche" placeholder="0000">
                </div>
                <div class="form-group">
                  <label for="codeBeneficiairePret">Code bénéficiaire</label>
                  <input id="codeBeneficiairePret" type="text" class="form-control" formControlName="codeBeneficiairePret" placeholder="Saisir le bénéficiaire...">
                </div>
                <div class="form-group">
                  <label for="libelleBeneficiairePret">Libellé bénéficiaire</label>
                  <input id="libelleBeneficiairePret" type="text" class="form-control" formControlName="libelleBeneficiairePret" placeholder="Libellé...">
                </div>
                <div class="form-group">
                  <label for="codeBeneficiairePrestataire">Code fournisseur</label>
                  <input id="codeBeneficiairePrestataire" type="text" class="form-control" formControlName="codeBeneficiairePrestataire" placeholder="Matricule de fournisseur">
                </div>
                <div class="form-group">
                  <label for="libelleBeneficiairePrestataire">R. Sociale</label>
                  <input id="libelleBeneficiairePrestataire" type="text" class="form-control" formControlName="libelleBeneficiairePrestataire" placeholder="Raison sociale...">
                </div>
              </div>
            </app-form-section>

            <!-- CLASSIFICATION BUDGÉTAIRE -->
            <app-form-section title="Classification Budgétaire" icon="grid_view">
              <div class="form-grid form-grid--4">
                <div class="form-group">
                  <label for="anneeGestion">Année gestion</label>
                  <input id="anneeGestion" type="text" class="form-control" formControlName="anneeGestion" placeholder="2026" maxlength="4">
                </div>
                <div class="form-group">
                  <label for="chapitre">Chapitre</label>
                  <input id="chapitre" type="number" class="form-control" formControlName="chapitre" placeholder="0">
                </div>
                <div class="form-group">
                  <label for="section">Section</label>
                  <input id="section" type="number" class="form-control" formControlName="section" placeholder="0">
                </div>
                <div class="form-group">
                  <label for="programme">Programme</label>
                  <input id="programme" type="text" class="form-control" formControlName="programme" placeholder="A" maxlength="1">
                </div>
                <div class="form-group">
                  <label for="sousProgramme">S.Programme</label>
                  <input id="sousProgramme" type="text" class="form-control" formControlName="sousProgramme" placeholder="A" maxlength="1">
                </div>
                <div class="form-group">
                  <label for="uniteOperationnelle">Unité Op</label>
                  <input id="uniteOperationnelle" type="text" class="form-control" formControlName="uniteOperationnelle" placeholder="A" maxlength="1">
                </div>
                <div class="form-group">
                  <label for="activite">Activité</label>
                  <input id="activite" type="text" class="form-control" formControlName="activite" placeholder="A" maxlength="1">
                </div>
                <div class="form-group">
                  <label for="article">Article</label>
                  <input id="article" type="number" class="form-control" formControlName="article" placeholder="0">
                </div>
                <div class="form-group">
                  <label for="paragraphe">Paragraphe</label>
                  <input id="paragraphe" type="number" class="form-control" formControlName="paragraphe" placeholder="0">
                </div>
                <div class="form-group">
                  <label for="region">Région</label>
                  <input id="region" type="number" class="form-control" formControlName="region" placeholder="0">
                </div>
                <div class="form-group">
                  <label for="sousParagraphe">S.Parag</label>
                  <input id="sousParagraphe" type="number" class="form-control" formControlName="sousParagraphe" placeholder="0">
                </div>
                <div class="form-group form-grid--span2">
                  <label for="objetDemande">Libellé</label>
                  <input id="objetDemande" type="text" class="form-control" formControlName="objetDemande" placeholder="Saisir le libellé de l'opération..." maxlength="50">
                </div>
              </div>
            </app-form-section>

            <!-- DÉTAILS FINANCIERS -->
            <app-form-section title="Détails Financiers" icon="monetization_on">
              <div class="form-grid form-grid--3">
                <div class="form-group">
                  <label for="reference">Réf Locale</label>
                  <input id="reference" type="number" class="form-control" formControlName="reference" placeholder="0">
                </div>
                <div class="form-group">
                  <label for="deviseDemande">Devise</label>
                  <select id="deviseDemande" class="form-control" formControlName="deviseDemande">
                    <option value="">Sélectionner...</option>
                    <option value="TND">TND - Dinar Tunisien</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="USD">USD - Dollar américain</option>
                    <option value="JPY">JPY - Yen Japonais</option>
                    <option value="GBP">GBP - Livre Sterling</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="dateDemande">Date</label>
                  <input id="dateDemande" type="date" class="form-control" formControlName="dateDemande">
                </div>
                <div class="form-group">
                  <label for="montantDemandeDevise">MT demande (Devise)</label>
                  <input id="montantDemandeDevise" type="number" step="0.001" class="form-control" formControlName="montantDemandeDevise" placeholder="0.000">
                </div>
                <div class="form-group">
                  <label for="montantDemandeDinar">Montant TND</label>
                  <input id="montantDemandeDinar" type="number" step="0.001" class="form-control" formControlName="montantDemandeDinar" placeholder="0.000">
                </div>
                <div class="form-group">
                  <label for="natureDeboursement">Nature</label>
                  <select id="natureDeboursement" class="form-control" formControlName="natureDeboursement">
                    <option value="">Sélectionner une nature</option>
                    <option value="FIN">FIN</option>
                    <option value="FRL">FRL</option>
                    <option value="COM">COM</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="observation">Observation</label>
                  <textarea id="observation" class="form-control" formControlName="observation" placeholder="Observations..." rows="2" maxlength="50"></textarea>
                </div>
              </div>
            </app-form-section>

            <!-- ACTIONS -->
            <div class="form-actions">
              <button type="button" class="btn btn-outline-amber" id="cancel-form-btn" (click)="onCancel()">
                Annuler
              </button>
              <button type="button" class="btn btn-outline" id="draft-form-btn" (click)="onDraft()">
                Brouillon
              </button>
              <button type="submit" class="btn btn-primary" id="submit-form-btn" [disabled]="store.saving()">
                <span class="material-icons">check_circle</span>
                {{ isEdit ? 'Enregistrer les modifications' : 'Valider la demande' }}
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

    .form-layout {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-grid {
      display: grid;
      gap: 16px;
      &--2 { grid-template-columns: repeat(2, 1fr); }
      &--3 { grid-template-columns: repeat(3, 1fr); }
      &--4 { grid-template-columns: repeat(4, 1fr); }
    }

    .form-grid--span2 { grid-column: span 2; }
    .field-hint { display: block; font-size: 11px; color: var(--color-text-muted, #8a9bb0); margin-top: 4px; }
  `]
})
export class DemandesFormComponent implements OnInit {
  store = inject(DemandesStore);
  svc = inject(DebprevService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);

  isEdit = false;
  anneePret = '';
  numeroPret = 0;
  numeroDemande = 0;
  breadcrumbs = ['Gestion de la dette et des dons', 'Gestion des remboursements', 'Saisie demande de déboursement'];

  form: FormGroup = this.fb.group({
    anneePret: ['', Validators.required],
    numeroPret: [null, Validators.required],
    numeroDemande: [null, Validators.required],
    codeBeneficiairePret: [''],
    libelleBeneficiairePret: [''],
    codeBeneficiairePrestataire: [''],
    libelleBeneficiairePrestataire: [''],
    montantDemandeDevise: [null],
    montantDdp: [null],
    montantDemandeDinar: [null],
    dateDemande: [''],
    deviseDemande: [''],
    objetDemande: [''],
    referenceEngagement: [''],
    natureDeboursement: [''],
    natureDepense: [''],
    codeUtilisateur: [''],
    anneeGestion: [''],
    chapitre: [null],
    section: [null],
    article: [null],
    paragraphe: [null],
    region: [null],
    sousParagraphe: [null],
    reference: [null],
    codeMarche: [null],
    programme: [''],
    sousProgramme: [''],
    uniteOperationnelle: [''],
    activite: [''],
    observation: [''],
    flagValidationDemande: ['I']
  });

  ngOnInit(): void {
    const params = this.route.snapshot.params;
    if (params['anneePret']) {
      this.isEdit = true;
      this.anneePret = params['anneePret'];
      this.numeroPret = +params['numeroPret'];
      this.numeroDemande = +params['numeroDemande'];
      this.store.loadById({ anneePret: this.anneePret, numeroPret: this.numeroPret, numeroDemande: this.numeroDemande });

      // Wait for selectedItem to populate
      const checkItem = setInterval(() => {
        const item = this.store.selectedItem();
        if (item) {
          clearInterval(checkItem);
          this.patchForm(item);
        }
      }, 100);
    }
  }

  patchForm(item: any): void {
    const dateDemande = item.dateDemande ? this.apiToInputDate(item.dateDemande) : '';
    this.form.patchValue({ ...item, dateDemande });
  }

  apiToInputDate(d: string): string {
    if (!d || d.length < 8) return '';
    return `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
  }

  inputToApiDate(d: string): string | null {
    if (!d) return null;
    return d.replace(/-/g, '');
  }

  fc(name: string) { return this.form.get(name)!; }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.value;
    // Cleanse empty strings to null and trim spaces for backend validation
    const cleansed = Object.keys(v).reduce((acc: any, key) => {
      let val = v[key];
      if (typeof val === 'string') val = val.trim();
      acc[key] = val === '' ? null : val;
      return acc;
    }, {});
    const req = { ...cleansed, dateDemande: this.inputToApiDate(v.dateDemande) };

    if (this.isEdit) {
      this.store.update({ anneePret: this.anneePret, numeroPret: this.numeroPret, numeroDemande: this.numeroDemande, req, onSuccess: () => this.router.navigate(['/demandes']) });
    } else {
      this.store.create({ req, onSuccess: () => this.router.navigate(['/demandes']) });
    }
  }

  onDraft(): void {
    this.form.patchValue({ flagValidationDemande: 'I' });
    this.onSubmit();
  }

  onCancel(): void { this.router.navigate(['/demandes']); }
}
