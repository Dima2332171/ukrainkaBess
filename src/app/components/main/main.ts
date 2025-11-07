import {Component, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  @Output() viewChange = new EventEmitter<{view: string, id?: number}>();


  viewBox = '0 0 2100 350';

  oru: any[] = [
    { id: 'r1', x: 730,   y: -290 },
    { id: 'r2', x: 1220,  y: -290 },
  ]


  krpz: any[] = [
    { name: '21', id: 'r1', x: 60,   y: 120, p: 49.801, relay_protection: 'ok', breaker: true},
    { name: '19', id: 'r3', x: 150,  y: 120, p: 4.980, relay_protection: 'ok', breaker: true, different:'option1'},
    { name: '17', id: 'r4', x: 240,  y: 120, p: 4.980, relay_protection: 'ok', breaker: true, different:'option2' },
    { name: '15', id: 'r5', x: 330,  y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '13', id: 'r6', x: 420, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '11', id: 'r7', x: 510, y: 120, p: 4.980, relay_protection: 'error', breaker: true},
    { name: '9', id: 'r8', x: 600, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '7', id: 'r9', x: 690, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '5', id: 'r10', x: 780, y: 120, p: 4.981, relay_protection: 'ok', breaker: true},
    { name: '3', id: 'r11', x: 870, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '1',id: 'r12', x: 960, y: 120, p: 4.980, relay_protection: 'ok', breaker: true, different: 'option3'},
    { name: '2',id: 'r13', x: 1050, y: 120, p: 4.980, relay_protection: 'ok', breaker: true, different: 'option1'},
    { name: '4',id: 'r14', x: 1140, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '6',id: 'r15', x: 1230, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '8',id: 'r16', x: 1320, y: 120, p: 4.980, relay_protection: 'ok', breaker: false},
    { name: '10',id: 'r17', x: 1410, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '12',id: 'r18', x: 1500, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '14',id: 'r19', x: 1590, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '16',id: 'r20', x: 1680, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '18',id: 'r21', x: 1770, y: 120, p: 4.980, relay_protection: 'ok', breaker: true},
    { name: '20',id: 'r22', x: 1860, y: 120, p: 4.980, relay_protection: 'ok', breaker: true, different:'option2'},
    { name: '22', id: 'r2', x: 1950,  y: 120, p: 49.801, relay_protection: 'ok', breaker: true},
  ];

  mvc: any[] = [
    { name: 'MVC 1', id: 1, x: 80,   y: 450, p: 9.876, soc: 78 },
    { name: 'MVC 2', id: 2, x: 230,  y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 3', id: 3, x: 380,  y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 4', id: 4, x: 530,  y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 5', id: 5, x: 680,  y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 6', id: 6, x: 830, y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 7', id: 7, x: 980, y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 8', id: 8, x: 1130, y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 9', id: 9, x: 1280, y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 10', id: 10, x: 1430, y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 11', id: 11, x: 1580, y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 12', id: 12, x: 1730, y: 450, p: 9.876, soc: 78  },
    { name: 'MVC 13', id: 13, x: 1880, y: 450, p: 9.876, soc: 78  },

  ];


  openView(view: string, id?: number) {
    this.viewChange.emit({view, id});
  }


  toggleBreaker(rmu: any){
    rmu.breaker = !rmu.breaker;
  }
}
