import { basicMode } from '../modes/basic.mode';
import { EditCellConfig } from './cellEdit.modes';
import { dynamicColumnsMode } from './dynamic-columns.mode';
import { expandableColunm } from './expandable.modes';
import { paginationBasicMode } from './pagination-basic.mode';
export * from '../../../project/super-table/super-table.component';
export * from '../../../project/super-table/super-table.types';

export interface ModeConfig {
  label: string;
  config: any;
  data: any[];
  
}

export const MODES: ModeConfig[] = [
  basicMode,
  dynamicColumnsMode,
  paginationBasicMode,
  expandableColunm,
  EditCellConfig
  // … add more modes here
];
