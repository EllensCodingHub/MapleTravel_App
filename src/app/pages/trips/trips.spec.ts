import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Trips } from './trips';

describe('Trips', () => {
  let component: Trips;
  let fixture: ComponentFixture<Trips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Trips],
    }).compileComponents();

    fixture = TestBed.createComponent(Trips);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display sample trips', () => {
    expect(component.trips.length).toBe(3);
    expect(component.trips[0].destination).toBe('Banff');

    fixture.detectChanges();
    const tripCards = fixture.nativeElement.querySelectorAll('.trip-card');
    expect(tripCards.length).toBe(3);
  });
});
