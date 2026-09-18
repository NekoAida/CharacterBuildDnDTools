import { z } from 'zod';

export const SpeciesTraitSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
});

export const SpeciesSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  image: z.string().min(1),
  source: z.string().default("Player's Handbook"),
  creatureType: z.string().default('Humanoid'),
  size: z.union([
    z.string(),
    z.object({
      options: z.array(z.string()),
      description: z.string(),
    })
  ]),
  speed: z.number().min(15).max(60),
  traits: z.array(SpeciesTraitSchema),
  grantedSkills: z.array(z.string()).default([]),
});
