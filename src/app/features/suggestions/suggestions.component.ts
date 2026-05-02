import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestions',
  templateUrl: './suggestions.component.html',
  styleUrl: './suggestions.component.css'
})
export class SuggestionsComponent implements OnInit {

  suggestions: Suggestion[] = [];
  searchText: string = '';

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.suggestionService.getSuggestionsList().subscribe((data) => {
      this.suggestions = data;
    });
  }

  get filteredSuggestions(): Suggestion[] {
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  likeSuggestion(s: Suggestion): void {
    const updatedLikes = s.nbLikes + 1;
    this.suggestionService.updateLikes(s.id, updatedLikes).subscribe(() => {
      s.nbLikes = updatedLikes;
    });
  }

  viewDetails(id: number): void {
    this.router.navigate(['/suggestions', id]);
  }

  deleteSuggestion(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette suggestion ?')) {
      this.suggestionService.deleteSuggestion(id).subscribe(() => {
        this.loadSuggestions();
        this.router.navigate(['/suggestions']);
      });
    }
  }
}
