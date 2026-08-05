import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Country } from './country.model';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://api.worldbank.org/v2/country';

  getCountry(countryCode: string): Observable<Country> {
    return this.http
      .get<any[]>(`${this.apiUrl}/${countryCode}?format=json`)
      .pipe(
        map(response => {
          const country = response[1][0];

          return {
            name: country.name,
            capital: country.capitalCity,
            region: country.region.value,
            incomeLevel: country.incomeLevel.value,
            iso2Code: country.iso2Code,
            longitude: country.longitude
          };
        })
      );
  }
}