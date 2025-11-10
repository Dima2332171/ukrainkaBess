import {Component, EventEmitter, NO_ERRORS_SCHEMA, Output} from '@angular/core';


interface SimpleRect {
  id: string;
  x: number;
  y: number;
}

@Component({
  selector: 'app-one-line',
  standalone: true,
  imports: [
  ],
  templateUrl: './one-line.html',
  styleUrls: ['./one-line.css'],
  schemas: [NO_ERRORS_SCHEMA],
})
export class OneLine {
  @Output() viewChange = new EventEmitter<{view: string, id?: number}>();


  mvc_10mWh: any[] = [
    {
      name: 'MVC 1', id: 1, x: 30,   y: -200, soc: 100,
      bess:
        [
          {name: 'bess', id: 1.1, x: 2, y: 278},
          {name: 'bess', id: 1.2, x: 53, y:278},
          {name: 'bess', id: 1.3, x: 104, y: 278},
          {name: 'bess', id: 1.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 11, x: 50, y: 220, p: 4.765},
          {name: 'inverter', id: 12, x: 150, y: 220, p: 4.765},
        ],
      transformers:
        [
          {name: 'transformer', id: 100, x: 45, y:10},
        ],
    },
    {
      name: 'MVC 2', id: 2, x: 260,  y: -200, soc: 90,
      bess:
        [
          {name: 'bess', id: 2.1, x: 2, y: 278},
          {name: 'bess', id: 2.2, x: 53, y:278},
          {name: 'bess', id: 2.3, x: 104, y: 278},
          {name: 'bess', id: 2.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 21, x: 50, y: 220, p: 3.365},
          {name: 'inverter', id: 22, x: 150, y: 220, p: 2.765}
        ],
      transformers:
        [
          {name: 'transformer', id: 101, x: 45, y:10}
        ],
    },
    {
      name: 'MVC 3', id: 3, x: 490,  y: -200, soc: 99,
      bess:
        [
          {name: 'bess', id: 3.1, x: 2, y: 278},
          {name: 'bess', id: 3.2, x: 53, y:278},
          {name: 'bess', id: 3.3, x: 104, y: 278},
          {name: 'bess', id: 3.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 31, x: 50, y: 220, p: 2.165},
          {name: 'inverter', id: 32, x: 150, y: 220, p: 1.765}
        ],
      transformers:
        [
          {name: 'transformer', id: 102, x: 45, y:10}
        ],
    },
    {
      name: 'MVC 4', id: 4, x: 720,  y: -200, soc: 92,
      bess:
        [
          {name: 'bess', id: 4.1, x: 2, y: 278},
          {name: 'bess', id: 4.2, x: 53, y:278},
          {name: 'bess', id: 4.3, x: 104, y: 278},
          {name: 'bess', id: 4.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 41, x: 50, y: 220, p: 3.265},
          {name: 'inverter', id: 42, x: 150, y: 220, p: 4.265}
        ],
      transformers:
        [
          {name: 'transformer', id: 103, x: 45, y:10}
        ],
    },
    {
      name: 'MVC 5', id: 5, x: 950,  y: -200, soc: 99,
      bess:
        [
          {name: 'bess', id: 5.1, x: 2, y: 278},
          {name: 'bess', id: 5.2, x: 53, y:278},
          {name: 'bess', id: 5.3, x: 104, y: 278},
          {name: 'bess', id: 5.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 51, x: 50, y: 220, p: 1.365},
          {name: 'inverter', id: 52, x: 150, y: 220, p: 3.365}
        ],
      transformers:
        [
          {name: 'transformer', id: 104, x: 45, y:10}
        ],
    },
    {
      name: 'MVC 6', id: 6, x: 1180, y: -200, soc: 79,
      bess:
        [
          {name: 'bess', id: 6.1, x: 2, y: 278},
          {name: 'bess', id: 6.2, x: 53, y:278},
          {name: 'bess', id: 6.3, x: 104, y: 278},
          {name: 'bess', id: 6.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 61, x: 50, y: 220, p: 3.465},
          {name: 'inverter', id: 62, x: 150, y: 220, p: 1.665}
        ],
      transformers:
        [
          {name: 'transformer', id: 105, x: 45, y:10}
        ],
    },
    {
      name: 'MVC 7', id: 7, x: 1410, y: -200, soc: 80,
      bess:
        [
          {name: 'bess', id: 7.1, x: 2, y: 278},
          {name: 'bess', id: 7.2, x: 53, y:278},
          {name: 'bess', id: 7.3, x: 104, y: 278},
          {name: 'bess', id: 7.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 71, x: 50, y: 220, p: 2.365},
          {name: 'inverter', id: 72, x: 150, y: 220, p: 2.965}
        ],
      transformers:
        [
          {name: 'transformer', id: 106, x: 45, y:10}
        ],
    },
    {
      name: 'MVC 8', id: 8, x: 1640, y: -200, soc: 96,
      bess:
        [
          {name: 'bess', id: 8.1, x: 2, y: 278},
          {name: 'bess', id: 8.2, x: 53, y:278},
          {name: 'bess', id: 8.3, x: 104, y: 278},
          {name: 'bess', id: 8.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 81, x: 50, y: 220, p: 3.565},
          {name: 'inverter', id: 82, x: 150, y: 220, p: 3.795}
        ],
      transformers:
        [
          {name: 'transformer', id: 107, x: 45, y:10}
        ],
    },
    {
      name: 'MVC 9', id: 9, x: 1870, y: -200, soc: 1,
      bess:
        [
          {name: 'bess', id: 9.1, x: 2, y: 278},
          {name: 'bess', id: 9.2, x: 53, y:278},
          {name: 'bess', id: 9.3, x: 104, y: 278},
          {name: 'bess', id: 9.4, x: 155, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 91, x: 50, y: 220, p: 4.465},
          {name: 'inverter', id: 92, x: 150, y: 220, p: 1.965}
        ],
      transformers:
        [
          {name: 'transformer', id: 108, x: 45, y:10}
        ],
    },
  ];

