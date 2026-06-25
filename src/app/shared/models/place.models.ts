export interface PlacesResponse {
  type: string;
  features: PlaceFeature[];
}

export interface PlaceFeature {
  type: string;
  properties: PlaceProperties;
  geometry: Geometry;
}

export interface PlaceProperties {
  place_id: string;

  name?: string;
  formatted?: string;

  country?: string;
  country_code?: string;
  city?: string;

  lat: number;
  lon: number;

  categories: string[];
  datasource: DataSource;

  details?: string[];
  website?: string;
  phone?: string;

  distance?: number;


  [key: string]: any;
}

export interface Geometry {
  type: string;
  coordinates: [number, number];
}

export interface DataSource {
  sourcename: string;
  attribution: string;
  license: string;
  url: string;
}