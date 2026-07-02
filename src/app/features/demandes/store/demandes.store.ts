import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap, catchError, EMPTY } from 'rxjs';
import { computed } from '@angular/core';
import { DeDebprevDto, DeDebprevFilter, DeDebprevRequest, Pageable, PageResponse } from '../../../core/models/api.models';
import { DebprevService } from '../../../core/services/debprev.service';
import { ToastService } from '../../../core/services/toast.service';

export interface DemandesState {
  items: DeDebprevDto[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  filter: DeDebprevFilter;
  loading: boolean;
  saving: boolean;
  error: string | null;
  selectedItem: DeDebprevDto | null;
}

const initialState: DemandesState = {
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

export const DemandesStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed((state) => ({
    validatedCount: computed(() => state.items().filter(i => i.flagValidationDemande === 'A').length),
    pendingCount: computed(() => state.items().filter(i => i.flagValidationDemande !== 'A').length),
    isEmpty: computed(() => !state.loading() && state.items().length === 0),
    pageable: computed((): Pageable => ({ page: state.currentPage(), size: state.pageSize() }))
  })),

  withMethods((store, svc = inject(DebprevService), toast = inject(ToastService)) => ({

    loadPage: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() =>
          svc.findAll(store.filter(), store.pageable()).pipe(
            tap((page: PageResponse<DeDebprevDto>) => patchState(store, {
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

    setFilter(filter: DeDebprevFilter): void {
      patchState(store, { filter, currentPage: 0 });
    },

    setPage(page: number): void {
      patchState(store, { currentPage: page });
    },

    setPageSize(size: number): void {
      patchState(store, { pageSize: size, currentPage: 0 });
    },

    setSelectedItem(item: DeDebprevDto | null): void {
      patchState(store, { selectedItem: item });
    },

    create: rxMethod<{ req: DeDebprevRequest; onSuccess: () => void }>(
      pipe(
        tap(() => patchState(store, { saving: true })),
        switchMap(({ req, onSuccess }) =>
          svc.create(req).pipe(
            tap((_: DeDebprevDto) => {
              patchState(store, { saving: false });
              toast.success('Demande créée', 'La demande a été enregistrée avec succès.');
              onSuccess();
            }),
            catchError(() => { patchState(store, { saving: false }); return EMPTY; })
          )
        )
      )
    ),

    update: rxMethod<{ anneePret: string; numeroPret: number; numeroDemande: number; req: DeDebprevRequest; onSuccess: () => void }>(
      pipe(
        tap(() => patchState(store, { saving: true })),
        switchMap(({ anneePret, numeroPret, numeroDemande, req, onSuccess }) =>
          svc.update(anneePret, numeroPret, numeroDemande, req).pipe(
            tap((_: DeDebprevDto) => {
              patchState(store, { saving: false });
              toast.success('Demande mise à jour', 'Les modifications ont été sauvegardées.');
              onSuccess();
            }),
            catchError(() => { patchState(store, { saving: false }); return EMPTY; })
          )
        )
      )
    ),

    delete: rxMethod<{ anneePret: string; numeroPret: number; numeroDemande: number; onSuccess: () => void }>(
      pipe(
        switchMap(({ anneePret, numeroPret, numeroDemande, onSuccess }) =>
          svc.delete(anneePret, numeroPret, numeroDemande).pipe(
            tap(() => { toast.success('Demande supprimée'); onSuccess(); }),
            catchError(() => EMPTY)
          )
        )
      )
    ),

    validate: rxMethod<{ anneePret: string; numeroPret: number; numeroDemande: number; onSuccess: () => void }>(
      pipe(
        tap(() => patchState(store, { saving: true })),
        switchMap(({ anneePret, numeroPret, numeroDemande, onSuccess }) =>
          svc.validate(anneePret, numeroPret, numeroDemande).pipe(
            tap((_: DeDebprevDto) => {
              patchState(store, { saving: false });
              toast.success('Demande validée', 'La demande a été validée avec succès.');
              onSuccess();
            }),
            catchError(() => { patchState(store, { saving: false }); return EMPTY; })
          )
        )
      )
    ),

    loadById: rxMethod<{ anneePret: string; numeroPret: number; numeroDemande: number }>(
      pipe(
        tap(() => patchState(store, { loading: true, selectedItem: null })),
        switchMap(({ anneePret, numeroPret, numeroDemande }) =>
          svc.findById(anneePret, numeroPret, numeroDemande).pipe(
            tap((item: DeDebprevDto) => patchState(store, { selectedItem: item, loading: false })),
            catchError(() => { patchState(store, { loading: false }); return EMPTY; })
          )
        )
      )
    )
  }))
);
