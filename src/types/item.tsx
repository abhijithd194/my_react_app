export interface Item {
  name: { common: string; official: string };
  flags: { png: string; svg: string; alt?: string };
  capital?: string[]; // Fixed: Made optional
  region: string;
  population: number;
}