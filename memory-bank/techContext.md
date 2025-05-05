# TarotLyfe Technical Context

## Technology Stack

### Core Technologies

- **Frontend Framework**: ReactJS (JavaScript)
- **Build Tool**: Vite
- **Styling**: SCSS
- **Documentation**: Storybook.js
- **Testing**: Vitest
- **Package Manager**: Yarn
- **Linting**: ESLint

### Explicit Technology Choices

- JavaScript is used explicitly (not TypeScript)
- SCSS is preferred over CSS-in-JS solutions
- Component-based architecture
- Vite for fast development and optimized production builds

## Development Environment

### Setup Instructions

1. Clone the repository
2. Run `yarn install` to install dependencies
3. Run `yarn storybook` to launch Storybook for component development
4. Run `yarn dev` to start the development server

### Development Commands

| Command | Description |
|---------|-------------|
| `yarn dev` | Start development server |
| `yarn build` | Build for production |
| `yarn preview` | Preview production build |
| `yarn test` | Run tests |
| `yarn storybook` | Launch Storybook UI |
| `yarn build-storybook` | Build static Storybook for deployment |
| `yarn lint` | Run ESLint |

### Folder Structure

```
tarot-styles/
├── public/              # Static assets
├── src/
│   ├── assets/          # Project assets (images, fonts)
│   ├── stories/         # Storybook component stories
│   └── components/      # Reusable components (future)
├── .gitignore
├── eslint.config.js     # ESLint configuration
├── index.html           # Entry HTML file
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
├── vitest.workspace.js  # Vitest configuration
└── README.md            # Project documentation
```

## Dependencies and Tooling

### Core Dependencies

- React & React DOM
- Vite
- SCSS
- Storybook
- Vitest

### Tooling Philosophy

1. **Minimal Dependencies**: Keep the dependency tree as lean as possible
2. **Modern Tooling**: Use modern tools that provide the best developer experience
3. **Performance Focus**: Tools are selected with runtime and build performance in mind

## Technical Constraints

### Browser Support

- Modern browsers (last 2 versions)
- No IE11 support required
- Mobile browsers (iOS Safari, Android Chrome)

### Performance Requirements

- Components should be optimized for rendering performance
- Lighthouse performance score target: 90+
- Bundle size should be monitored and optimized

### Accessibility Requirements

- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Color contrast requirements as per brand guidelines

## Development Workflow

### Component Development Process

1. **Define Component Requirements**:
   - Identify the component's purpose and use cases
   - Document required props and behaviors
   - Determine accessibility requirements

2. **Create Component**:
   - Implement the component with proper structure and styling
   - Follow established patterns and conventions
   - Ensure responsive behavior

3. **Document in Storybook**:
   - Create Stories for various states and variations
   - Document props and usage guidelines
   - Include accessibility information

4. **Test Component**:
   - Write unit tests for functionality
   - Test for accessibility compliance
   - Test responsiveness across breakpoints

5. **Review & Refine**:
   - Peer review for code quality and standards compliance
   - UX review for usability and design compliance
   - Refine based on feedback

### Git Workflow

- Feature branches for new components
- Pull requests for code review
- Main branch should always be deployable

## Design System Implementation

### CSS Architecture

- SCSS is used for styling
- BEM methodology for class naming
- CSS variables for theming and consistency
- Mobile-first responsive approach

### Theme Implementation

- CSS custom properties (variables) for theming
- Dark and light mode support
- Color tokens mapped to semantic usage

### Asset Management

- SVG preferred for icons and illustrations
- Optimized assets for performance
- Asset naming conventions for consistency

## Tool-Specific Configurations

### Storybook Configuration

- Addons for accessibility testing
- Addons for responsive viewport testing
- Addons for documentation
- Custom theme matching TarotLyfe brand

### Vite Configuration

- Optimized build settings
- Environment variable management
- Asset handling configuration

### ESLint Configuration

- React-specific rules
- Accessibility linting
- Style consistency rules

## Deployment and CI/CD

### Build Process

- Optimized production builds with Vite
- Asset optimization
- Static Storybook generation

### Future CI/CD Considerations

- Automated testing
- Storybook deployment
- Visual regression testing
