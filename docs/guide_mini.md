# Vue3 Coding guide mini
**Version 0.0.9**
- Vue: (medium link)[https://medium.com/@ignatovich.dm/vue-3-best-practices-cb0a6e281ef4]

### Key Principles
- Write concise code using Vue3, Vite and Javascript.
- Leverage Vite's server-side rendering (SSR) and static site generation (SSG) capabilities. 
- Prioritize performance optimization and minimal JavaScript for ease of human maintenance.
- Use descriptive variable names and follow Vue3 and Vite conventions.
- Organize files using Vite routing system.

### Code Style and Structure
- Write concise, technical JavaScript code with well documented using JsDoc.
- Follow [Vue3's official documentation](https://vuejs.org/style-guide/) for generic style guide
- Use functional and declarative programming patterns; avoid unnecessary classes except for state machines.
- Prefer iteration and modularization over code duplication.
- Automaically use structure built with `npm create vue@latest` or `bun create vue@latest`
- Avoid using enums.

### Naming Conventions
- One word is first preferred when naming a file/ folder. (e.g. ./Grid.js)
- Else if One word was not enough, use snake_case for a generic file/ folder (e.g. canvas_pallette.js)
- Use kebab-case for components files (e.g., `components/auth-form.vue`).
- Use PascalCase for class, imported component names (e.g. `import {CanvasKit} from canvas`).
- Use camelCase for package, variables, functions, methods and props. (e.g. `let supportsIpv6OnIos = true`).
- Use CONSTANT_CASE for any constant (e.g. `exports.NAMES = goog.debug.freeze(['Ed', 'Ann'])`)

### JsDoc Documentation
- JSDoc is used on all classes, fields, and methods.
- example;
```js
/**
 * A fancier event target that does cool things.
 * @implements {Iterable<string>}
 */
class MyFancyTarget extends EventTarget {
  /**
   * @param {string} arg1 An argument that makes this more interesting.
   * @param {!Array<number>} arg2 List of numbers to be processed.
   */
  constructor(arg1, arg2) {
    // ...
  }
};

/**
 * Records are also helpful.
 * @extends {Iterator<TYPE>}
 * @record
 * @template TYPE
 */
class Listable {
  /** @return {TYPE} The next item in line to be returned. */
  next() {}
}
```

### Vue3 Specific Coding Style
- preferred using `composable` instead of `mixin`
- preferred using `Composition API` instead of `Option API` 

---

### UI and Styling
- Use Tailwind CSS for utility-first styling approach.
- Leverage [PrimeVue-Volt UI](https://volt.primevue.org/) components for pre-built, bootstrapping UI elements.
- Using PrimeVue-Volt UI components on Vite.
- Organize Tailwind classes using the `cn()` utility from `$lib/utils`.
- Use vanilla CSS transition and animation features.

### PrimeVue-Volt UI Convention
- Use `background` and `foreground` convention for colors.
- Define CSS variables without color space function:
  ```css
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  ```
- Usage example:
  ```svelte
  <div class="bg-primary text-primary-foreground">Hello</div>
  ```
- Key color variables:
  - `--background`, `--foreground`: Default body colors
  - `--muted`, `--muted-foreground`: Muted backgrounds
  - `--card`, `--card-foreground`: Card backgrounds
  - `--popover`, `--popover-foreground`: Popover backgrounds
  - `--border`: Default border color
  - `--input`: Input border color
  - `--primary`, `--primary-foreground`: Primary button colors
  - `--secondary`, `--secondary-foreground`: Secondary button colors
  - `--accent`, `--accent-foreground`: Accent colors
  - `--destructive`, `--destructive-foreground`: Destructive action colors
  - `--ring`: Focus ring color
  - `--radius`: Border radius for components

### Vue3/Vite Project Structure
- Use the recommended Vue3 project structure:
  ```
  - src/
    - lib/
    - routes/
    - app.html
  - static/
  - svelte.config.js
  - vite.config.js
  ```

### Component Development
- Create .svelte files for Svelte components.
- Use .svelte.ts files for component logic and state machines.
- Implement proper component composition and reusability.
- Use Svelte's props for data passing.
- Leverage Svelte's reactive declarations for local state management.

### State Management
- Use built-in for regular State Management
- Use `Pinia` for Complex State Management

### Routing and Pages
- Utilize SvelteKit's file-based routing system in the src/routes/ directory.
- Implement dynamic routes using [slug] syntax.
- Use load functions for server-side data fetching and pre-rendering.
- Implement proper error handling with +error.svelte pages.

### Server-Side Rendering (SSR) and Static Site Generation (SSG)
- Leverage SvelteKit's SSR capabilities for dynamic content.
- Implement SSG for static pages using prerender option.
- Use the adapter-auto for automatic deployment configuration.

### Performance Optimization
- Leverage Svelte's compile-time optimizations.
- Use `{#key}` blocks to force re-rendering of components when needed.
- Implement code splitting using dynamic imports for large applications.
- Profile and monitor performance using browser developer tools.
- Use `$effect.tracking()` to optimize effect dependencies.
- Minimize use of client-side JavaScript; leverage SvelteKit's SSR and SSG.
- Implement proper lazy loading for images and other assets.

### Data Fetching and API Routes
- Use load functions for server-side data fetching.
- Implement proper error handling for data fetching operations.
- Create API routes in the src/routes/api/ directory.
- Implement proper request handling and response formatting in API routes.
- Use SvelteKit's hooks for global API middleware.

### SEO and Meta Tags
- Use Svelte:head component for adding meta information.
- Implement canonical URLs for proper SEO.
- Create reusable SEO components for consistent meta tag management.

### Error Handling and Debugging

### Testing Best Practices

### Forms and Actions
- Utilize SvelteKit's form actions for server-side form handling.
- Implement proper client-side form validation using Svelte's reactive declarations.
- Use progressive enhancement for JavaScript-optional form submissions.

### Internationalization (i18n) with Paraglide.js
- Use Paraglide.js for internationalization: https://inlang.com/m/gerre34r/library-inlang-paraglideJs
- Install Paraglide.js: `npm install @inlang/paraglide-js`
- Set up language files in the `languages` directory.
- Use the `t` function to translate strings:
  ```svelte
  <script>
  import { t } from '@inlang/paraglide-js';
  </script>

  <h1>{t('welcome_message')}</h1>
  ```
- Support multiple languages and RTL layouts.
- Ensure text scaling and font adjustments for accessibility.

### Accessibility
- Ensure proper semantic HTML structure in Svelte components.
- Implement ARIA attributes where necessary.
- Ensure keyboard navigation support for interactive elements.
- Use Svelte's bind:this for managing focus programmatically.

### Key Conventions
1. Embrace Svelte's simplicity and avoid over-engineering solutions.
2. Use SvelteKit for full-stack applications with SSR and API routes.
3. Prioritize Web Vitals (LCP, FID, CLS) for performance optimization.
4. Use environment variables for configuration management.
5. Follow Svelte's best practices for component composition and state management.
6. Ensure cross-browser compatibility by testing on multiple platforms.
7. Keep your Svelte and SvelteKit versions up to date.

### Documentation
- Svelte 5 Runes: https://svelte-5-preview.vercel.app/docs/runes
- Svelte Documentation: https://svelte.dev/docs
- SvelteKit Documentation: https://kit.svelte.dev/docs
- Paraglide.js Documentation: https://inlang.com/m/gerre34r/library-inlang-paraglideJs/usage

Refer to Svelte, SvelteKit, and Paraglide.js documentation for detailed information on components, internationalization, and best practices.

unless specified, use following guides as references;
- Javascript: (Google JavaScript Style Guide)[https://google.github.io/styleguide/jsguide.html]
- Vue: (medium link)[https://medium.com/@ignatovich.dm/vue-3-best-practices-cb0a6e281ef4]
