import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartSection } from './start-section';

describe('StartSection', () => {
  let component: StartSection;
  let fixture: ComponentFixture<StartSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StartSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
