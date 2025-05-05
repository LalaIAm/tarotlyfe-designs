# TarotLyfe Design System Naming Conventions

This document outlines the naming conventions for the TarotLyfe design system to ensure consistency and maintainability.

## Component Organization

All components are organized into three main categories:

1. **Core Components** (`src/components/core/`): Fundamental UI elements used throughout the application.
2. **Tarot Components** (`src/components/tarot/`): Components specific to tarot card functionality.
3. **Journal Components** (`src/components/journal/`): Components related to journaling features.

## File Structure

### Component Files

Each component should have its own directory with the following structure:

```
ComponentName/
├── ComponentName.jsx        # Main component file
├── ComponentName.scss       # Component-specific styles
├── ComponentName.stories.js # Storybook documentation
└── index.js                 # Re-export file
```

### JavaScript/JSX Files

- **Component files**: `PascalCase.jsx` (e.g., `Button.jsx`, `TarotCard.jsx`)
- **Utility files**: `camelCase.js` (e.g., `formatDate.js`, `useWindowSize.js`)
- **Index files**: `index.js` 
- **Configuration files**: `kebab-case.js` (e.g., `vite-config.js`)

### SCSS Files

- **Component styles**: `ComponentName.scss` (matching component name)
- **Utility/partial SCSS files**: `_camelCase.scss` (e.g., `_variables.scss`, `_mixins.scss`)
- **Main SCSS file**: `main.scss`

## Naming Conventions

### Components

- Use **PascalCase** for component names (e.g., `Button`, `CardDeck`, `JournalEntry`)
- Be descriptive but concise
- Include category prefix for specialized components when helpful:
  - `TarotCard` (instead of just `Card`)
  - `JournalEditor` (instead of just `Editor`)

### CSS Classes

- Use **kebab-case** for class names
- Follow BEM (Block, Element, Modifier) methodology:
  - **Block**: The component itself (e.g., `tarot-card`)
  - **Element**: A part of the component (e.g., `tarot-card__image`)
  - **Modifier**: A variant of the component (e.g., `tarot-card--reversed`)
- Utility classes should be short and descriptive (e.g., `mt-sm` for small margin-top)

### Imports

- Group imports in the following order:
  1. External libraries
  2. Internal components
  3. Utilities
  4. Assets
  5. Styles
- Use named exports/imports when possible for better clarity

### Props

- Use **camelCase** for prop names
- Use descriptive names for props:
  - Boolean props should be prefixed with `is`, `has`, or similar (e.g., `isReversed`, `hasBackground`)
  - Event handlers should be prefixed with `on` (e.g., `onClick`, `onCardFlip`)
  - Callback props should be named with a verb (e.g., `onChange`, `onSubmit`)

## Examples

### Component Declaration

```jsx
// Good
function Button({ variant, size, children, onClick }) {
  // ...
}

// Good - Alternative syntax
const TarotCard = ({ cardName, isReversed, onCardClick }) => {
  // ...
};
```

### CSS Class Usage

```jsx
// Good
<div className="tarot-card">
  <div className="tarot-card__image">
    <img src={cardImage} alt={cardName} />
  </div>
  <div className="tarot-card__name">{cardName}</div>
</div>

// Good - with modifier
<button className={`button button--${variant}`}>
  {children}
</button>
```

### Style Definitions (SCSS)

```scss
// Good
.tarot-card {
  position: relative;
  border-radius: $border-radius-md;
  
  &__image {
    width: 100%;
    height: auto;
  }
  
  &__name {
    @include body-text;
    margin-top: $spacing-sm;
    text-align: center;
  }
  
  &--reversed {
    transform: rotate(180deg);
  }
}
```

## Export Pattern

Use the following pattern in component index.js files:

```js
// index.js in ComponentName directory
export { default } from './ComponentName';

// index.js in category directory (e.g., core, tarot, journal)
export { default as ComponentName } from './ComponentName';
```

This allows for clean imports:

```js
import { Button, Card } from '@/components/core';
import { TarotCard } from '@/components/tarot';
