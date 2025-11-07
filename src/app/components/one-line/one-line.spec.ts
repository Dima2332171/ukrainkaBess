import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OneLine } from './one-line';

describe('OneLine', () => {
  let component: OneLine;
  let fixture: ComponentFixture<OneLine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneLine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OneLine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
