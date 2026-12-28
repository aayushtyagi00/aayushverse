import type { CharacterId } from '@/types/game';

export interface CharacterDef {
  id: CharacterId;
  name: string;
  role: string;
  description: string;
  accentColor: string;
  secondaryColor: string;
  gearSummary: string[];
}

export const CHARACTERS: CharacterDef[] = [
  {
    id: 'engineer',
    name: 'ORION VEX',
    role: 'Cybernetic Operative',
    description:
      'Cybernetically enhanced operative wearing a cerulean domed helmet, amber comms visor, layered titanium chestplate, heavy pauldrons, and dorsal relay pack.',
    accentColor: '#f5b318',
    secondaryColor: '#1a2f38',
    gearSummary: ['Teal Visor Helmet', 'Titanium Armor', 'Relay Backpack'],
  },
  {
    id: 'explorer',
    name: 'ORION · ARCTIC',
    role: 'Frontier Variant',
    description:
      'Expedition-grade silver-white armored shell with warm amber optics and utility rig. Cosmetic armor variant of the Orion Vex frame.',
    accentColor: '#d5f76a',
    secondaryColor: '#25332b',
    gearSummary: ['Arctic Shell', 'Amber Optics', 'Utility Rig'],
  },
  {
    id: 'synth',
    name: 'ORION · STEALTH',
    role: 'Autonomous Variant',
    description:
      'Darkened midnight-slate titanium chassis with cyan luminous optics and dorsal stabilizer antenna. Cosmetic armor variant of the Orion Vex frame.',
    accentColor: '#48d6ce',
    secondaryColor: '#182430',
    gearSummary: ['Stealth Chassis', 'Cyan Optics', 'Comms Antenna'],
  },
];

export const CHARACTER_MAP: Record<CharacterId, CharacterDef> = {
  engineer: CHARACTERS[0],
  explorer: CHARACTERS[1],
  synth: CHARACTERS[2],
};
