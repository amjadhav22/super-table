import { Component, signal } from '@angular/core';
import { MODES, ModeConfig } from './modes';
import { CommonModule } from '@angular/common';
import { SuperTableComponent } from '../../project/super-table/super-table.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule, SuperTableComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  modes = MODES;
  selected = signal<ModeConfig | null>(null);

  select(mode: ModeConfig) {
    // Destroy & recreate instance
    this.selected.set(null);
    setTimeout(() => this.selected.set(mode), 0);
  }
}
