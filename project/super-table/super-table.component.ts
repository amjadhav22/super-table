import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  OnInit
} from '@angular/core';
import { SuperTableConfig } from './super-table.types';
import { TableState } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'superTable',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule,InputTextModule],
  templateUrl: './super-table.component.html',
  styleUrls: ['./super-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class SuperTableComponent implements OnInit {
  @Input() config!: SuperTableConfig;
  @Input() data: any[] = [];
   ngOnInit() {
   
  }

  // Bubbled outputs (BONUS)
  @Output() tableEvent = new EventEmitter<{ type: string; payload: any }>();

  onEvent(type: string, payload: any) {
    if (this.config?.bubbleEvents) {
      this.tableEvent.emit({ type, payload });
    }
  }
}
