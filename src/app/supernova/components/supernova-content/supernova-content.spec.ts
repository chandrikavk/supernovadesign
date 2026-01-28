import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupernovaContent } from './supernova-content';

describe('SupernovaContent', () => {
  let component: SupernovaContent;
  let fixture: ComponentFixture<SupernovaContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupernovaContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupernovaContent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
