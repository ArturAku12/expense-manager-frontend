import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule, CommonModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {
  @Output() search = new EventEmitter<string>();
  @Output() clearSearchEvent = new EventEmitter<void>();

  searchQuery = signal<string>('');

  onSearchInput(event: Event) {
    const target = event.target as HTMLInputElement;
    const newValue = target.value || '';
    this.searchQuery.set(newValue);
    if (newValue.trim() === '') {
      this.clearSearchEvent.emit();
    }
  }

  onSearch() {
    const query = this.searchQuery().trim();
    if (query) {
      this.search.emit(query);
    }
  }

  clearSearch() {
    this.searchQuery.set('');
    this.clearSearchEvent.emit();
  }
}
