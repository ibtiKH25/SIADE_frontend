import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Une erreur inattendue s\'est produite.';

      console.error('[API Error]', error.status, error.url, error.error);

      if (error.error?.fieldErrors?.length) {
        message = error.error.fieldErrors
          .map((fe: any) => `${fe.field}: ${fe.message} (valeur rejetée: "${fe.rejectedValue}")`)  
          .join('\n');
      } else if (error.error?.errors?.length) {
        message = error.error.errors.map((e: any) => `${e.field || e.objectName || 'Erreur'}: ${e.defaultMessage || e.message || 'Invalide'}`).join('\n');
      } else if (error.error?.message) {
        message = error.error.message;
      } else if (error.error && typeof error.error === 'object') {
        message = JSON.stringify(error.error, null, 2);
      } else if (error.status === 0) {
        message = 'Impossible de contacter le serveur. Vérifiez votre connexion.';
      } else if (error.status === 404) {
        message = 'Ressource introuvable.';
      } else if (error.status === 409) {
        message = 'Un enregistrement avec cette clé existe déjà.';
      } else if (error.status === 422) {
        message = 'Opération non permise : l\'enregistrement est déjà validé.';
      }

      toastService.error(`Erreur ${error.status || ''}`, message);
      return throwError(() => error);
    })
  );
};
