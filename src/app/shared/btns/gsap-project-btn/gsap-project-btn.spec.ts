import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GsapProjectBtn } from './gsap-project-btn';

describe('GsapProjectBtn', () => {
  let component: GsapProjectBtn;
  let fixture: ComponentFixture<GsapProjectBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GsapProjectBtn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GsapProjectBtn);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
