import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Consulltation } from './consulltation';

describe('Consulltation', () => {
  let component: Consulltation;
  let fixture: ComponentFixture<Consulltation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Consulltation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Consulltation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
