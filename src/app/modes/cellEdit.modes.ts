


import { ModeConfig } from './index';
import { customers } from '../data/customers';

export const EditCellConfig: ModeConfig = {
  label: 'Editable-Cell',
  data: customers,
  config: {
    columns: [
    { field: 'name', header: 'Name', editable: true },
    { field: 'country', header: 'Country', editable: true },
    { field: 'company', header: 'Company', editable: true },
    { field: 'balance', header: 'Balance', editable: true }
  ],
    paginator: false
  }
};

