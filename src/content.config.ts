import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const oeuvres = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/oeuvres" }),
    schema: ({ image }) => z.object({
        titre: z.string(),
        annee: z.number(),
        medium: z.string(),
        papier: z.string(),
        dimensions: z.string(),
        prix: z.number().optional(),
        statut: z.enum(['Disponible', 'Vendu']),
        image: image(),
    }),
});

export const collections = { oeuvres };
