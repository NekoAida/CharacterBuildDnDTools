import { z } from 'zod';

export const FeatureSchema = z.object({
  level: z.number().min(1).max(20),
  name: z.string().min(1),
  description: z.string().optional(),
  profBonus: z.string().optional(),
  rages: z.number().optional(),
  rageDamage: z.string().optional(),
  weaponMastery: z.number().optional(),
});

export const SubclassFeatureSchema = z.object({
  level: z.number().min(1).max(20),
  name: z.string().min(1),
  description: z.string().min(1),
});

export const SubclassSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().optional(),
  description: z.string().optional(),
  features: z.array(SubclassFeatureSchema).default([]),
});

export const ClassSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  image: z.string().min(1),
  icon: z.string().min(1),
  primaryAbility: z.string().min(1),
  hitDie: z.string().min(2), // e.g. "d12"
  hpBase: z.number().min(6).max(12),
  savingThrows: z.array(z.string()).min(2),
  skillChoices: z.object({
    amount: z.number().min(1),
    options: z.array(z.string()).min(1),
  }),
  weaponProficiencies: z.array(z.string()),
  armorTraining: z.array(z.string()),
  startingEquipment: z.object({
    optionA: z.array(z.string()),
    optionB: z.string(),
  }),
  quickStats: z.record(z.string(), z.number()),
  quickSkills: z.array(z.string()),
  quickEquipment: z.array(z.string()),
  quickGold: z.number().default(0),
  highlights: z.array(z.string()).default([]),
  startingFeatures: z.array(z.object({
    name: z.string(),
    description: z.string(),
  })).default([]),
  iconicGear: z.array(z.string()).default([]),
  features: z.array(FeatureSchema).default([]),
  subclasses: z.record(z.string(), SubclassSchema).default({}),
});
