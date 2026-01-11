
export enum LineColor {
  Blue = 'bg-blue-600',
  Green = 'bg-green-600',
  Yellow = 'bg-yellow-400',
  Red = 'bg-red-600',
  Lilac = 'bg-purple-600'
}

export interface Station {
  id: string;
  name: string;
  lineIds: string[];
  x: number; // Map coordinate
  y: number; // Map coordinate
  isTransfer?: boolean;
}

export interface MetroLine {
  id: string;
  name: string;
  color: string;
  hex: string;
  stations: string[]; // Order matters
}

export interface Ticket {
  id: string;
  type: 'Single' | 'RoundTrip' | 'Monthly';
  price: number;
  purchaseDate: string;
  used: boolean;
  qrCode: string;
}

export interface ArrivalInfo {
  stationId: string;
  lineId: string;
  destination: string;
  minutesAway: number;
  status: 'OnTime' | 'Delayed' | 'Maintenance';
}

export interface User {
  name: string;
  email: string;
  balance: number;
  history: Ticket[];
}
