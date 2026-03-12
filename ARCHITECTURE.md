# 📚 Architecture Overview - Glitza Glitza

Quick reference guide for the project structure and file organization.

---

## 🎯 Core Structure

```
glitza-glitza/
├── src/
│   ├── config/                  # 🎛️ Configuration & Translations
│   │   ├── index.js            # Central exports
│   │   ├── languages.js        # 3 languages (EN, FR, DE)
│   │   └── translations.js     # 200+ lines of translations
│   │
│   ├── context/                 # 🔄 Global State
│   │   └── LanguageContext.jsx  # Language state management
│   │
│   ├── forms/                   # 📋 Reusable Form Components
│   │   ├── index.js
│   │   ├── AddImageForm.jsx
│   │   ├── UploadImageForm.jsx
│   │   ├── EditImageForm.jsx
│   │   └── ImageDisplay.jsx
│   │
│   ├── components/              # 🎨 UI Components
│   │   ├── index.js
│   │   ├── jsx/
│   │   │   ├── Header.jsx
│   │   │   ├── Introduction.jsx
│   │   │   ├── IconFeatures.jsx
│   │   │   ├── CentralSlogan.jsx
│   │   │   ├── Manifesto.jsx
│   │   │   ├── ProductShowcase.jsx (Carousel)
│   │   │   ├── WhereToFind.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LanguageSwitcher.jsx
│   │   │   └── AdminPanel.jsx
│   │   │
│   │   └── css/
│   │       └── [Component].css
│   │
│   ├── test/                    # 🧪 Test Setup
│   │   └── setup.js
│   │
│   ├── App.jsx                  # Root Component
│   ├── App.css                  # Global Styles
│   ├── main.jsx                 # Entry Point
│   └── index.css                # Base Styles
│
├── public/
│   ├── glitza_glitza_01.png
│   ├── glitza_glitza_02.png
│   ├── glitza_glitza_03.png
│   └── glitza_glitza_04.png
│
├── dist/                        # Production Build
├── node_modules/
│
├── package.json
├── vite.config.js
├── vitest.config.js
├── eslint.config.js
│
├── README.md                    # Full Documentation
├── TESTING.md                   # Testing Guide
├── ARCHITECTURE.md              # This File
│
└── .gitignore

```

---

## 📂 Detailed Breakdown

### `/src/config/` - Configuration Layer

**Purpose:** Centralize all configuration and language/translation data

**Files:**
- `index.js` - Exports all configs
- `languages.js` - Array of supported languages
- `translations.js` - Translation objects for EN, FR, DE

**Usage:**
```javascript
import { translations, SUPPORTED_LANGUAGES } from '../config';
```

---

### `/src/context/` - State Management

**Purpose:** Global state using React Context API

**Files:**
- `LanguageContext.jsx` - Language state + `useLanguage()` hook

**Usage:**
```javascript
import { useLanguage } from '../../context/LanguageContext';

const Component = () => {
  const { language, setLanguage, t } = useLanguage();
  return <h1>{t('header.title')}</h1>;
};
```

---

### `/src/forms/` - Reusable Form Components

**Purpose:** Modular, self-contained form components

**Components:**
1. **AddImageForm** - Add image via URL
2. **UploadImageForm** - Upload from computer
3. **EditImageForm** - Modify image data
4. **ImageDisplay** - View & manage image

**Usage:**
```javascript
import { AddImageForm, UploadImageForm } from '../../forms';

// Use in AdminPanel or other components
<AddImageForm
  value={newImage}
  onChange={setNewImage}
  onSubmit={handleAdd}
  buttonText="Add Image"
/>
```

---

### `/src/components/jsx/` - UI Components

**Main Components:**

| Component | Purpose |
|-----------|---------|
| Header | Page header with logo banner |
| Introduction | "What is Glitza Glitza?" section |
| IconFeatures | 3-column feature showcase |
| CentralSlogan | Inspirational tagline |
| Manifesto | Brand values & mission |
| ProductShowcase | Image carousel (main feature) |
| WhereToFind | Location information |
| Footer | Page footer |
| LanguageSwitcher | Language selector (top-right) |
| AdminPanel | Admin interface (bottom-right) |

**Pattern:** Each component imports its CSS and uses `useLanguage()` for translations

---

### `/src/components/css/` - Styling

