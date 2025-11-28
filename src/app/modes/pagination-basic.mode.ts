import { ModeConfig } from './index';
import { customers } from '../data/customers';

export const paginationBasicMode: ModeConfig = {
  label: 'Pagination – Basic',
  data: customers,
  config: {
    columns: [
      { field: 'name', header: 'Name' },
      { field: 'company', header: 'Company' }
    ],
    paginator: true,
    rows: 10
  }
};
