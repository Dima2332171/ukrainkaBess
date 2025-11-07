import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-transformer',
  imports: [],
  templateUrl: './transformer.html',
  styleUrl: './transformer.css',
})
export class Transformer {
  @Input() selectedTransformerId: number | null = null;
  @Output() back = new EventEmitter<void>();
  @Output() viewChange = new EventEmitter<string>();


  goBack() {
    this.back.emit();
  }
}
