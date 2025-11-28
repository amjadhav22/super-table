import { ModeConfig } from './index';
import { customers } from '../data/customers';

export const basicMode: ModeConfig = {
  label: 'Basic',
  data: customers,
  config: {
    columns: [
      { field: 'name', header: 'Name' },
      { field: 'country', header: 'Country' },
      { field: 'representative', header: 'Rep' }
    ],
    striped: true,
    gridlines: true,
    paginator: false
  }
};
