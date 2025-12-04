import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import { Observable, of } from 'rxjs';
import {map, tap, catchError} from "rxjs/operators";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{

  constructor(private httpClient: HttpClient) {}

  private baseURL: string = 'http://localhost:8080';
  private getUrl: string = this.baseURL + '/room/reservation/v1/';
  private postUrl: string = this.baseURL + '/room/reservation/v1';

  // Initialize the presentationTimes variable as an empty string
  presentationTimes: string = '';

  public submitted!: boolean;
  roomsearch!: FormGroup;
  rooms!: Room[];
  request!: ReserveRoomRequest;
  currentCheckInVal!: string;
  currentCheckOutVal!: string;

  // Variables to hold localized messages
  englishMessage: string = '';
  frenchMessage: string = '';

  ngOnInit() {
    this.roomsearch = new FormGroup({
      checkin: new FormControl(' '),
      checkout: new FormControl(' ')
    });

    const roomsearchValueChanges$ = this.roomsearch.valueChanges;

    // Subscribe to the stream
    roomsearchValueChanges$.subscribe(x => {
      this.currentCheckInVal = x.checkin;
      this.currentCheckOutVal = x.checkout;
    });

    // Fetch the presentation times when the component initializes
    this.getPresentationTimes();

    // Fetch localized messages when the component initializes
    this.getLocalizedMessages();
  }

  onSubmit({ value, valid }: { value: Roomsearch, valid: boolean }) {
    this.getAll().subscribe(rooms => {
      this.rooms = <Room[]>Object.values(rooms)[0];

      // After fetching rooms, calculate CAD and EUR prices
      this.rooms.forEach(room => {
        const priceInUSD = parseFloat(room.price);
        room.priceCAD = this.calculatePricesInCAD(priceInUSD).toFixed(2);
        room.priceEUR = this.calculatePricesInEUR(priceInUSD).toFixed(2);
      });
    });
  }

  reserveRoom(value: string) {
    this.request = new ReserveRoomRequest(value, this.currentCheckInVal, this.currentCheckOutVal);
    this.createReservation(this.request);
  }

  createReservation(body: ReserveRoomRequest) {
    let bodyString = JSON.stringify(body); // Stringify payload
    let headers = new Headers({ 'Content-Type': 'application/json' }); // Set content type to JSON
    const options = {
      headers: new HttpHeaders().append('key', 'value'),
    }

    this.httpClient.post(this.postUrl, body, options)
      .subscribe(res => console.log(res));
  }

  getAll(): Observable<any> {
    return this.httpClient.get(this.baseURL + '/room/reservation/v1?checkin=' + this.currentCheckInVal + '&checkout=' + this.currentCheckOutVal, { responseType: 'json' });
  }

  // Fetch the presentation times from the backend API
  getPresentationTimes(): void {
    this.httpClient.get(this.baseURL + '/api/presentation-time', { responseType: 'text' })
      .pipe(
        tap((response: string) => {
          this.presentationTimes = response;  // Store the result
        }),
        catchError((error) => {
          console.error('Error fetching presentation times:', error);
          return of('Error fetching presentation times');  // Return fallback value in case of error
        })
      ).subscribe();
  }

  // Methods to calculate prices in CAD and EUR
  calculatePricesInCAD(usdPrice: number): number {
    const conversionRateToCAD = 1.3; // Example conversion rate USD to CAD
    return usdPrice * conversionRateToCAD;
  }

  calculatePricesInEUR(usdPrice: number): number {
    const conversionRateToEUR = 0.85; // Example conversion rate USD to EUR
    return usdPrice * conversionRateToEUR;
  }

  // Fetch messages for English and French based on the threads
  getLocalizedMessages(): void {
    // Fetch English thread message
    this.httpClient.get(this.baseURL + '/api/english-thread-message', { responseType: 'text' })
      .pipe(
        tap((response: string) => {
          this.englishMessage = response;  // Store the result
        }),
        catchError((error) => {
          console.error('Error fetching English message:', error);
          return of('Error fetching English message');  // Return fallback value in case of error
        })
      ).subscribe();

    // Fetch French thread message
    this.httpClient.get(this.baseURL + '/api/french-thread-message', { responseType: 'text' })
      .pipe(
        tap((response: string) => {
          this.frenchMessage = response;  // Store the result
        }),
        catchError((error) => {
          console.error('Error fetching French message:', error);
          return of('Error fetching French message');  // Return fallback value in case of error
        })
      ).subscribe();
  }

}

export interface Roomsearch {
  checkin: string;
  checkout: string;
}

export interface Room {
  id: string;
  roomNumber: string;
  price: string;
  priceCAD?: string;
  priceEUR?: string;
  links: string;
}

export class ReserveRoomRequest {
  roomId: string;
  checkin: string;
  checkout: string;

  constructor(roomId: string, checkin: string, checkout: string) {
    this.roomId = roomId;
    this.checkin = checkin;
    this.checkout = checkout;
  }
}
