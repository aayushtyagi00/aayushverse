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
    name: 'THE ENGINEER',
    role: 'Systems Architect',
    description:
      'Equipped with a technical developer jacket, telemetry backpack, and neural headset. Built for navigating complex software infrastructures.',
    accentColor: '#38bdf8',
    secondaryColor: '#1e293b',
    gearSummary: ['Telemetry Backpack', 'Slate Tech Jacket', 'Optic Headset'],
  },
  {
    id: 'explorer',
    name: 'THE EXPLORER',
    role: 'Frontier Scout',
    description:
      'Outfitted in a layered expedition parka, utility rig, and beacon lantern pack. Ready to traverse every island in the frontier.',
    accentColor: '#d5f76a',
    secondaryColor: '#25332b',
    gearSummary: ['Expedition Parka', 'Beacon Rig', 'Utility Belt'],
  },
  {
    id: 'synth',
    name: 'THE SYNTH',
    role: 'Autonomous Frame',
    description:
      'Precision-crafted titanium chassis with luminous articulated joints and a dorsal stabilizer fin. Cosmetic shell inspired by AI systems.',
    accentColor: '#a78bfa',
    secondaryColor: '#23283d',
    gearSummary: ['Titanium Chassis', 'Optic Visor', 'Dorsal Fin'],
  },
];

export const CHARACTER_MAP: Record<CharacterId, CharacterDef> = {
  engineer: CHARACTERS[0],
  explorer: CHARACTERS[1],
  synth: CHARACTERS[2],
};
