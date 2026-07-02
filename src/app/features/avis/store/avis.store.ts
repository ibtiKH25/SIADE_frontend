import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap, catchError, EMPTY } from 'rxjs';
import { computed } from '@angular/core';
import { DeDebreelDto, DeDebreelFilter, DeDebreelRequest, Pageable, PageResponse } from '../../../core/models/api.models';
import { DebreelService } from '../../../core/services/debreel.service';
import { ToastService } from '../../../core/services/toast.service';

export interface AvisState {
  items: DeDebreelDto[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  filter: DeDebreelFilter;
  loading: boolean;
  saving: boolean;
  error: string | null;
  selectedItem: DeDebreelDto | null;
}

const initialState: AvisState = {
  items: [],
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  pageSize: 10,
  filter: {},
  loading: false,
  saving: false,
  error: null,
  selectedItem: null
};

export const AvisStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed((state) => ({
    validatedCount: computed(() => state.items().filter(i => i.flagValide === 'A').length),
    isEmpty: computed(() => !state.loading() && state.items().length === 0),
    pageable: computed((): Pageable => ({ page: state.currentPage(), size: state.pageSize() }))
  })),

  withMethods((store, svc = inject(DebreelService), toast = inject(ToastService)) => ({

    loadPage: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() =>
          svc.findAll(store.filter(), store.pageable()).pipe(
            tap((page: PageResponse<DeDebreelDto>) => patchState(store, {
              items: page.content,
              totalElements: page.totalElements,
              totalPages: page.totalPages,
              loading: false
            })),
            catchError((e: Error) => {
              patchState(store, { loading: false, error: e.message });
              return EMPTY;
            })
          )
        )
      )
    ),

    setFilter(filter: DeDebreelFilter): void {
      patchState(store, { filter, currentPage: 0 });
    },

    setPage(page: number): void {
      patchState(store, { currentPage: page });
    },

    setPageSize(size: number): void {
      patchState(store, { pageSize: size, currentPage: 0 });
    },

    setSelectedItem(item: DeDebreelDto | null): void {
      patchState(store, { selectedItem: item });
    },

    create: rxMethod<{ req: DeDebreelRequest; onSuccess: () => void }>(
      pipe(
        tap(() => patchState(store, { saving: true })),
        switchMap(({ req, onSuccess }) =>
          svc.create(req).pipe(
            tap((_: DeDebreelDto) => {
              patchState(store, { saving: false });
              toast.success('Avis créé', 'L\'avis de débit a été enregistré avec succès.');
              onSuccess();
            }),
            catchError(() => { patchState(store, { saving: false }); return EMPTY; })
          )
        )
      )
    ),

    update: rxMethod<{ anneePret: string; numeroPret: number; numeroAvisDebit: number; req: DeDebreelRequest; onSuccess: () => void }>(
      pipe(
        tap(() => patchState(store, { saving: true })),
        switchMap(({ anneePret, numeroPret, numeroAvisDebit, req, onSuccess }) =>
          svc.update(anneePret, numeroPret, numeroAvisDebit, req).pipe(
            tap((_: DeDebreelDto) => {
              patchState(store, { saving: false });
              toast.success('Avis mis à jour', 'Les modifications ont été sauvegardées.');
              onSuccess();
            }),
            catchError(() => { patchState(store, { saving: false }); return EMPTY; })
          )
        )
      )
    ),

    delete: rxMethod<{ anneePret: string; numeroPret: number; numeroAvisDebit: number; onSuccess: () => void }>(
      pipe(
        switchMap(({ anneePret, numeroPret, numeroAvisDebit, onSuccess }) =>
          svc.delete(anneePret, numeroPret, numeroAvisDebit).pipe(
            tap(() => { toast.success('Avis supprimé'); onSuccess(); }),
            catchError(() => EMPTY)
          )
        )
      )
    ),

    validate: rxMethod<{ anneePret: string; numeroPret: number; numeroAvisDebit: number; onSuccess: () => void }>(
      pipe(
        tap(() => patchState(store, { saving: true })),
        switchMap(({ anneePret, numeroPret, numeroAvisDebit, onSuccess }) =>
          svc.validate(anneePret, numeroPret, numeroAvisDebit).pipe(
            tap((_: DeDebreelDto) => {
              patchState(store, { saving: false });
              toast.success('Avis validé', 'L\'avis de débit a été validé avec succès.');
              onSuccess();
            }),
            catchError(() => { patchState(store, { saving: false }); return EMPTY; })
          )
        )
      )
    ),

    loadById: rxMethod<{ anneePret: string; numeroPret: number; numeroAvisDebit: number }>(
      pipe(
        tap(() => patchState(store, { loading: true, selectedItem: null })),
        switchMap(({ anneePret, numeroPret, numeroAvisDebit }) =>
          svc.findById(anneePret, numeroPret, numeroAvisDebit).pipe(
            tap((item: DeDebreelDto) => patchState(store, { selectedItem: item, loading: false })),
            catchError(() => { patchState(store, { loading: false }); return EMPTY; })
          )
        )
      )
    )
  }))
);
