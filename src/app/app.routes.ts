import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Trips } from './pages/trips/trips';
import { Itinerary } from './pages/itinerary/itinerary';
import { Budget } from './pages/budget/budget';
import { PackingList } from './pages/packing-list/packing-list';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'trips', component: Trips },
  { path: 'itinerary', component: Itinerary },
  { path: 'budget', component: Budget },
  { path: 'packing-list', component: PackingList },
  { path: '**', redirectTo: 'dashboard' }
];