/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CityData {
  id: string;
  name: string;
  distanceFromBase: number; // in km from Santa Bárbara d'Oeste
  estimatedTimeMin: number; // typical driving/response time
}

export type ServiceType = 'carreto' | 'mudanca_residencial' | 'mudanca_comercial' | 'transporte_geral';

export interface ServiceOption {
  id: ServiceType;
  title: string;
  description: string;
  basePrice: number;
  iconName: string;
  loadType: string;
}

export type HelperCount = '0' | '1' | '2';

export interface HelperOption {
  id: HelperCount;
  label: string;
  price: number;
  description: string;
}

export type PackingType = 'cliente' | 'basica' | 'completa';

export interface PackingOption {
  id: PackingType;
  label: string;
  price: number;
  description: string;
}

export interface QuoteSimulation {
  origin: string;
  destination: string;
  serviceType: ServiceType;
  helpers: HelperCount;
  packing: PackingType;
}
