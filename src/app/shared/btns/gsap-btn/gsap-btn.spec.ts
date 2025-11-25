import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GsapBtn } from './gsap-btn';

describe('GsapBtn', () => {
  let component: GsapBtn;
  let fixture: ComponentFixture<GsapBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GsapBtn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GsapBtn);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