  mvc_15mWh: any[] = [
    {
      name: 'MVC 13', id: 13, x: 1650, y: 200, soc: 79,
      bess:
        [
          {name: 'bess', id: 13.1, x: 2, y: 278},
          {name: 'bess', id: 13.2, x: 53, y:278},
          {name: 'bess', id: 13.3, x: 104, y: 278},
        ],
      inverters:
        [
          {name:'inverter', id: 91, x: 75, y: 220, p: 4.465},
        ],
      transformers:
        [
          {name: 'transformer', id: 108, x: 15, y:10}
        ],
    },
  ]

  mvc_20mWh: any[] = [
    {
      name: 'MVC 10', id: 10, x: 250, y: 200, soc: 88,
      bess:
        [
          {name: 'bess', id: 10.1, x: 2, y: 278},
          {name: 'bess', id: 10.2, x: 53, y:278},
          {name: 'bess', id: 10.3, x: 104, y: 278},
          {name: 'bess', id: 10.4, x: 155, y: 278},
          {name: 'bess', id: 10.5, x: 206, y: 278},
          {name: 'bess', id: 10.6, x: 257, y: 278},
          {name: 'bess', id: 10.7, x: 308, y: 278},
          {name: 'bess', id: 10.8, x: 359, y: 278}
        ],
      inverters:
        [
          {name:'inverter', id: 91, x: 100, y: 220, p: 4.465},
          {name: 'inverter', id: 92, x: 300, y: 220, p: 1.965}
        ],
      transformers:
        [
          {name: 'transformer', id: 108, x: 140, y:10}
        ],
    },
    {
      name: 'MVC 11', id: 11, x: 720,  y: 200, soc: 87,
      bess:
        [
          {name: 'bess', id: 11.1, x: 2, y: 278},
          {name: 'bess', id: 11.2, x: 53, y:278},
          {name: 'bess', id: 11.3, x: 104, y: 278},
          {name: 'bess', id: 11.4, x: 155, y: 278},
          {name: 'bess', id: 11.5, x: 206, y: 278},
          {name: 'bess', id: 11.6, x: 257, y: 278},
          {name: 'bess', id: 11.7, x: 308, y: 278},
          {name: 'bess', id: 11.8, x: 359, y: 278}
        ],
      inverters:
        [
          {name:'inverter', id: 91, x: 100, y: 220, p: 4.465},
          {name: 'inverter', id: 92, x: 300, y: 220, p: 1.965}
        ],
      transformers:
        [
          {name: 'transformer', id: 108, x: 140, y:10}
        ],
    },
    {
      name: 'MVC 12', id: 12, x: 1180,  y: 200, soc: 23,
      bess:
        [
          {name: 'bess', id: 12.1, x: 2, y: 278},
          {name: 'bess', id: 12.2, x: 53, y:278},
          {name: 'bess', id: 12.3, x: 104, y: 278},
          {name: 'bess', id: 12.4, x: 155, y: 278},
          {name: 'bess', id: 12.5, x: 206, y: 278},
          {name: 'bess', id: 12.6, x: 257, y: 278},
          {name: 'bess', id: 12.7, x: 308, y: 278},
          {name: 'bess', id: 12.8, x: 359, y: 278}
        ],
      inverters:
        [
          {name:'inverter', id: 91, x: 100, y: 220, p: 4.465},
          {name: 'inverter', id: 92, x: 300, y: 220, p: 1.965}
        ],
      transformers:
        [
          {name: 'transformer', id: 108, x: 140, y:10}
        ],
    },
  ];

  // Логический размер всей схемы
  viewBox = '0 0 2100 350';




  openView(view: string, id?: number) {
    this.viewChange.emit({view, id});
  }


  protected readonly Math = Math;



}
