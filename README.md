<div align="center">

# 🍽️ Recipes — Meals Explorer

**A recipe-browsing web app built with Angular 20, featuring authentication, protected routes, meal categories, and detailed recipe pages with ingredients and step-by-step instructions.**

[![Angular](https://img.shields.io/badge/Angular-20-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://naiw991uen-collab.github.io/meals/)

### 🌐 [Live Demo](https://naiw991uen-collab.github.io/meals/)

</div>

---

## 📖 Overview

**Recipes** is a single-page application that lets users sign in and explore a collection of recipes from around the world, powered by the [DummyJSON Recipes API](https://dummyjson.com/docs/recipes).

After logging in, users pick a meal (Breakfast, Lunch, or Dinner), browse every available recipe as an image card, preview a recipe in a modal, and open a full recipe page showing prep time, cook time, cuisine, calories, ingredients, and cooking instructions.

The project showcases modern Angular practices: **standalone components**, **signals**, the new **control-flow syntax** (`@if` / `@for`), **reactive forms**, **functional route guards**, and a shared **service layer** built on `HttpClient` and RxJS — combined with **Bootstrap modals** for interactive UI.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Login form connected to the DummyJSON auth endpoint (`POST /user/login`). |
| 🛡️ **Protected Routes** | A functional `CanActivate` guard blocks unauthenticated access to the app pages. |
| 🍳 **Meal Selection** | Home page with Breakfast, Lunch & Dinner cards, a confirmation modal, and a success alert. |
| 📚 **All Recipes Grid** | Fetches and displays every recipe as a responsive image card. |
| 🪟 **Recipe Preview Modal** | Bootstrap modal previews the recipe before navigating to its details. |
| 📋 **Recipe Details** | Prep & cook time, cuisine, calories per serving, ingredients list, and numbered instructions. |
| 🧭 **Smart Navbar** | Shows *Login / Register* or *Home / Meals / Logout* depending on authentication state. |
| ⏳ **Loading & Error States** | Every data view handles loading and error states using Angular signals. |
| 📱 **Responsive Layout** | Bootstrap 5 grid adapts from mobile to desktop. |

---

## 🛠️ Tech Stack

- **Framework:** Angular 20 (standalone components, signals, new control flow)
- **Language:** TypeScript 5.9
- **State & Async:** RxJS 7.8 (`BehaviorSubject`, `Observable`)
- **Forms:** Angular Reactive Forms
- **Styling & UI:** Bootstrap 5.3 (installed via npm — CSS + JS bundle for modals) + custom CSS
- **API:** [DummyJSON](https://dummyjson.com)
- **Testing:** Karma + Jasmine
- **Hosting:** GitHub Pages (built into `/docs`)

---

## 🗺️ Application Routes

| Path | Component | Protected | Description |
|---|---|:---:|---|
| `/` | — | — | Redirects to `/login` |
| `/login` | `Login` | ❌ | User sign-in |
| `/register` | `Register` | ❌ | Registration form |
| `/home` | `Home` | ✅ | Meal selection (Breakfast / Lunch / Dinner) |
| `/all-recipes` | `AllRecipes` | ✅ | Grid of all recipes |
| `/recipe/:id` | `SingleRecipe` | ✅ | Full recipe details |
| `**` | `Login` | ❌ | Fallback for unknown routes |

---

## 🔄 User Flow

```mermaid
flowchart LR
    A[Login] -->|valid credentials| B[Home: pick a meal]
    A -.->|no account| R[Register]
    B -->|confirm modal + success alert| C[All Recipes]
    C -->|View Recipe → preview modal| D[Recipe Details]
    B & C & D -->|Logout| A
```

---

## 📁 Project Structure

```
meals/
├── docs/                       # Production build served by GitHub Pages
├── public/                     # Static assets (favicon)
├── src/
│   ├── app/
│   │   ├── all-recipes/        # Recipes grid + preview modal
│   │   ├── home/               # Meal cards + confirm modal + success alert
│   │   ├── login/              # Login page (reactive form)
│   │   ├── navbar/             # Auth-aware navigation bar
│   │   ├── register/           # Registration page (reactive form)
│   │   ├── single-recipe/      # Recipe details page
│   │   ├── data-service.ts     # HTTP service + auth state (BehaviorSubject)
│   │   ├── nasr-guard.ts       # Functional route guard
│   │   ├── app.routes.ts       # Route definitions
│   │   ├── app.config.ts       # Router & HttpClient providers
│   │   └── app.ts / app.html   # Root component
│   ├── index.html
│   ├── main.ts                 # Application bootstrap
│   └── styles.css              # Global styles
├── angular.json
├── package.json
└── tsconfig*.json
```

---

## 🔌 API Endpoints Used

All requests go through `DataService`:

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `https://dummyjson.com/recipes` | List all recipes |
| `GET` | `https://dummyjson.com/recipes/{id}` | Single recipe details |
| `POST` | `https://dummyjson.com/user/login` | Authenticate user |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) **20.19+** (or 22.12+)
- [Angular CLI](https://angular.dev/tools/cli) **20**

```bash
npm install -g @angular/cli
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/naiw991uen-collab/meals.git
cd meals

# 2. Install dependencies (includes Bootstrap)
npm install

# 3. Start the development server
npm start
```

Open **http://localhost:4200** in your browser.

### 🔑 Demo Credentials

Login uses DummyJSON's test users. For example:

```
Username: emilys
Password: emilyspass
```

> More test users are available at [dummyjson.com/users](https://dummyjson.com/users).

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm start` | Run the dev server at `localhost:4200` |
| `npm run build` | Production build into `dist/` |
| `npm run watch` | Rebuild on file changes (development config) |
| `npm test` | Run unit tests with Karma |

---

## 🌍 Deployment (GitHub Pages)

The site is served from the `/docs` folder on the `main` branch. To redeploy:

```bash
ng build --output-path docs --base-href /meals/
# Angular 17+ puts files under docs/browser — move them up one level:
mv docs/browser/* docs/ && rmdir docs/browser

git add docs
git commit -m "Deploy to GitHub Pages"
git push
```

Then in **Settings → Pages**, set the source to **`main` branch / `/docs` folder**.

---

## 🧩 Key Implementation Details

- **Auth state** lives in a `BehaviorSubject<boolean>` (`islogined`) inside `DataService`; the navbar and the route guard both subscribe to it.
- **Route guard** (`nasrGuard`) is a modern functional `CanActivateFn` that uses `inject()` and redirects to `/login` when the user is not authenticated.
- **Signals** (`signal()`) drive the `isLoading`, `error`, and recipe data in every page component.
- **Bootstrap modals** are controlled programmatically from TypeScript (`new bootstrap.Modal(...)`) for the confirmation and recipe-preview dialogs.

---

## 🧭 Roadmap

- [ ] Persist the login token (e.g. `localStorage`) so a page refresh keeps the user signed in
- [ ] Filter recipes by the selected meal type (Breakfast / Lunch / Dinner) using `/recipes/meal-type/{type}`
- [ ] Connect the Register form to a real API endpoint
- [ ] Add form validation and a login error message for invalid credentials
- [ ] Recipe search, cuisine filter, and pagination
- [ ] Favorites list saved to `localStorage`
- [ ] Replace `any` types with typed interfaces (`Recipe`, `User`)

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 👤 Author

**naiw991uen-collab**

- GitHub: [@naiw991uen-collab](https://github.com/naiw991uen-collab)

---

<div align="center">

If you enjoyed this project, please give it a ⭐ on GitHub!

</div>
