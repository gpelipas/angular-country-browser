import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Angular Material
import { MatTableModule }       from '@angular/material/table';
import { MatSortModule }        from '@angular/material/sort';
import { MatPaginatorModule }   from '@angular/material/paginator';
import { MatInputModule }       from '@angular/material/input';
import { MatFormFieldModule }   from '@angular/material/form-field';
import { MatSelectModule }      from '@angular/material/select';
import { MatButtonModule }      from '@angular/material/button';
import { MatIconModule }        from '@angular/material/icon';
import { MatChipsModule }       from '@angular/material/chips';
import { MatTooltipModule }     from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule }        from '@angular/material/card';

import { DatagridComponent } from './datagrid/datagrid.component';
import { CountriesService }  from './services/countries.service';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'; 

const MAT_MODULES = [
  MatTableModule,
  MatSortModule,
  MatPaginatorModule,
  MatInputModule,
  MatFormFieldModule,
  MatSelectModule,
  MatButtonModule,
  MatIconModule,
  MatChipsModule,
  MatTooltipModule,
  MatProgressSpinnerModule,
  MatCardModule,
  BrowserAnimationsModule,
];

@NgModule({
  declarations: [DatagridComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    ...MAT_MODULES,
  ],
  providers: [CountriesService, provideAnimationsAsync()],
  exports:  [DatagridComponent],
})
export class CountriesModule {}
