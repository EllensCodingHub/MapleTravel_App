
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ItineraryPlan } from '../../itinerary-plan';
import { ItineraryDay } from '../../itinerary-day';
import { Activity } from '../../activity';

@Component({
  selector: 'app-itinerary',
  imports: [FormsModule, CommonModule],
  templateUrl: './itinerary.html',
  styleUrl: './itinerary.css',
})
export class Itinerary implements OnInit {

  title = "My Itinerary";

  myitinerary: ItineraryPlan = {
    itineraryID: 0,
    travelID: 0,
    destination: '',
    startDate: '',
    endDate: ''
  };

  public activities: Activity[] = [];
  public itineraryDays: ItineraryDay[] = [];
  nextActivityID: number = 1;
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {

      this.myitinerary.travelID = Number(params['id'] ?? 0);
      this.myitinerary.itineraryID = this.myitinerary.travelID;

      this.loadItinerary();

      if (params['destination']) {
        this.myitinerary.destination = params['destination'];
      }
      if (params['startDate']) {
        this.myitinerary.startDate = params['startDate'];
      }
      if (params['endDate']) {
        this.myitinerary.endDate = params['endDate'];
      }
      this.generateItineraryDays();

    });
  }

  saveItinerary(): void {

    const travelID = this.myitinerary.travelID;

    localStorage.setItem(
      'mapleTravelItinerary_' + travelID,
      JSON.stringify(this.myitinerary)
    );
    localStorage.setItem(
      'mapleTravelActivities_' + travelID,
      JSON.stringify(this.activities)
    );
    localStorage.setItem(
      'mapleTravelNextActivityID_' + travelID,
      this.nextActivityID.toString()
    );
  }

  loadItinerary(): void {

    const travelID = this.myitinerary.travelID;

    const savedItinerary = localStorage.getItem(
      'mapleTravelItinerary_' + travelID
    );
    const savedActivities = localStorage.getItem(
      'mapleTravelActivities_' + travelID
    );
    const savedNextActivityID = localStorage.getItem(
      'mapleTravelNextActivityID_' + travelID
    );

    this.activities = [];
    this.nextActivityID = 1;

    this.myitinerary = {
      itineraryID: travelID,
      travelID: travelID,
      destination: '',
      startDate: '',
      endDate: ''
    };

    if (savedItinerary) {
      this.myitinerary = JSON.parse(savedItinerary);
    }
    if (savedActivities) {
      this.activities = JSON.parse(savedActivities);
    }
    if (savedNextActivityID) {
      this.nextActivityID = Number(savedNextActivityID);
    }
  }

  generateItineraryDays(): void {

    this.itineraryDays = [];

    if (!this.myitinerary.startDate ||
        !this.myitinerary.endDate) {
      return;
    }

    const startDate = new Date(
      this.myitinerary.startDate + 'T00:00:00Z'
    );
    const endDate = new Date(
      this.myitinerary.endDate + 'T00:00:00Z'
    );

    if (startDate > endDate) {
      return;
    }

    let currentDate = new Date(startDate);
    let dayNumber = 1;

    while (currentDate <= endDate) {

      const date = currentDate.toISOString().split('T')[0];

      this.itineraryDays.push({
        itineraryDayID: Number(date.replace(/-/g, '')),
        dayName: 'Day ' + dayNumber,
        date: date
      });

      currentDate.setUTCDate(
        currentDate.getUTCDate() + 1
      );

      dayNumber++;
    }

    this.saveItinerary();
  }

  addActivity(itineraryDayID: number): void {

    const activity: Activity = {
      activityID: this.nextActivityID,
      itineraryID: this.myitinerary.itineraryID,
      itineraryDayID: itineraryDayID,
      activityName: '',
      startTime: '',
      endTime: '',
      location: '',
      notes: ''
    };

    this.activities.push(activity);
    this.nextActivityID++;
    this.saveItinerary();
  }

  getActivities(itineraryDayID: number): Activity[] {

    return this.activities.filter(
      activity => activity.itineraryDayID === itineraryDayID
    ).sort(
      (a, b) => a.startTime.localeCompare(b.startTime)
    );
  }

  deleteActivity(activityID: number): void {

    const confirmed = window.confirm(
      "Are you sure you want to delete this activity?"
    );

    if (!confirmed) {
      return;
    }

    this.activities = this.activities.filter(
      activity => activity.activityID !== activityID
    );

    this.saveItinerary();
  }

}