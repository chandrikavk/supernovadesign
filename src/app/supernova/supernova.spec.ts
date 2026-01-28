import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Supernova } from './supernova';

describe('Supernova', () => {
  let component: Supernova;
  let fixture: ComponentFixture<Supernova>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supernova]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Supernova);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