**Structure:**
- Dark theme (#000000 background, #FFFFFF text)
- CSS variables for colors and spacing
- Responsive design with media queries
- Animations: slideInUp, float, pulse, shimmer

**Dark Theme Colors:**
```css
--color-primary-pink: #FFB6C1
--color-primary-purple: #DD80DD
--color-white: #FFFFFF
--color-black: #000000
```

---

### `/src/test/` - Testing Configuration

**Files:**
- `setup.js` - Test environment setup, mocks, utilities

**Includes:**
- localStorage mock
- window.matchMedia mock
- Testing Library configuration
- Jest-DOM matchers

---

## 🔄 Data Flow

```
User Interaction
       ↓
Component (jsx/)
       ↓
useLanguage() Hook ← LanguageContext
       ↓
t('key.path') → translations[language][key][path]
       ↓
Rendered UI with correct language
```

---

## 💾 Storage Architecture

### localStorage Keys

```javascript
// Images for carousel
localStorage.getItem('productShowcaseImages')
// Returns: [{ id, url, alt }]
```

**No backend required** - All data stored in browser

---

## 🎨 Styling Architecture

### CSS Organization

1. **Global** - `App.css` (dark theme)
2. **Component** - Each component has its own CSS file
3. **Variables** - Centralized in App.css

### Responsive Breakpoints

```css
/* Desktop */
default styles

/* Tablet & Mobile */
@media (max-width: 768px) {
  /* Mobile adjustments */
}
```

---

## 🔐 Security Boundaries

**Admin Panel:**
- Password: `glitza2024` (in AdminPanel.jsx)
- No backend authentication
- ⚠️ **Not production-ready**

**For Production:**
- Move password to environment variables
- Implement backend authentication
- Add HTTPS
- Use secure token storage (httpOnly cookies)

---

## 📦 Import Patterns

### Absolute Imports (if alias configured)

```javascript
import { translations } from '@/config';
import { useLanguage } from '@/context/LanguageContext';
import { AddImageForm } from '@/forms';
```

### Relative Imports (current setup)

```javascript
import { translations } from '../../config';
import { useLanguage } from '../../context/LanguageContext';
import { AddImageForm } from '../../forms';
```

---

## 🚀 Component Lifecycle Example

**ProductShowcase (Carousel):**

```
Mount
  ↓
Load images from localStorage
  ↓
Set up auto-rotation interval (5s)
  ↓
User interacts (click, dot selection)
  ↓
Update currentIndex state
  ↓
Render new image
  ↓
Unmount
  ↓
Clear interval
```

---

## 🧪 Test File Structure

Tests mirror component structure:

```
src/
├── components/jsx/Component.jsx
├── components/jsx/Component.test.jsx  ← Same location
│
├── forms/Component.jsx
├── forms/Component.test.jsx           ← Same location
│
└── context/Hook.jsx
   └── context/Hook.test.jsx           ← Same location
```

---

## ⚙️ Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.js` | Vite build configuration |
| `vitest.config.js` | Testing configuration |
| `eslint.config.js` | Code linting rules |
| `package.json` | Dependencies & scripts |

---

## 🔍 Key Dependencies

```json
{
  "react": "18.3.1",
  "vite": "7.2.4"
}
```

**Dev Dependencies:**
```json
{
  "vitest": "latest",
  "@testing-library/react": "latest",
  "@testing-library/jest-dom": "latest"
}
```

---

## 📊 Metrics

- **Total Modules:** 60 (production build)
- **CSS Bundle:** 30.27 kB (minified), 5.81 kB (gzipped)
- **JS Bundle:** 216.91 kB (minified), 67.60 kB (gzipped)
- **Build Time:** ~1.3 seconds

---

## 🎯 Design Principles

1. **Separation of Concerns**
   - Config/Translations in `/config/`
   - UI Components in `/components/`
   - Forms in `/forms/`
   - State in `/context/`

2. **Reusability**
   - Form components can be used anywhere
   - Translations are centralized
   - Languages are modular

3. **Maintainability**
   - Clear file organization
   - Descriptive naming
   - Self-documenting code

4. **Testability**
   - Pure components
   - Mocked dependencies
   - Separated concerns

---

## 🚦 Next Steps

To extend the architecture:

1. **Add New Language** → Edit `config/languages.js` & `config/translations.js`
2. **Add New Form** → Create in `/forms/`, export in `index.js`
3. **Add New Section** → Create component in `components/jsx/`, add CSS
4. **Add Tests** → Create `.test.jsx` file next to component
5. **Backend Integration** → Move state to custom hooks, API calls in effects

---

**This architecture is designed to scale smoothly! 🚀**
