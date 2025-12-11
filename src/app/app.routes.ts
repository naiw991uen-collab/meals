import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AllRecipes } from './all-recipes/all-recipes';
import { SingleRecipe } from './single-recipe/single-recipe';
import { Login } from './login/login';
import { nasrGuard } from './nasr-guard';
import { Register } from './register/register';

export const routes: Routes = [
  { path: '', redirectTo: "/login", pathMatch: 'full' },

  { path: 'home', component: Home, canActivate:[nasrGuard] },

  { path:'all-recipes', component:AllRecipes, canActivate:[nasrGuard] },

  { path:'recipe/:id', component:SingleRecipe, canActivate:[nasrGuard] },

  { path:'register', component:Register },

  { path:'login', component:Login },

  { path:"**", component:Login }
];
