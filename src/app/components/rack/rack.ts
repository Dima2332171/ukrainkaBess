import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-rack',
  imports: [],
  templateUrl: './rack.html',
  styleUrl: './rack.css',
})
export class Rack {
  @Input() selectedStackId: number | null = null;
  @Output() back = new EventEmitter<void>();
  @Output() viewChange = new EventEmitter<string>();

  viewBox = '20 80 450 170';

  rack: any[] = [
    {id: 1, name: '1 #Rack', x: 210, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
    {id: 2, name: '2 #Rack', x: 280, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
  ]

  goBack() {
    this.back.emit();
  }

  toggleSwitch(dev: any) {
    dev.switchOn = !dev.switchOn;
  }

}
