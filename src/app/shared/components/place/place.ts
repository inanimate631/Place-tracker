import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaceFeature } from '../../../shared/models/place.models';

@Component({
  selector: 'app-place-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './place.html',
  styleUrl: './place.scss',
})
export class PlaceDetails {
  @Input() place!: PlaceFeature;
  @Output() close = new EventEmitter<void>();
  @Output() wishlistToggle = new EventEmitter<PlaceFeature>();
  @Input() isInWishlist = false;

  onOverlayClick(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('details-overlay')) {
      this.close.emit();
    }
  }

  onWishlist() {
    this.wishlistToggle.emit(this.place);
  }
}
