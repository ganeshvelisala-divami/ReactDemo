## 1. Styling Guidelines

- Use MUI Styled Components for styling. Common MUI component definitions should be placed in `src/common` folder.
- Inline styles (`style={{}}`) and Tailwind css are strictly forbidden
- All styles must live in `styles.ts`
- Styling approach must be consistent within the component
- MUI styled components created in `src/common` are reusable across the application and should not be redefined in individual component folders

## 2. File & Folder Structure

- Component file + style file in a single folder.
- Components and folders should follow the Pascal case and variables in the Camel case.
- Define all constants in the constants file in UPPERCASE separated by an underscore.
- Should maintain all style classes in respective files only.
  
### 1. Standardized Component Folder Structure (Mandatory)

Every reusable component **must follow this exact structure**:

src/components/[ComponentName]/
├── index.tsx # Rendering + component logic only
├── styles.ts # All styles (no inline styles)
├── types.ts # Component-specific TypeScript types & interfaces if and only - if needed otherwise use global types.ts

Rules:
- One component per folder
- No JSX outside `index.tsx`
- Define a single component per file, which should be smaller (< 200 lines).

#### Common Components Folder (Mandatory)

**Purpose**: Centralized location for shared, reusable components used across the application.

##### Folder Location
Example structure:
```
src/
├── common/
│   ├── Button/
│   │   ├── index.tsx
│   │   ├── styles.ts
│   │   └── types.ts
│   ├── Input/
│   ├── Modal/
│   ├── Card/
│   └── Loader/
``` 

#### Common vs Regular Components

| Aspect | Common Components | Regular Components |
|--------|------------------|-------------------|
| Location | `src/common/` | `src/components/` |
| Usage | Application-wide | Feature-specific |
| Props | Fully generic | Can be domain-specific |
| Dependencies | Zero business logic | May call services |
| Reusability | Used everywhere | Used in specific features |

### 2. Global Project Folder Structure Standard

Purpose:
- Clear separation of **global vs component-level logic**
- Prevents duplication and tight coupling

All React projects must follow this base structure:

```
src/
├── components/
├── common/
├── pages/
├── hooks/
├── utils/
│   └── helpers.ts        # Global non-UI helper functions (optional)
├── constants/ 
│   └── constants.ts      # Static values & hardcoded data (CONSTANT_CASE)

├── styles/
│   └── global.styles.css          # Typography, colors, spacing scale
│   └── common.styles.css          # Shared layout utilities
├── config/
├── services/
│   ├── apiClient.ts
│   ├── dashboard.service.ts # Sample service
│   └── types.ts          # ✅ API-related types ONLY 
│   ├── mappers/
│      └── dashboard.mapper.ts
├── types/ 
└── assets/
```