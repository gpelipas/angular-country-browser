import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { CountriesModule } from './features/countries/countries.module';

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    CountriesModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
