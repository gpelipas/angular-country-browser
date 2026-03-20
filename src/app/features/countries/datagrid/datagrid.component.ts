import {
  Component, OnInit, OnDestroy, ViewChild, AfterViewInit,
  NgZone,
  ChangeDetectorRef
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort }            from '@angular/material/sort';
import { MatPaginator }       from '@angular/material/paginator';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { CountriesService, Country } from '../services/countries.service';

@Component({
  selector: 'app-datagrid',
  standalone: false,
  templateUrl: './datagrid.component.html',
  styleUrls:  ['./datagrid.component.scss'],
})
export class DatagridComponent implements OnInit, AfterViewInit, OnDestroy {
  private destroy$ = new Subject<void>();

  @ViewChild(MatSort)      sort!:      MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /* ── Material table datasource ── */
  dataSource = new MatTableDataSource<Country>([]);

  displayedColumns: string[] = [
    'flag', 'name', 'capital', 'region', 'population', 'area', 'expand'
  ];

  /* ── Visible optional columns ── */
  optionalCols: Record<string, boolean> = {
    capital:    true,
    region:     true,
    population: true,
    area:       true,
    languages:  false,
    currencies: false,
  };

  /* ── UI state ── */
  loading   = true;
  error     = '';
  expanded: string | null = null;
  regions:  string[] = [];

  /* ── Filter form ── */
  filterForm = new FormGroup({
    search:  new FormControl(''),
    name:    new FormControl(''),
    capital: new FormControl(''),
    region:  new FormControl(''),
  });

  constructor(private svc: CountriesService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    /* Custom filter predicate — checks all active fields */
    this.dataSource.filterPredicate = (c: Country, filter: string) => {
      const f = JSON.parse(filter) as { search: string; name: string; capital: string; region: string };

      if (f.search) {
        const q = f.search.toLowerCase();
        const hit =
          c.name.common.toLowerCase().includes(q)      ||
          c.name.official.toLowerCase().includes(q)    ||
          (c.capital?.[0] ?? '').toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q)            ||
          (c.subregion ?? '').toLowerCase().includes(q) ||
          Object.values(c.languages ?? {}).some(l => l.toLowerCase().includes(q));
        if (!hit) return false;
      }
      if (f.name    && !c.name.common.toLowerCase().includes(f.name.toLowerCase()))       return false;
      if (f.capital && !(c.capital?.[0] ?? '').toLowerCase().includes(f.capital.toLowerCase())) return false;
      if (f.region  && c.region !== f.region) return false;
      return true;
    };

    this.svc.getAll().pipe(takeUntil(this.destroy$)).subscribe({
      next: data => {
        const sorted = [...data].sort((a, b) => a.name.common.localeCompare(b.name.common));
        
        this.dataSource.data = sorted;
        this.regions = [...new Set(data.map(c => c.region).filter(Boolean))].sort();
        this.loading = false;

        this.updateTotals();

        this.cdr.markForCheck();      


        console.log('loading >', this.loading)
      },
      error: () => {
        this.error = 'Failed to load countries. Please check your connection.';
        this.loading = false;

        this.updateTotals();

        this.cdr.markForCheck();
      }
    });

    /* Debounced filter on form changes */
    this.filterForm.valueChanges
      .pipe(debounceTime(180), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe(v => {

        setTimeout(() => {
          this.dataSource.filter = JSON.stringify({
            search:  v.search  ?? '',
            name:    v.name    ?? '',
            capital: v.capital ?? '',
            region:  v.region  ?? '',
          });
          if (this.paginator) this.paginator.firstPage();

          this.updateTotals();

        },0);

      
      });
  }

  ngAfterViewInit(): void {
    this.dataSource.sort      = this.sort;
    this.dataSource.paginator = this.paginator;

    /* Teach MatSort how to read nested fields */
    this.dataSource.sortingDataAccessor = (item: Country, property: string) => {
      switch (property) {
        case 'name':       return item.name.common;
        case 'capital':    return item.capital?.[0] ?? '';
        case 'region':     return item.region;
        case 'population': return item.population;
        case 'area':       return item.area ?? 0;
        default:           return '';
      }
    };
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }

  /* ── Columns helper ── */
  get activeColumns(): string[] {
    const base = ['flag', 'name'];
    if (this.optionalCols['capital'])    base.push('capital');
    if (this.optionalCols['region'])     base.push('region');
    if (this.optionalCols['population']) base.push('population');
    if (this.optionalCols['area'])       base.push('area');
    if (this.optionalCols['languages'])  base.push('languages');
    if (this.optionalCols['currencies']) base.push('currencies');
    base.push('expand');
    return base;
  }

  /* ── Row expand ── */
  toggleRow(cca3: string): void {
    this.expanded = this.expanded === cca3 ? null : cca3;
  }

  /* ── Clear ── */
  clearAll(): void {
    this.filterForm.reset({ search: '', name: '', capital: '', region: '' });
    this.dataSource.filter = '';
    if (this.paginator) this.paginator.firstPage();
  }

  get hasActiveFilters(): boolean {
    const v = this.filterForm.value;
    return !!(v.search || v.name || v.capital || v.region);
  }

  totalResults = 0;
  totalCountries = 0;

  private updateTotals(): void {
    this.totalResults = this.dataSource.filteredData.length;
    this.totalCountries = this.dataSource.data.length;

    this.cdr.markForCheck();
  }
  
  // @@ never use function for interpolation binding in template 
  // get totalResults(): number { return this.dataSource.filteredData.length; }
  // get totalCountries(): number { return this.dataSource.data.length; }

  /* ── Formatters ── */
  formatPop(n: number): string {
    if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(2) + 'B';
    if (n >= 1_000_000)     return (n / 1_000_000).toFixed(1) + 'M';
    if (n >= 1_000)         return (n / 1_000).toFixed(0) + 'K';
    return n.toLocaleString();
  }

  formatArea(n: number): string {
    return n ? n.toLocaleString() + ' km²' : '—';
  }

  langList(langs: { [k: string]: string } | undefined): string {
    return langs ? Object.values(langs).slice(0, 4).join(', ') : '—';
  }

  currencyList(cur: { [k: string]: { name: string; symbol: string } } | undefined): string {
    return cur ? Object.values(cur).map(c => `${c.name} (${c.symbol})`).join(', ') : '—';
  }

  trackByCode(_i: number, c: Country): string { return c.cca3; }
}
