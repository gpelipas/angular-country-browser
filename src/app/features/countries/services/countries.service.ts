import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Country {
  cca3: string;
  name: { common: string; official: string };
  flags: { svg: string; png: string; alt: string };
  region: string;
  subregion: string;
  population: number;
  area: number;
  capital: string[];
  languages: { [code: string]: string };
  currencies: { [code: string]: { name: string; symbol: string } };
  independent: boolean;
  unMember: boolean;
  timezones: string[];
  tld: string[];
}

export type SortField = 'name' | 'region' | 'population' | 'area' | 'capital';
export type SortDir   = 'asc' | 'desc';

@Injectable()
export class CountriesService {
  // private readonly API = 'https://restcountries.com/v3.1/all?fields=cca3,name,flags,region,subregion,population,area,capital,languages,currencies,independent,unMember,timezones,tld';
  private readonly API = 'https://restcountries.com/v3.1/all?fields=name,region,population,area,capital,languages,flags,currencies';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Country[]> {
    return this.http.get<Country[]>(this.API);
  }
}
