import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-stack',
  imports: [],
  templateUrl: './stack.html',
  styleUrl: './stack.css',
})
export class Stack {
  viewBox = '0 0 550 300';
  @Input() selectedBessId: number | null = null;
  @Output() back = new EventEmitter<void>();
  @Output() viewChange = new EventEmitter<string>();

  currentView: string = 'stack';
  selectedStackId: number | null = null;

  stack: any[] = [
    {id: 1, name: '1 #Stack', x: 70, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
    {id: 2, name: '2 #Stack', x: 140, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
    {id: 3, name: '3 #Stack', x: 210, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
    {id: 4, name: '4 #Stack', x: 280, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
    {id: 5, name: '5 #Stack', x: 350, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
    {id: 6, name: '6 #Stack', x: 420, y: 140, power: 5, switchOn: true, soc: 46, status: true, temp: 45, volt: 110,  curr: 4.5},
  ]

  openRack(stackId: number){
    this.currentView = 'rack';
    this.selectedStackId = stackId;
  }

  goBack() {
    this.back.emit();
  }

  toggleSwitch(dev: any) {
    dev.switchOn = !dev.switchOn;
  }



}
