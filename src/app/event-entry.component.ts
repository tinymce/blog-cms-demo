import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-event-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: '././event-entry.component.html',
})
export class EventEntryComponent {
  fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    name: [''],
    date: [''],
    time: [''],
    location: [''],
    description: [''],
  });

  // Bridge form control value to a signal so computed() can track it.
  locationValue = toSignal(this.form.controls.location.valueChanges, {
    initialValue: this.form.controls.location.value,
  });

  // Placeholder suggestions — replace with Google Places Autocomplete results later.
  private suggestions = signal<string[]>([
    '1600 Amphitheatre Parkway, Mountain View, CA',
    '111 8th Avenue, New York, NY',
    '1 Apple Park Way, Cupertino, CA',
    'One Microsoft Way, Redmond, WA',
    '350 Fifth Avenue, New York, NY',
    '221B Baker Street, London, UK',
  ]);

  dropdownOpen = signal(false);

  filteredSuggestions = computed(() => {
    const q = (this.locationValue() || '').toLowerCase().trim();
    if (!q) return [];
    return this.suggestions().filter((s) => s.toLowerCase().includes(q)).slice(0, 6);
  });

  onLocationInput() {
    if (!this.dropdownOpen()) this.dropdownOpen.set(true);
  }

  onBlur() {
    // Delay closing so click on suggestion still registers
    setTimeout(() => this.dropdownOpen.set(false), 100);
  }

  selectSuggestion(value: string) {
    this.form.controls.location.setValue(value);
    this.dropdownOpen.set(false);
  }

  trackByIndex(index: number) { return index; }

  onSaveDraft() {
    // No-op by request; keep for future wiring
    // console.log('Draft:', this.form.getRawValue());
  }
}
