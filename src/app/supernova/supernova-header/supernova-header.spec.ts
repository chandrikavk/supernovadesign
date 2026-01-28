import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupernovaHeader } from './supernova-header';

describe('SupernovaHeader', () => {
  let component: SupernovaHeader;
  let fixture: ComponentFixture<SupernovaHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupernovaHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupernovaHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
