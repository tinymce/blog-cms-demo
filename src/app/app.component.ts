import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventEntryComponent } from './event-entry.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EventEntryComponent],
  templateUrl: './app.html',
})
export class AppComponent {}
