import { TemplateRef } from '@angular/core';
import { TableState, SortMeta } from 'primeng/api';

export interface SuperTableColumn {
  field: string;
  header: string;
  width?: string;
  sortable?: boolean;
  filter?: boolean;
  type?: 'text' | 'number' | 'boolean' | 'date' | 'custom';
  bodyTemplate?: TemplateRef<any>;
  headerTemplate?: TemplateRef<any>;
  editorTemplate?: TemplateRef<any>;
  filterTemplate?: TemplateRef<any>;
  frozen?: boolean;
  style?: any;
  class?: string;
  editable?:boolean;
}

export interface SuperTableConfig {
  columns: SuperTableColumn[];
  editing: {
    mode: string;
  }

    // Optional caption
  caption?: string;
  captionTemplate?: TemplateRef<any>;

  // Optional row expansion template
  expansionTemplate?: TemplateRef<any>;

  // Core
  striped?: boolean;
  gridlines?: boolean;
  size?: 'small' | 'normal' | 'large';

  // Pagination
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];

  // Sorting
  sortMode?: 'single' | 'multiple';
  sortField?: string;
  sortOrder?: 1 | -1;
  multiSortMeta?: SortMeta[];

  // Filtering
  filterMode?: 'lenient' | 'strict';

  // Selection
  selectionMode?: 'single' | 'multiple' | 'checkbox' | 'radio';
  dataKey?: string;

  // Scroll
  scrollable?: boolean;
  scrollHeight?: string;
  
  // Frozen
  frozenWidth?: string;


  // Expansion
  expandableRows?: boolean;

  // Editing
  editable?: boolean;
  editMode?: 'row' | 'cell';

  // Row Group
  rowGroupMode?: 'subheader' | 'rowspan';
  groupRowsBy?: string;

  // Reorder / Resize
  reorderableColumns?: boolean;
  reorderableRows?: boolean;
  resizableColumns?: boolean;
  columnResizeMode?: 'fit' | 'expand';

  // CSV Export
  exportCSV?: boolean;

  // Events bubbled
  bubbleEvents?: boolean;
}
