import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../environments/environment';
import { GeoapifyResponse } from './shared/models/city.models';
import { Observable } from 'rxjs';
import { PlacesResponse } from './shared/models/place.models';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private readonly httpService: HttpClient) {}

  getCityCoordinates(location: string) {
    return this.httpService.get<GeoapifyResponse>(
      `https://api.geoapify.com/v1/geocode/search?text=${location}&limit=1&apiKey=${environment.placesApiToken}`,
    );
  }

  getPopularPlaces(coordinates: [number, number], category: string) {
    const [lon, lat] = coordinates;

    const categories =
      category === 'all'
        ? 'tourism.sights,tourism.attraction,entertainment.museum,heritage,leisure.park,natural,beach'
        : category;

    return this.httpService.get<PlacesResponse>(
      `https://api.geoapify.com/v2/places?categories=${categories}&bias=proximity:${lon},${lat}&limit=20&apiKey=${environment.placesApiToken}`,
    );
  }

  getPlaceDetails(placeId: string) {
    return this.httpService.get(`https://api.geoapify.com/v2/place-details?id=${placeId}&features=details,details.names&apiKey=${environment.placesApiToken}`);
  }
}
