
import { MetroLine, Station } from './types';

export const METRO_STATIONS: Station[] = [
  { id: 'S1', name: 'Tucuruvi', lineIds: ['L1'], x: 50, y: 10 },
  { id: 'S2', name: 'Santana', lineIds: ['L1'], x: 50, y: 30 },
  { id: 'S3', name: 'Luz', lineIds: ['L1', 'L4'], x: 50, y: 50, isTransfer: true },
  { id: 'S4', name: 'Sé', lineIds: ['L1', 'L3'], x: 50, y: 70, isTransfer: true },
  { id: 'S5', name: 'Jabaquara', lineIds: ['L1'], x: 50, y: 90 },
  { id: 'S6', name: 'Vila Madalena', lineIds: ['L2'], x: 10, y: 50 },
  { id: 'S7', name: 'Consolação', lineIds: ['L2', 'L4'], x: 30, y: 50, isTransfer: true },
  { id: 'S8', name: 'Paraíso', lineIds: ['L1', 'L2'], x: 50, y: 80, isTransfer: true },
  { id: 'S9', name: 'Vila Prudente', lineIds: ['L2'], x: 90, y: 80 },
  { id: 'S10', name: 'Butantã', lineIds: ['L4'], x: 10, y: 70 },
  { id: 'S11', name: 'Pinheiros', lineIds: ['L4'], x: 20, y: 60 },
];

export const METRO_LINES: MetroLine[] = [
  { id: 'L1', name: 'Linha 1 - Azul', color: 'blue-600', hex: '#2563eb', stations: ['S1', 'S2', 'S3', 'S4', 'S8', 'S5'] },
  { id: 'L2', name: 'Linha 2 - Verde', color: 'green-600', hex: '#16a34a', stations: ['S6', 'S7', 'S8', 'S9'] },
  { id: 'L4', name: 'Linha 4 - Amarela', color: 'yellow-400', hex: '#facc15', stations: ['S10', 'S11', 'S7', 'S3'] },
];

export const TICKET_PRICES = {
  Single: 5.00,
  RoundTrip: 9.50,
  Monthly: 210.00
};
