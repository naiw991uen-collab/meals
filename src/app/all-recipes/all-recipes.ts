import { Component, OnInit, signal } from '@angular/core';
import { DataService } from '../data-service';
import { Router } from '@angular/router';
declare var bootstrap: any;

@Component({
  selector: 'app-all-recipes',
  templateUrl: './all-recipes.html',
  styleUrls: ['./all-recipes.css'],
})
export class AllRecipes implements OnInit {
  meals = signal<{ recipes: any[] }>({ recipes: [] });
  isLoading = signal(true);
  error = signal('');
  selectedRecipe: any = null;

  constructor(private _DataService: DataService, private router: Router) {}

  ngOnInit(): void {
    this._DataService.getMeals().subscribe({
      next: (data: any) => {
        this.meals.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err);
        this.isLoading.set(false);
        console.error('Error fetching recipes:', err);
      }
    });
  }

  openRecipeModal(recipe: any) {
    this.selectedRecipe = recipe;

    const modalEl = document.getElementById('recipeModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  goToSingleRecipe(id: number) {
    if (!id) return;

    const modalEl = document.getElementById('recipeModal');
    if (modalEl) {
      const modal = bootstrap.Modal.getInstance(modalEl);
      if (modal) modal.hide();
    }

    this.router.navigate(['/recipe', id]);
  }
}
