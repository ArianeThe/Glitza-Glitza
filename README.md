#  Glitza Glitza - Project Documentation

A modern, multilingual React application showcasing a product carousel with an admin panel for easy image management. Built with Vite, featuring language switching (EN, FR, DE), dark theme, and localStorage-based image storage.

This project is currently under active development and serves as a learning and experimentation environment. Any credentials or identifiers temporarily present in the code are placeholders used for testing purposes and will be fully removed or secured in the final production-ready version.

**Live Demo**: Visit `http://localhost:3000/` after running `npm run dev`

---

##  Project Overview

**Glitza Glitza** is an interactive web application dedicated to showcasing creative products. The site features:

- ✅ **Dark Theme** - Sleek black background with white text
- ✅ **Multilingual Support** - English, French, German (3 languages)
- ✅ **Dynamic Image Carousel** - Auto-rotating product showcase with manual controls
- ✅ **Admin Panel** - Password-protected interface for managing carousel images
- ✅ **File Upload** - Add images from your computer (converted to base64)
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile

---

##  Project Architecture

```
src/
├── config/                          # ⚙️ Configuration & Translations
│   ├── index.js                    # Exports all configs
│   ├── languages.js                # SUPPORTED_LANGUAGES array
│   └── translations.js             # EN, FR, DE translations (350+ lines)
│
├── forms/                           # 📋 Reusable Form Components
│   ├── index.js                    # Exports all form components
│   ├── AddImageForm.jsx            # Add image via URL form
│   ├── UploadImageForm.jsx         # Upload image from computer
│   ├── EditImageForm.jsx           # Edit image metadata
│   └── ImageDisplay.jsx            # Display image with actions
│
├── context/                         #  State Management
│   └── LanguageContext.jsx         # Language state & translation hook
│
├── components/
│   ├── index.js                    # Central export point
│   ├── jsx/                        # React Components
│   │   ├── Header.jsx              # Page header with banner
│   │   ├── Introduction.jsx        # About section (i18n)
│   │   ├── IconFeatures.jsx        # Feature showcase (i18n)
│   │   ├── CentralSlogan.jsx       # Inspirational slogan
│   │   ├── Manifesto.jsx           # Brand manifesto
│   │   ├── ProductShowcase.jsx     # Image carousel
│   │   ├── WhereToFind.jsx         # Location information
│   │   ├── Footer.jsx              # Page footer
│   │   ├── LanguageSwitcher.jsx    # Language selector (top-right)
│   │   └── AdminPanel.jsx          # Admin interface (bottom-right)
│   │
│   └── css/                        # Component Styles
│       ├── Header.css
│       ├── Introduction.css
│       ├── IconFeatures.css
│       ├── CentralSlogan.css
│       ├── Manifesto.css
│       ├── ProductShowcase.css     # Carousel styles
│       ├── WhereToFind.css
│       ├── Footer.css
│       ├── LanguageSwitcher.css
│       └── AdminPanel.css          # Admin panel styles
│
├── App.jsx                         # Root component with providers
├── App.css                         # Global styles & dark theme
├── main.jsx                        # Entry point
└── index.css                       # Base styles

public/
├── glitza_glitza_01.png           # Product images
├── glitza_glitza_02.png
├── glitza_glitza_03.png
├── glitza_glitza_04.png           # Logo/favicon

package.json
vite.config.js
eslint.config.js
```

---

##  Features & Components

### 1. **LanguageContext** (`src/context/LanguageContext.jsx`)
State management for language selection and translations.

**Key Functions:**
```javascript
const { language, setLanguage, t } = useLanguage();
// language: current language code ('en', 'fr', 'de')
// setLanguage: change active language
// t(): translate strings by path (e.g., t('header.shopButton'))
```

### 2. **Config System** (`src/config/`)
Centralized configuration for languages and translations.

**files:**
- `languages.js` - List of supported languages with flags
- `translations.js` - Complete translation object for all 3 languages
- `index.js` - Central export point

### 3. **Form Components** (`src/forms/`)
Modular, reusable form components for admin panel.

**Components:**
- `AddImageForm` - URL-based image addition
- `UploadImageForm` - File upload from computer
- `EditImageForm` - Edit image metadata
- `ImageDisplay` - View & manage existing images

### 4. **Product Carousel** (`src/components/jsx/ProductShowcase.jsx`)
Dynamic image carousel with localStorage persistence.

**Features:**
- Auto-rotates every 5 seconds
- Manual navigation (← → buttons)
- Dot indicators for direct image selection
- Responsive design

