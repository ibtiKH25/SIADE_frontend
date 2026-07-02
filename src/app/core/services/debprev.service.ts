import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  DeDebprevDto,
  DeDebprevRequest,
  DeDebprevFilter,
  PageResponse,
  Pageable
} from '../models/api.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DebprevService {
  private readonly base = `${environment.apiUrl}/api/v1/debprev`;

  constructor(private http: HttpClient) {}

  findAll(filter: DeDebprevFilter, pageable: Pageable): Observable<PageResponse<DeDebprevDto>> {
    let params = new HttpParams();
    // Filter params
    if (filter.anneePret) params = params.set('filter.anneePret', filter.anneePret);
    if (filter.numeroPret != null) params = params.set('filter.numeroPret', filter.numeroPret.toString());
    if (filter.flagValidationDemande) params = params.set('filter.flagValidationDemande', filter.flagValidationDemande);
    if (filter.natureDeboursement) params = params.set('filter.natureDeboursement', filter.natureDeboursement);
    if (filter.anneeGestion) params = params.set('filter.anneeGestion', filter.anneeGestion);
    if (filter.codeBeneficiairePret) params = params.set('filter.codeBeneficiairePret', filter.codeBeneficiairePret);
    if (filter.natureDepense) params = params.set('filter.natureDepense', filter.natureDepense);
    // Pageable params
    if (pageable.page != null) params = params.set('page', pageable.page.toString());
    if (pageable.size != null) params = params.set('size', pageable.size.toString());
    if (pageable.sort?.length) pageable.sort.forEach(s => { params = params.append('sort', s); });

    return this.http.get<PageResponse<DeDebprevDto>>(this.base, { params });
  }

  findById(anneePret: string, numeroPret: number, numeroDemande: number): Observable<DeDebprevDto> {
    return this.http.get<DeDebprevDto>(`${this.base}/${anneePret}/${numeroPret}/${numeroDemande}`);
  }

  create(req: DeDebprevRequest): Observable<DeDebprevDto> {
    return this.http.post<DeDebprevDto>(this.base, req);
  }

  update(anneePret: string, numeroPret: number, numeroDemande: number, req: DeDebprevRequest): Observable<DeDebprevDto> {
    return this.http.put<DeDebprevDto>(`${this.base}/${anneePret}/${numeroPret}/${numeroDemande}`, req);
  }

  delete(anneePret: string, numeroPret: number, numeroDemande: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${anneePret}/${numeroPret}/${numeroDemande}`);
  }

  validate(anneePret: string, numeroPret: number, numeroDemande: number): Observable<DeDebprevDto> {
    return this.http.patch<DeDebprevDto>(`${this.base}/${anneePret}/${numeroPret}/${numeroDemande}/validate`, {});
  }
}
