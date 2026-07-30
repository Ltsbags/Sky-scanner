export type TripType = 'oneWay' | 'roundTrip' | 'multiCity';

export type TravelClass = 'economy' | 'premiumEconomy' | 'business' | 'first';

export interface FlightSearchQuery {
  fromCity: string;
  fromCode: string;
  toCity: string;
  toCode: string;
  departDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  travelClass: TravelClass;
  tripType: TripType;
}

export interface FlightProvider {
  name: string;
  price: number;
  badge?: string; // 'Cheapest', 'Fastest', 'Official Airline', 'Best Value'
  deepLink: string;
  rating: number;
}

export interface FlightSegment {
  departureAirport: string;
  departureCode: string;
  departureTime: string;
  arrivalAirport: string;
  arrivalCode: string;
  arrivalTime: string;
  duration: string;
  flightNumber: string;
  aircraft: string;
}

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightCode: string;
  departureCity: string;
  departureCode: string;
  departureTime: string;
  arrivalCity: string;
  arrivalCode: string;
  arrivalTime: string;
  duration: string;
  stops: number; // 0 = direct, 1 = 1 stop, 2 = 2+ stops
  stopDetails?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  cabinClass: TravelClass;
  carbonKg: number;
  baggageIncluded: boolean;
  score: number; // 0 - 10
  providers: FlightProvider[];
  outboundSegment?: FlightSegment;
  returnSegment?: FlightSegment;
}

export interface FlightFilterState {
  maxPrice: number;
  stops: number[]; // e.g. [0, 1]
  airlines: string[];
  departureTimeRange: [number, number]; // 0 to 24 hours
  cabinClass: string;
  sortBy: 'cheapest' | 'fastest' | 'best' | 'departure';
}

export interface HotelProvider {
  name: string;
  pricePerNight: number;
  cancellationPolicy: string;
  badge?: string;
  dealUrl: string;
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  country: string;
  locationDescription: string;
  address: string;
  starRating: number; // 1-5
  guestRating: number; // e.g. 9.4
  reviewCount: number;
  pricePerNight: number;
  originalPricePerNight?: number;
  currency: string;
  mainImage: string;
  images: string[];
  amenities: string[];
  roomType: string;
  distanceFromCenter: string;
  providers: HotelProvider[];
  lat: number;
  lng: number;
  featured?: boolean;
}

export interface HotelFilterState {
  maxPrice: number;
  starRatings: number[];
  minGuestRating: number;
  amenities: string[];
  sortBy: 'recommended' | 'priceLow' | 'rating' | 'stars';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Travel Tips' | 'Visa' | 'Airport Guides' | 'Destination Guides';
  coverImage: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  publishedAt: string;
  readTime: string;
  content: string;
  tags: string[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  code: string;
  image: string;
  startingPrice: number;
  flightDuration: string;
  popularFor: string[];
  tag?: string; // 'Trending', 'Best Seller', 'AI Choice'
}

export interface TravelDeal {
  id: string;
  type: 'flight' | 'hotel' | 'package';
  title: string;
  destination: string;
  image: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  validUntil: string;
  badge: string;
  fromCity?: string;
}

export interface FareTrendPoint {
  monthOrDay: string;
  avgPrice: number;
  lowPrice: number;
  highPrice: number;
}
