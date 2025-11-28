import { ModeConfig } from './index';
import { customers } from '../data/customers';

export const expandableColunm: ModeConfig = {
  label: 'expandable Columns',
  data: customers,
  config: {
    columns: [
      { field: 'name', header: 'Name',sortable: true },
      { field: 'balance', header: 'Balance', sortable: true },
      { field: 'status', header: 'Status', filter: true, }
    ],
    paginator: true,
    expandableRows:true
  }
};
