import { Component, OnInit, signal } from '@angular/core';
import { DataService } from '../data-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-single-recipe',
  templateUrl: './single-recipe.html',
  styleUrls: ['./single-recipe.css'],
})
export class SingleRecipe implements OnInit {
  recipe = signal<any>(null);
  isLoading = signal(true);
  error = signal('');

  constructor(private _DataService: DataService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Recipe ID:', id); 

    this._DataService.getRecipeById(id).subscribe({
      next: (data) => {
        console.log('Recipe data:', data); 
        this.recipe.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error fetching recipe:', err);
        this.error.set('Failed to load recipe');
        this.isLoading.set(false);
      },
    });
  }
}
