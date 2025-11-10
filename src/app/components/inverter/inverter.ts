import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-inverter',
  imports: [],
  templateUrl: './inverter.html',
  styleUrl: './inverter.css',
})
export class Inverter {
  @Input() selectedInverterId: number | null = null;
  @Output() back = new EventEmitter<void>();
  @Output() viewChange = new EventEmitter<string>();



  goBack() {
    this.back.emit();
  }
}
