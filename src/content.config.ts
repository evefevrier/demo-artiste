import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const oeuvres = defineCollection({
  // Indique à Astro où chercher les fiches créées par le CMS
  loader: glob({ pattern: "**/*.md", base: "./src/content/oeuvres" }),
  // Valide chaque champ et vérifie que l'image existe bien 
  schema: ({ image }) => z.object({
    titre: z.string(),
    annee: z.number(),
    medium: z.string(),
    papier: z.string(),
    dimensions: z.string(),
    prix: z.number().optional(),
    statut: z.enum(['Disponible', 'Vendu']),
    image: image(), // <-- Déclenche l'optimisation automatique d'Astro
  }),
});

export const collections = { oeuvres };

