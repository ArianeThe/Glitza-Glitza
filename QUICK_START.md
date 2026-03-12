#  Quick Start Guide - Glitza Glitza

Get up and running in 5 minutes!

---

##  Installation (1 min)

```bash
# Navigate to project
cd glitza-glitza

# Install dependencies
npm install

# Start development server
npm run dev
```

** Site ready at:** `http://localhost:5173/`

---

##  Key Features to Try

###  Language Switching
- Click the **flag buttons** in top-right corner
- Choose: **EN 🇬🇧 | FR 🇫🇷 | DE 🇩🇪**
- All content updates instantly

###  Product Carousel
- **Auto-rotates** every 5 seconds
- Click **← →** arrows to navigate manually
- Click **dots** at bottom to jump to specific image

###  Admin Panel
- Click **⚙️ button** in bottom-right
- **Password:** `glitza2024`
- **Add images from:**
  - URL (web link)
  - Computer (upload from disk)
- **Edit/Delete** existing images
- **Reset** to default images

---

##  Project Structure (Quick Reference)

```
src/
├── config/           → Languages & translations
├── context/          → Language state management
├── forms/            → Reusable form components
├── components/       → UI components (jsx/ + css/)
└── test/             → Test setup
```

** Learn more:** See `ARCHITECTURE.md`

---

##  Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Watch mode (re-run on file change)
npm test -- --watch

# Test coverage report
npm run test:coverage
```

---

##  Common Tasks

### Change Admin Password

**File:** `src/components/jsx/AdminPanel.jsx` (line 31)

```javascript
const ADMIN_PASSWORD = 'glitza2024'; // Change this
```

###  Add a New Language

1. Edit `src/config/languages.js`
2. Add to `SUPPORTED_LANGUAGES`:
   ```javascript
   { code: 'es', name: 'Español', flag: '🇪🇸' }
   ```

3. Edit `src/config/translations.js`
4. Add translations object:
   ```javascript
   es: {
     header: { shopButton: 'Visitar nuestra tienda Etsy' },
     // ... rest of translations
   }
   ```

###  Add Content Section

1. Create component: `src/components/jsx/MySectionComponent.jsx`
2. Create styles: `src/components/css/MySectionComponent.css`
3. Add translations in `src/config/translations.js`
4. Import in `src/App.jsx` and add to JSX

###  Write Tests

Create file next to component: `Component.test.jsx`

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

---

##  Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | **Full documentation** with all details |
| `ARCHITECTURE.md` | **Structure & design** patterns |
| `TESTING.md` | **Testing guide** & examples |
| `QUICK_START.md` | **This file** - quick reference |

---

##  Customization Tips

### Change Colors

Edit `src/App.css`:

```css
:root {
  --color-primary-pink: #FFB6C1;
  --color-primary-purple: #DD80DD;
  --color-white: #FFFFFF;
  --color-black: #000000;
}
```

### Adjust Carousel Speed

Edit `src/components/jsx/ProductShowcase.jsx` (line ~21):

```javascript
setInterval(() => {
  setCurrentIndex((prev) => (prev + 1) % images.length);
}, 5000); // Change 5000 to desired milliseconds
```

### Hide Components

Edit `src/App.jsx` - comment out or remove:

```javascript
{/* <ProductShowcase /> */}
```

---

##  Production Deployment

### Build

```bash
npm run build
```

**Output:** `dist/` folder (ready to deploy)

### Deploy Options

- **Netlify:** Drag & drop `dist/` folder
- **Vercel:** Connect GitHub repo
- **GitHub Pages:** Push to `gh-pages` branch
- **Traditional Host:** Upload `dist/` via FTP/SSH

---

##  Troubleshooting

### "Port 5173 already in use"
```bash
# Use different port
npm run dev -- --port 3000
```

### "Module not found" error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "Images not showing"
- Check file paths in `ProductShowcase.jsx`
- Ensure image files exist in `public/` folder
- Check browser console for 404 errors

### "Language not changing"
```javascript
// Clear localStorage and refresh
localStorage.clear()
location.reload()
```

---

##  Pro Tips

-  **Hot Reload:** Changes auto-update without refreshing
-  **Admin Panel:** Password protect with stronger password in production
-  **No Database:** All data in browser localStorage (no backend needed)
-  **Scalable:** Easy to add more languages and components
-  **Mobile:** Works on all devices (responsive design)

---

##  Useful Links

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Testing Library](https://testing-library.com)
- [Glitza Glitza GitHub](#) ← Add your repo link

---

##  FAQ

**Q: How do I add images?**
A: Click ⚙️ → Enter password → "Upload from Computer" or "Add from URL"

**Q: Can I change the admin password?**
A: Yes, edit `src/components/jsx/AdminPanel.jsx` line 31

**Q: Where are images stored?**
A: Browser localStorage (persists across sessions)

**Q: Is it production-ready?**
A: For demo/portfolio. Add proper auth & backend for real use.

**Q: How do I add a new language?**
A: See "Add a New Language" section above.

**Q: Can I remove the admin panel?**
A: Yes, remove `<AdminPanel />` from `src/App.jsx`

---

##  Next Steps

1.  Run `npm run dev`
2.  Try language switching
3.  Test the carousel
4.  Access admin panel
5.  Read full documentation in `README.md`
6.  Run tests: `npm test`
7.  Deploy to production

---



Questions? Check `README.md` for detailed documentation.
