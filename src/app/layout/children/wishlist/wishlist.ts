import { Component, signal } from '@angular/core';
import { WishlistService } from '../../../shared/service/localstorage.service';
import { PlaceFeature } from '../../../shared/models/place.models';
import { PlaceDetails } from '../../../shared/components/place/place';

@Component({
  selector: 'app-wishlist',
  imports: [PlaceDetails],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.scss',
  standalone: true,
})
export class Wishlist {
  locationsList = signal<PlaceFeature[]>([]);
  selectedPlace = signal<PlaceFeature | null>(null);

  constructor(private wishlistService: WishlistService) {}

  ngOnInit() {
    this.locationsList.set(this.wishlistService.getWishlist());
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
