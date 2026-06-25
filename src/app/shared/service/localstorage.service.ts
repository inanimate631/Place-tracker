import { Injectable } from '@angular/core';
import { PlaceFeature } from '../models/place.models';
import { WISHLIST_KEY } from '../constants/localstorage.key';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  setPlaceToWishlist(place: PlaceFeature) {
    const wishlist = this.getWishlist();
    wishlist.push(place);

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }

  getWishlist(): PlaceFeature[] {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? '[]');
  }

  deletePlace(place: PlaceFeature) {
    let wishlist = this.getWishlist();
    wishlist = wishlist.filter((item) => item.properties.place_id !== place.properties.place_id);

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }

  isInWishlist(place: PlaceFeature) {
    return this.getWishlist().some(
      (item) => item.properties.place_id === place.properties.place_id,
    );
  }

  toggleWishlist(place: PlaceFeature): void {
    this.isInWishlist(place) ? this.deletePlace(place) : this.setPlaceToWishlist(place);
  }
}
