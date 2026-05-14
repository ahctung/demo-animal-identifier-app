export interface SpeciesInfo {
  category: "animal" | "insect" | "unknown";
  commonName: string;
  scientificName: string;
  description: string;
  habitat: string;
  diet: string;
  behavior: string;
  funFacts: string[];
  conservationStatus: string;
}
