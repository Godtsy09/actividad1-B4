import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vinilos } from './vinilos.component';

describe('Vinilos', () => {
  let component: Vinilos;
  let fixture: ComponentFixture<Vinilos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Vinilos],
    }).compileComponents();

    fixture = TestBed.createComponent(Vinilos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
