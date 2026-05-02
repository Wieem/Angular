import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../core/services/suggestion.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;
  isEditMode = false;
  suggestionId: number | null = null;

  categories: string[] = [
    'Infrastructure et batiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const today = new Date().toISOString().split('T')[0];
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required, 
        Validators.minLength(5), 
        Validators.pattern(/^[A-Z][a-zA-Z]*$/)
      ]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      category: ['', Validators.required],
      date: [{ value: today, disabled: false }, Validators.required],
      status: [{ value: 'en attente', disabled: false }, Validators.required],
      nbLikes: [0]
    });

    this.suggestionId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.suggestionId) {
      this.isEditMode = true;
      this.suggestionService.getSuggestionById(this.suggestionId).subscribe((data) => {
        // Format date to YYYY-MM-DD for the input
        if (data.date) {
          const dateObj = new Date(data.date);
          const formattedDate = dateObj.toISOString().split('T')[0];
          this.suggestionForm.patchValue({
             ...data,
             date: formattedDate
          });
        } else {
          this.suggestionForm.patchValue(data);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      const suggestionData: Suggestion = {
        ...this.suggestionForm.value,
        date: new Date(this.suggestionForm.value.date)
      };

      if (this.isEditMode && this.suggestionId) {
        this.suggestionService.updateSuggestion(this.suggestionId, suggestionData).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      } else {
        this.suggestionService.addSuggestion(suggestionData).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      }
    }
  }

  get f() { return this.suggestionForm.controls; }
}