### 5. **Admin Panel** (`src/components/jsx/AdminPanel.jsx`)
Password-protected image management interface.

**Features:**
- Login with password (`glitza2024`)
- Add images via URL or file upload
- Edit existing images
- Delete images
- Reset to default images
- All data stored in localStorage

---

##  Installation & Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
```bash
# Clone repository
git clone <repository-url>
cd glitza-glitza

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment
- **Development Server**: `http://localhost:3000/` (configured to use port 3000 for better compatibility)
- **Admin Password**: `glitza2024`
- **Storage**: Browser localStorage (no database required)

> **Note**: The dev script has been customized to run `vite --host 0.0.0.0 --port 3000` instead of the default Vite port (5173). This ensures the server is accessible on all network interfaces and uses a more stable port configuration.

---

##  Key Files & Their Purpose

| File | Purpose | Lines |
|------|---------|-------|
| `src/config/translations.js` | Translations EN/FR/DE | 200+ |
| `src/context/LanguageContext.jsx` | Language state management | 35 |
| `src/components/jsx/AdminPanel.jsx` | Admin interface with forms | 290+ |
| `src/components/jsx/ProductShowcase.jsx` | Carousel component | 100+ |
| `src/forms/` | Modular form components | 4 files |
| `src/config/languages.js` | Language definitions | 8 |

---

##  Unit Tests Examples

### Setting Up Tests
To add testing capability, install Jest and React Testing Library:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

### Example 1: Testing LanguageContext Hook

**File**: `src/context/LanguageContext.test.jsx`

```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { LanguageProvider, useLanguage } from './LanguageContext';

describe('LanguageContext', () => {
  it('should provide default language as "en"', () => {
    const wrapper = ({ children }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => useLanguage(), { wrapper });

    expect(result.current.language).toBe('en');
  });

  it('should change language when setLanguage is called', () => {
    const wrapper = ({ children }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => useLanguage(), { wrapper });

    act(() => {
      result.current.setLanguage('fr');
    });

    expect(result.current.language).toBe('fr');
  });

  it('should translate keys correctly', () => {
    const wrapper = ({ children }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => useLanguage(), { wrapper });

    const translated = result.current.t('header.shopButton');
    expect(translated).toBe('Visit our Etsy Shop');
  });

  it('should return path when translation key not found', () => {
    const wrapper = ({ children }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => useLanguage(), { wrapper });

    const fallback = result.current.t('nonexistent.key');
    expect(fallback).toBe('nonexistent.key');
  });

  it('should handle nested translation paths', () => {
    const wrapper = ({ children }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => useLanguage(), { wrapper });

    const intro = result.current.t('introduction.title');
    expect(intro).toBe('Glitza Glitza, what is it ?');
  });
});
```

### Example 2: Testing LanguageSwitcher Component

**File**: `src/components/jsx/LanguageSwitcher.test.jsx`

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LanguageSwitcher from './LanguageSwitcher';
import { LanguageProvider } from '../../context/LanguageContext';

describe('LanguageSwitcher', () => {
  const renderWithProvider = (component) => {
    return render(
      <LanguageProvider>
        {component}
      </LanguageProvider>
    );
  };

  it('should render all language buttons', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    expect(screen.getByTitle('English')).toBeInTheDocument();
    expect(screen.getByTitle('Français')).toBeInTheDocument();
    expect(screen.getByTitle('Deutsch')).toBeInTheDocument();
  });

  it('should display language codes (EN, FR, DE)', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    expect(screen.getByText('EN')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
    expect(screen.getByText('DE')).toBeInTheDocument();
  });

  it('should mark active language button', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    const enButton = screen.getByTitle('English');
    expect(enButton).toHaveClass('active');
  });

  it('should change language on button click', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    const frButton = screen.getByTitle('Français');
    fireEvent.click(frButton);
    
    expect(frButton).toHaveClass('active');
  });
});
```

### Example 3: Testing AddImageForm Component

**File**: `src/forms/AddImageForm.test.jsx`

```javascript
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AddImageForm from './AddImageForm';

