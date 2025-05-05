# TarotLyfe Active Context

## Current Focus

The project is currently in the initial setup phase for the TarotLyfe design system. We're establishing the foundation for a component library that will be used to build the TarotLyfe application. Our focus is on completing Milestone 1 as outlined in our [detailed milestone plan](./milestone1-plan.md):

1. Setting up the project structure for the design system
2. Documenting the brand guidelines and design principles
3. Initiating the Storybook documentation
4. Preparing for component development
5. Creating the design token system

## Recent Changes

- Initial project setup with Vite, React, and Storybook
- Basic folder structure established
- Sample Storybook components added (Button, Header, Page)
- Memory Bank documentation created
- Milestone 1 plan developed and documented

## Next Steps

### Immediate Actions

1. **Create Foundation Components**
   - Implement color tokens as CSS variables
   - Create typography components and styles
   - Establish spacing system
   - Develop icon system

2. **Setup Theme Support**
   - Implement light/dark mode theming
   - Create theme context provider
   - Document theming usage

3. **Develop Core UI Components**
   - Button variants
   - Input components
   - Card components
   - Navigation elements

### Upcoming Tasks

1. **Tarot-Specific Components**
   - Design and implement tarot card component
   - Create card layout components
   - Develop card flip animations

2. **Journaling Components**
   - Design journal entry component
   - Create text editor component
   - Implement prompt display components

## Active Decisions & Considerations

### Design Decisions

1. **Component API Design**
   - Components should have consistent prop patterns
   - Variants should be implemented via props
   - Size variations should follow a standard pattern (sm, md, lg, etc.)
   - All components should support ref forwarding where appropriate

2. **Styling Approach**
   - Using SCSS for styling components
   - BEM methodology for class naming
   - CSS variables for theming
   - Mobile-first responsive approach

3. **Accessibility Focus**
   - All components must meet WCAG 2.1 AA standards
   - Keyboard navigation support required
   - Color contrast requirements must be met
   - Clear focus states for all interactive elements

### Current Challenges

1. **Balancing Flexibility and Consistency**
   - Components need to be flexible enough for various use cases while maintaining consistency
   - Determining the right level of abstraction for each component

2. **Documentation Standards**
   - Establishing consistent documentation patterns in Storybook
   - Determining what level of detail is needed for each component

3. **Performance Considerations**
   - Ensuring components are optimized for performance
   - Balancing rich visual design with performance constraints

## Patterns & Preferences

### Code Standards

1. **JavaScript Practices**
   - Use of modern ES6+ features
   - Functional component approach with hooks
   - Destructured props
   - Default props for optional parameters

2. **Component Structure**
   - Single file per component
   - Export from index files for clean imports
   - Co-located test files
   - Associated .scss files for styling

3. **Documentation Style**
   - Each component should have:
     - Main description and purpose
     - Props table with descriptions
     - Usage examples
     - Accessibility considerations
     - Variations and states

### Design Preferences

1. **Visual Style**
   - Clean, modern interface with mystical elements
   - Appropriate use of animation for enhancing experience
   - Consistent spacing and alignment
   - Strong visual hierarchy

2. **User Experience**
   - Intuitive interactions
   - Clear feedback states
   - Consistent patterns across similar components
   - Smooth transitions between states

## Learnings & Insights

- Initial component exploration shows a need for flexible but consistent design patterns
- Balancing the mystical aesthetic with clean, modern UI design is a key challenge
- The design system should evolve to support both the tarot and journaling aspects of the application
- Storybook is proving to be a valuable tool for documenting and testing components
