import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GreenBorderBtn } from './green-border-btn';

describe('GreenBorderBtn', () => {
  let component: GreenBorderBtn;
  let fixture: ComponentFixture<GreenBorderBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GreenBorderBtn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GreenBorderBtn);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
