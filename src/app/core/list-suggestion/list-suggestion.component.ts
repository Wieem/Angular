import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent implements OnInit {

  searchText: string = '';
  suggestions: Suggestion[] = [];
  favorites: Suggestion[] = [];

  constructor(private suggestionService: SuggestionService) {}

  ngOnInit(): void {
    this.suggestionService.getSuggestionsList().subscribe((data) => {
      this.suggestions = data;
    });
  }

  likeSuggestion(s: Suggestion) {
    const updatedLikes = s.nbLikes + 1;
    this.suggestionService.updateLikes(s.id, updatedLikes).subscribe(() => {
      s.nbLikes = updatedLikes;
    });
  }

  get filteredSuggestions() {
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  addToFavorites(s: Suggestion) {
    if (!this.favorites.includes(s)) {
      this.favorites.push(s);
      alert(`${s.title} ajouté aux favoris !`);
    }
  }
}