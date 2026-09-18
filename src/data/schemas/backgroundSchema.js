import { z } from 'zod';

export const BackgroundSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  image: z.string().min(1),
  source: z.string().default("Player's Handbook"),
  feat: z.string().min(1),
  // D&D 2024: background specifies 3 abilities eligible for the +2/+1 or +1/+1/+1 bonuses
  abilityScores: z.array(z.string()).min(2),
  // Quick build default ability score distribution
  quickAbilityScores: z.record(z.string(), z.number()).default({}),
  grantedSkills: z.array(z.string()).min(1),
  toolProficiencies: z.array(z.string()).default([]),
  startingEquipment: z.object({
    optionA: z.array(z.string()),
    optionB: z.string(),
  }),
});
