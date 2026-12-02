
export interface Activity {
  activityID?: number;
  itineraryID: number;
  itineraryDayID: number;
  activityName: string;
  startTime: string;
  endTime: string;
  location: string;
  notes: string;
}