describe('AddImageForm', () => {
  it('should render URL input field', () => {
    const mockSubmit = vi.fn();
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={vi.fn()}
        placeholder="Image URL"
        buttonText="Add Image"
      />
    );

    expect(screen.getByPlaceholderText('Image URL')).toBeInTheDocument();
  });

  it('should render alt text input field', () => {
    const mockSubmit = vi.fn();
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={vi.fn()}
        buttonText="Add Image"
      />
    );

    expect(screen.getByPlaceholderText('Alt text (optional)')).toBeInTheDocument();
  });

  it('should render submit button with custom text', () => {
    const mockSubmit = vi.fn();
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={vi.fn()}
        buttonText="Custom Button"
      />
    );

    expect(screen.getByText('Custom Button')).toBeInTheDocument();
  });

  it('should call onChange when URL is typed', () => {
    const mockChange = vi.fn();
    const mockSubmit = vi.fn();
    
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={mockChange}
        buttonText="Add"
      />
    );

    const urlInput = screen.getByPlaceholderText('Image URL');
    fireEvent.change(urlInput, { target: { value: 'https://example.com/image.jpg' } });

    expect(mockChange).toHaveBeenCalled();
  });

  it('should call onSubmit when form is submitted', () => {
    const mockSubmit = vi.fn();
    
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: 'https://example.com/image.jpg', alt: 'Test' }}
        onChange={vi.fn()}
        buttonText="Add"
      />
    );

    const button = screen.getByText('Add');
    fireEvent.click(button);

    expect(mockSubmit).toHaveBeenCalled();
  });
});
```

### Example 4: Testing ProductShowcase Carousel

**File**: `src/components/jsx/ProductShowcase.test.jsx`

```javascript
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProductShowcase from './ProductShowcase';
import { LanguageProvider } from '../../context/LanguageContext';

describe('ProductShowcase (Carousel)', () => {
  const renderWithProvider = (component) => {
    return render(
      <LanguageProvider>
        {component}
      </LanguageProvider>
    );
  };

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  it('should render carousel title', () => {
    renderWithProvider(<ProductShowcase />);
    expect(screen.getByText('Experience the Magic')).toBeInTheDocument();
  });

  it('should render navigation buttons', () => {
    renderWithProvider(<ProductShowcase />);
    
    expect(screen.getByLabelText('Previous image')).toBeInTheDocument();
    expect(screen.getByLabelText('Next image')).toBeInTheDocument();
  });

  it('should render dot indicators for each image', () => {
    renderWithProvider(<ProductShowcase />);
    
    const dots = screen.getAllByRole('button', { name: /Go to slide/ });
    expect(dots.length).toBe(3); // 3 default images
  });

  it('should navigate to next image on next button click', () => {
    renderWithProvider(<ProductShowcase />);
    
    const nextBtn = screen.getByLabelText('Next image');
    fireEvent.click(nextBtn);
    
    // Check if second dot is active
    const secondDot = screen.getByLabelText('Go to slide 2');
    expect(secondDot).toHaveClass('active');
  });

  it('should navigate to previous image on prev button click', () => {
    renderWithProvider(<ProductShowcase />);
    
    const prevBtn = screen.getByLabelText('Previous image');
    fireEvent.click(prevBtn);
    fireEvent.click(prevBtn);
    
    // Should wrap around to last image
    const lastDot = screen.getByLabelText('Go to slide 3');
    expect(lastDot).toHaveClass('active');
  });

  it('should display message when no images available', () => {
    // Set empty images in localStorage
    localStorage.setItem('productShowcaseImages', JSON.stringify([]));
    
    renderWithProvider(<ProductShowcase />);
    expect(screen.getByText(/No images yet/)).toBeInTheDocument();
  });

  it('should auto-rotate images', async () => {
    vi.useFakeTimers();
    renderWithProvider(<ProductShowcase />);

    const firstDot = screen.getByLabelText('Go to slide 1');
    expect(firstDot).toHaveClass('active');

    // Fast-forward 5 seconds
    vi.advanceTimersByTime(5000);

    await waitFor(() => {
      const secondDot = screen.getByLabelText('Go to slide 2');
      expect(secondDot).toHaveClass('active');
    });

    vi.useRealTimers();
  });
});
```

### Example 5: Testing AdminPanel Authentication

**File**: `src/components/jsx/AdminPanel.test.jsx`

```javascript
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AdminPanel from './AdminPanel';

