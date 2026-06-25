export interface GeoapifyResponse {
  type: string;
  features: GeoapifyFeature[];
  query: GeoapifyQuery;
}

export interface GeoapifyFeature {
  type: string;
  properties: GeoapifyProperties;
  geometry: Geometry;
  bbox: number[];
}

export interface GeoapifyProperties {
  country: string;
  country_code: string;
  region: string;
  state: string;
  city: string;

  lon: number;
  lat: number;

  result_type: string;
  formatted: string;
  address_line1: string;
  address_line2: string;

  category: string;

  timezone: Timezone;
  rank: Rank;

  place_id: string;

  datasource: DataSource;

  
  [key: string]: any;
}

export interface DataSource {
  sourcename: string;
  attribution: string;
  license: string;
  url: string;
}

export interface Timezone {
  name: string;
  offset_STD: string;
  offset_STD_seconds: number;
  offset_DST: string;
  offset_DST_seconds: number;
  abbreviation_STD: string;
  abbreviation_DST: string;
}

export interface Rank {
  importance: number;
  popularity: number;
  confidence: number;
  confidence_city_level: number;
  match_type: string;
}

export interface Geometry {
  type: string;
  coordinates: [number, number];
}

export interface GeoapifyQuery {
  text: string;
  parsed: ParsedQuery;
}

export interface ParsedQuery {
  city: string;
  expected_type: string;
}