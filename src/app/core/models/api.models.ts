// ──────────────────────────────────────────────
// Shared / Pagination
// ──────────────────────────────────────────────
export interface Pageable {
  page?: number;
  size?: number;
  sort?: string[];
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface ApiErrorResponse {
  status: number;
  error: string;
  message: string;
  path: string;
  timestamp: string;
  fieldErrors?: FieldError[];
}

export interface FieldError {
  field: string;
  rejectedValue: unknown;
  message: string;
}

// ──────────────────────────────────────────────
// DE_DEBPREV – Demandes de Déboursement Prévisionnel
// ──────────────────────────────────────────────
export interface DeDebprevDto {
  anneePret: string;
  numeroPret: number;
  numeroDemande: number;
  codeBeneficiairePret?: string;
  libelleBeneficiairePret?: string;
  codeBeneficiairePrestataire?: string;
  libelleBeneficiairePrestataire?: string;
  montantDemandeDevise?: number;
  montantDdp?: number;
  montantDemandeDinar?: number;
  dateDemande?: string;
  deviseDemande?: string;
  objetDemande?: string;
  natureDeboursement?: string;
  codeUtilisateur?: string;
  flagValidation?: string;
  flagA?: string;
  anneeGestion?: string;
  chapitre?: number;
  section?: number;
  article?: number;
  paragraphe?: number;
  region?: number;
  sousParagraphe?: number;
  reference?: number;
  dateUtilisateur?: string;
  flag?: string;
  natureDepense?: string;
  codeMarche?: number;
  referenceEngagement?: string;
  flagValidationDemande?: string;
  dateValidation?: string;
  observation?: string;
  delegation?: number;
  titre?: number;
  partie?: number;
  fond?: number;
  uniteOperationnelle?: string;
  activite?: string;
  programme?: string;
  sousProgramme?: string;
}

export interface DeDebprevRequest {
  anneePret: string;
  numeroPret: number;
  numeroDemande: number;
  codeBeneficiairePret?: string;
  libelleBeneficiairePret?: string;
  codeBeneficiairePrestataire?: string;
  libelleBeneficiairePrestataire?: string;
  montantDemandeDevise?: number;
  montantDdp?: number;
  montantDemandeDinar?: number;
  dateDemande?: string;
  deviseDemande?: string;
  objetDemande?: string;
  referenceEngagement?: string;
  natureDeboursement?: string;
  natureDepense?: string;
  codeUtilisateur?: string;
  anneeGestion?: string;
  chapitre?: number;
  section?: number;
  article?: number;
  paragraphe?: number;
  region?: number;
  sousParagraphe?: number;
  reference?: number;
  codeMarche?: number;
  delegation?: number;
  titre?: number;
  partie?: number;
  fond?: number;
  uniteOperationnelle?: string;
  activite?: string;
  programme?: string;
  sousProgramme?: string;
  flagValidationDemande?: string;
  dateValidation?: string;
  observation?: string;
  flagValidation?: string;
  flagA?: string;
}

export interface DeDebprevFilter {
  anneePret?: string;
  numeroPret?: number;
  flagValidationDemande?: string;
  natureDeboursement?: string;
  anneeGestion?: string;
  codeBeneficiairePret?: string;
  natureDepense?: string;
}

// ──────────────────────────────────────────────
// DE_DEBREEL – Avis de Tirage / Avis de Débit
// ──────────────────────────────────────────────
export interface DeDebreelDto {
  anneePret: string;
  numeroPret: number;
  numeroAvisDebit: number;
  dateAvisDebit?: string;
  objetAvisDebit?: string;
  montantDevise?: number;
  dateUtilisateur?: string;
  codeDevise?: string;
  montantDinarAvisDebit?: number;
  ppRem?: string;
  codeUtilisateurPaiement?: string;
  dateModification?: string;
  referenceAvisDebit?: string;
  dateValeurAvisDebit?: string;
  codeBeneficiaireDeboursement?: string;
  libelleBeneficiaire?: string;
  codeBeneficiairePrestataire?: string;
  libelleBeneficiairePrestataire?: string;
  montantDeviseAvis?: number;
  montantDeviseB?: number;
  montantEquivalentDevisePret?: number;
  deviseAvisDebit?: string;
  codeUtilisation?: string;
  dateSaisieAvisDebit?: string;
  numeroDemande?: number;
  natureDeboursement?: string;
  numeroMouvementComptable?: number;
  coursConversionDinar?: number;
  dateValidationParPayeur?: string;
  pdrIn?: string;
  dateCoursConversion?: string;
  observation?: string;
  flagValidation?: string;
  flagValide?: string;
  flag?: string;
  numeroOrdonnanceAdeb?: number;
  dateValidationAvisDebit?: string;
  referenceEngagement?: string;
  montantInitialDevise?: string;
  montantInitialDinar?: string;
  deviseInitiale?: string;
  dateChargementOrdonnanceAdeb?: string;
  dateChargementAvisDebitAdeb?: string;
}

export interface DeDebreelRequest {
  anneePret: string;
  numeroPret: number;
  numeroAvisDebit: number;
  dateAvisDebit?: string;
  objetAvisDebit?: string;
  montantDevise?: number;
  montantDinarAvisDebit?: number;
  montantDeviseAvis?: number;
  montantDeviseB?: number;
  montantEquivalentDevisePret?: number;
  coursConversionDinar?: number;
  codeDevise?: string;
  deviseAvisDebit?: string;
  codeBeneficiaireDeboursement?: string;
  libelleBeneficiaire?: string;
  codeBeneficiairePrestataire?: string;
  libelleBeneficiairePrestataire?: string;
  dateValeurAvisDebit?: string;
  dateCoursConversion?: string;
  dateSaisieAvisDebit?: string;
  dateModification?: string;
  dateValidationParPayeur?: string;
  referenceAvisDebit?: string;
  referenceEngagement?: string;
  natureDeboursement?: string;
  codeUtilisateurPaiement?: string;
  codeUtilisation?: string;
  numeroDemande?: number;
  numeroMouvementComptable?: number;
  numeroOrdonnanceAdeb?: number;
  flagValide?: string;
  flagValidation?: string;
  observation?: string;
  montantInitialDevise?: string;
  montantInitialDinar?: string;
  deviseInitiale?: string;
}

export interface DeDebreelFilter {
  anneePret?: string;
  numeroPret?: number;
  flagValide?: string;
  natureDeboursement?: string;
  codeDevise?: string;
  codeBeneficiaireDeboursement?: string;
  dateAvisDebit?: string;
}