describe('AdminPanel', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render admin toggle button', () => {
    render(<AdminPanel />);
    expect(screen.getByTitle('Admin Panel')).toBeInTheDocument();
  });

  it('should show login form when panel is opened', () => {
    render(<AdminPanel />);
    
    const toggleBtn = screen.getByTitle('Admin Panel');
    fireEvent.click(toggleBtn);
    
    expect(screen.getByPlaceholderText('Enter admin password')).toBeInTheDocument();
  });

  it('should reject incorrect password', () => {
    render(<AdminPanel />);
    
    const toggleBtn = screen.getByTitle('Admin Panel');
    fireEvent.click(toggleBtn);
    
    const passwordInput = screen.getByPlaceholderText('Enter admin password');
    const loginBtn = screen.getByText('Login');
    
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
    fireEvent.click(loginBtn);
    
    // Alert should be called (you can spy on window.alert)
    expect(screen.getByPlaceholderText('Enter admin password')).toBeInTheDocument();
  });

  it('should accept correct password', () => {
    render(<AdminPanel />);
    
    const toggleBtn = screen.getByTitle('Admin Panel');
    fireEvent.click(toggleBtn);
    
    const passwordInput = screen.getByPlaceholderText('Enter admin password');
    const loginBtn = screen.getByText('Login');
    
    fireEvent.change(passwordInput, { target: { value: 'glitza2024' } });
    fireEvent.click(loginBtn);
    
    // Should show admin content
    expect(screen.getByText('Add New Image')).toBeInTheDocument();
  });

  it('should display logout button after login', () => {
    render(<AdminPanel />);
    
    const toggleBtn = screen.getByTitle('Admin Panel');
    fireEvent.click(toggleBtn);
    
    const passwordInput = screen.getByPlaceholderText('Enter admin password');
    fireEvent.change(passwordInput, { target: { value: 'glitza2024' } });
    fireEvent.click(screen.getByText('Login'));
    
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });
});
```

---

##  Configuration Files

### `src/config/languages.js`
```javascript
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
];

export const DEFAULT_LANGUAGE = 'en';
```

### `src/config/translations.js`
Complete translation object with 200+ lines covering:
- Header, Introduction, Features
- Central Slogan, Manifesto
- Product Showcase, Where to Find
- Footer

All in 3 languages: English, French, German

---

##  Data Storage

All application data is stored in **browser localStorage**:

```javascript
// Product images
localStorage.getItem('productShowcaseImages')
// Returns: JSON array of image objects
// Example: [{ id: 1, url: 'base64-or-url', alt: 'Image description' }]
```

**No backend or database required!**

---

##  Styling & Theme

- **Dark Theme**: Black background (#000000), white text (#FFFFFF)
- **Primary Colors**: Pink (#FFB6C1), Purple (#DD80DD)
- **CSS Variables**: Centralized in App.css for easy customization
- **Responsive**: Mobile-first approach with media queries

---

##  Build & Deployment

### Development
```bash
npm run dev      # Start dev server with HMR
```

### Production
```bash
npm run build    # Create optimized build
npm run preview  # Preview production build locally
```

**Output**: `dist/` folder ready for deployment

---

##  Security Notes

 **Important**: The admin password (`glitza2024`) is hardcoded in `AdminPanel.jsx`. 

For production:
1. Consider environment variables for password
2. Implement proper authentication
3. Use backend API instead of localStorage
4. Add HTTPS encryption

---

##  API Reference

### useLanguage Hook
```javascript
const { language, setLanguage, t } = useLanguage();

// language: string ('en' | 'fr' | 'de')
// setLanguage: (lang: string) => void
// t: (path: string) => string | any
```

### Product Image Structure
```javascript
{
  id: number,              // Unique identifier (timestamp)
  url: string,             // Image URL or base64 data
  alt: string              // Alternative text
}
```

---

##  Troubleshooting

| Issue | Solution |
|-------|----------|
| Images not showing | Check file URLs or base64 encoding |
| Language not changing | Clear localStorage and refresh |
| Admin panel won't open | Check browser console for errors |
| Build fails | Run `npm install` and try again |

---

##  Dependencies

- **React** 18.3.1 - UI library
- **Vite** 7.2.4 - Build tool
- **ESLint** - Code quality

---

##  License

This project is part of the Glitza Glitza brand portfolio.

---

##  Development Guidelines

### Adding a New Language
1. Add entry to `SUPPORTED_LANGUAGES` in `src/config/languages.js`
2. Add translations object in `src/config/translations.js`
3. Update `LanguageSwitcher.jsx` if needed (it reads from config)

### Adding a New Form Component
1. Create file in `src/forms/ComponentName.jsx`
2. Export in `src/forms/index.js`
3. Import and use in AdminPanel or other components

### Adding New Content Section
1. Create component in `src/components/jsx/`
2. Create styles in `src/components/css/`
3. Add translations in `src/config/translations.js`
4. Import and add to `App.jsx`

---

##  Features Roadmap

- [ ] Backend API integration
- [ ] Database storage (MongoDB/PostgreSQL)
- [ ] User authentication system
- [ ] Image optimization & CDN
- [ ] Analytics tracking
- [ ] SEO optimization
- [ ] PWA capabilities
- [ ] E-commerce integration

---



