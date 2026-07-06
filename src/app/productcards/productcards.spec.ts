import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productcards } from './productcards';

describe('Productcards', () => {
  let component: Productcards;
  let fixture: ComponentFixture<Productcards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productcards],
    }).compileComponents();

    fixture = TestBed.createComponent(Productcards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
