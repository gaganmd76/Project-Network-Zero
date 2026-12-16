import { MISSIONS_PART_1 } from './missionsPart1';
import { MISSIONS_PART_2 } from './missionsPart2';
import { MISSIONS_PART_3 } from './missionsPart3';
import { MissionDefinition } from '../types/network';

export const MISSIONS: MissionDefinition[] = [
  ...MISSIONS_PART_1,
  ...MISSIONS_PART_2,
  ...MISSIONS_PART_3,
];

export function getMissionById(id: number): MissionDefinition | undefined {
  return MISSIONS.find((m) => m.id === id);
}
