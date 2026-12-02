
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface Trip {
  id: number;
  name: string;
  destination: string;
  province: string;
  startDate: string;
  endDate: string;
  travellers: number;
  budget: number;
  status: 'Upcoming' | 'In Progress' | 'Completed';
}

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-trips',
  styleUrl: './trips.css',
  templateUrl: './trips.html',
})
export class Trips {
  trips: Trip[] = [
    {
      id: 1,
      name: 'Rocky Mountain Adventure',
      destination: 'Banff',
      province: 'Alberta',
      startDate: '2027-06-12',
      endDate: '2027-06-18',
      travellers: 4,
      budget: 3200,
      status: 'Upcoming',
    },
    {
      id: 2,
      name: 'East Coast Escape',
      destination: 'Halifax',
      province: 'Nova Scotia',
      startDate: '2027-08-03',
      endDate: '2027-08-10',
      travellers: 2,
      budget: 2100,
      status: 'Upcoming',
    },
    {
      id: 3,
      name: 'Vancouver City Break',
      destination: 'Vancouver',
      province: 'British Columbia',
      startDate: '2026-04-15',
      endDate: '2026-04-19',
      travellers: 3,
      budget: 1800,
      status: 'Completed',
    },
  ];
}
