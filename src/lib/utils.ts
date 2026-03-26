import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  description: string;
  fileSize: string;
  format: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Modern 2BHK Residential Floor Plan',
    category: 'Floor Plans',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: 'Complete 2BHK residential floor plan with furniture layout and electrical points. Optimized for Indian standard plot sizes.',
    fileSize: '8.4 MB',
    format: 'DWG'
  },
  {
    id: '2',
    title: 'Commercial Office Layout (3000 sqft)',
    category: 'Commercial',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80',
    description: 'Detailed commercial office floor plan including workstations, cabins, and conference room layouts.',
    fileSize: '12.2 MB',
    format: 'DWG'
  },
  {
    id: '3',
    title: 'Duplex House Architectural Set',
    category: 'Floor Plans',
    price: 7999,
    image: 'https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&w=800&q=80',
    description: 'Full architectural set for a modern duplex house, including floor plans, sections, and elevations.',
    fileSize: '35.1 MB',
    format: 'DWG, PDF'
  },
  {
    id: '4',
    title: 'Standard Column & Footing Details',
    category: 'Structural',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
    description: 'Standard structural details for RCC columns and footings suitable for residential buildings.',
    fileSize: '5.7 MB',
    format: 'DWG'
  },
  {
    id: '5',
    title: 'Modern Kitchen Cabinetry Details',
    category: 'Interior',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1626885930974-4b69aa21bbf9?auto=format&fit=crop&w=800&q=80',
    description: 'Detailed modular kitchen layout with sectional details for cabinetry and hardware.',
    fileSize: '4.5 MB',
    format: 'DWG'
  },
  {
    id: '6',
    title: 'Staircase Sectional Details',
    category: 'Structural',
    price: 999,
    image: 'https://images.unsplash.com/photo-1536895058696-a69b1c7ba34d?auto=format&fit=crop&w=800&q=80',
    description: 'Comprehensive sectional details for various types of RCC and steel staircases.',
    fileSize: '3.2 MB',
    format: 'DWG'
  }
];
