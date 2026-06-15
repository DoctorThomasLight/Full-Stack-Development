import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Trip } from '../models/trip';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
})
export class TripListing implements OnInit {
  trips: Trip[] = [];
  message: string = 'Loading trips...';

  constructor(private tripDataService: TripData) {}

  ngOnInit(): void {
    console.log('TripListing ngOnInit fired');

    this.tripDataService.getTrips().subscribe({
      next: (value: Trip[]) => {
        console.log('Trips received:', value);
        this.trips = value;
        this.message = `There are ${value.length} trips available.`;
      },
      error: (error: any) => {
        console.log('Trip API error:', error);
        this.message = 'Error loading trips.';
      }
    });
  }
}