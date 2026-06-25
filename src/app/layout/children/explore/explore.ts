import { Component, signal } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { switchMap } from 'rxjs';
import { ApiService } from '../../../api.service';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { CATEGORIES } from '../../../shared/constants/location-filter';
import { PlaceFeature } from '../../../shared/models/place.models';
import { CacheService } from '../../../shared/service/cache.service';
import { CommonModule } from '@angular/common';
import { Loader } from '../../../shared/components/loader/loader';
import { WishlistService } from '../../../shared/service/localstorage.service';
import { PlaceDetails } from '../../../shared/components/place/place';

@Component({
  selector: 'app-explore',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatSelectModule, MatButtonModule, CommonModule, Loader, PlaceDetails],
  templateUrl: './explore.html',
  styleUrl: './explore.scss',
  standalone: true,
})
export class Explore {
  isLoading = signal(false)

  categories = CATEGORIES;

  searchForm = new FormGroup({
    location: new FormControl<string>('',{
      nonNullable: true,
      validators: [Validators.required],
    }),
    category: new FormControl<string>(this.categories[0].value, { nonNullable: true }),
  });

  locationsList = signal<PlaceFeature[]>([]);
  selectedPlace = signal<PlaceFeature | null>(null);

  constructor(private apiService: ApiService, private cacheService: CacheService, private wishlistService: WishlistService) {}

  searchPlaces() {
    const { location, category } =
    this.searchForm.getRawValue();

    const cacheValue = this.cacheService.get<PlaceFeature[]>(`${location}_${category}`);

    if (cacheValue) {
      this.locationsList.set(cacheValue);
      return;
    }

    this.isLoading.set(true);
    this.apiService
      .getCityCoordinates(location)
      .pipe(
        switchMap((res) => {
          return this.apiService.getPopularPlaces(res.features[0].geometry.coordinates, category);
        }),
      )
      .subscribe((resp) => {
        this.isLoading.set(false);
        this.locationsList.set(resp.features);

        if (resp.features.length > 0) {
          this.cacheService.set(`${location}_${category}`, resp.features);
        }
      });
  }

  toggleWishlist(place: PlaceFeature) {
    this.wishlistService.toggleWishlist(place);
  }

  isInWishlist(place: PlaceFeature) {
   return this.wishlistService.isInWishlist(place);
  }

  viewDetails(place: PlaceFeature) {
    this.selectedPlace.set(place);
  }
  closeDetails() { this.selectedPlace.set(null); }
}
