import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadlineBtn } from './headline-btn';

describe('HeadlineBtn', () => {
  let component: HeadlineBtn;
  let fixture: ComponentFixture<HeadlineBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadlineBtn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeadlineBtn);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
