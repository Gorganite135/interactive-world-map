import { Component, inject, signal } from '@angular/core';
import { CountryService } from '../country';
import { Country } from '../country.model';

@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.html',
  styleUrl: './map.css',
})
export class Map {
  private countryService = inject(CountryService);

  selectedCountry = signal<Country | null>(null);
  onCountryClick(event: MouseEvent): void {
  const target = event.target as SVGElement;
  const countryCode = target.id;

  if (countryCode) {
    this.selectCountry(countryCode.toUpperCase());
  }
}

  selectCountry(countryCode: string): void {
    this.countryService.getCountry(countryCode).subscribe({
      next: (country) => {
        this.selectedCountry.set(country);
      },
      error: (error) => {
        console.error('Unable to retrieve country information:', error);
      },
    });
  }
}