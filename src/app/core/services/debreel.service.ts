import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  DeDebreelDto,
  DeDebreelRequest,
  DeDebreelFilter,
  PageResponse,
  Pageable
} from '../models/api.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DebreelService {
  private readonly base = `${environment.apiUrl}/api/v1/debreel`;

  constructor(private http: HttpClient) {}

  findAll(filter: DeDebreelFilter, pageable: Pageable): Observable<PageResponse<DeDebreelDto>> {
    let params = new HttpParams();
    if (filter.anneePret) params = params.set('filter.anneePret', filter.anneePret);
    if (filter.numeroPret != null) params = params.set('filter.numeroPret', filter.numeroPret!.toString());
    if (filter.flagValide) params = params.set('filter.flagValide', filter.flagValide);
    if (filter.natureDeboursement) params = params.set('filter.natureDeboursement', filter.natureDeboursement);
    if (filter.codeDevise) params = params.set('filter.codeDevise', filter.codeDevise);
    if (filter.codeBeneficiaireDeboursement) params = params.set('filter.codeBeneficiaireDeboursement', filter.codeBeneficiaireDeboursement);
    if (filter.dateAvisDebit) params = params.set('filter.dateAvisDebit', filter.dateAvisDebit);
    if (pageable.page != null) params = params.set('page', pageable.page.toString());
    if (pageable.size != null) params = params.set('size', pageable.size.toString());
    if (pageable.sort?.length) pageable.sort.forEach(s => { params = params.append('sort', s); });

    return this.http.get<PageResponse<DeDebreelDto>>(this.base, { params });
  }

  findById(anneePret: string, numeroPret: number, numeroAvisDebit: number): Observable<DeDebreelDto> {
    return this.http.get<DeDebreelDto>(`${this.base}/${anneePret}/${numeroPret}/${numeroAvisDebit}`);
  }

  create(req: DeDebreelRequest): Observable<DeDebreelDto> {
    return this.http.post<DeDebreelDto>(this.base, req);
  }

  update(anneePret: string, numeroPret: number, numeroAvisDebit: number, req: DeDebreelRequest): Observable<DeDebreelDto> {
    return this.http.put<DeDebreelDto>(`${this.base}/${anneePret}/${numeroPret}/${numeroAvisDebit}`, req);
  }

  delete(anneePret: string, numeroPret: number, numeroAvisDebit: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${anneePret}/${numeroPret}/${numeroAvisDebit}`);
  }

  validate(anneePret: string, numeroPret: number, numeroAvisDebit: number): Observable<DeDebreelDto> {
    return this.http.patch<DeDebreelDto>(`${this.base}/${anneePret}/${numeroPret}/${numeroAvisDebit}/validate`, {});
  }
}
