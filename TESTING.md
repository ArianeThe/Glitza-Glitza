#  Testing Guide - Glitza Glitza

Complete guide for running and writing unit tests in the Glitza Glitza project.

---

##  Installation

### Step 1: Install Testing Dependencies

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom
```

### Step 2: Update package.json

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

---

##  Running Tests

### Run All Tests
```bash
npm test
```

### Watch Mode (Auto-rerun on file changes)
```bash
npm test -- --watch
```

### Run Specific Test File
```bash
npm test -- src/context/LanguageContext.test.jsx
```

### Generate Coverage Report
```bash
npm run test:coverage
```

### Open Test UI Dashboard
```bash
npm run test:ui
```

---

##  Test Files Included

| File | Tests Count | Coverage |
|------|-------------|----------|
| `src/context/LanguageContext.test.jsx` | 6 | Context, hooks, translations |
| `src/components/jsx/LanguageSwitcher.test.jsx` | 7 | Language switching, UI |
| `src/forms/AddImageForm.test.jsx` | 7 | Form inputs, submissions |
| `src/forms/EditImageForm.test.jsx` | 8 | Form editing, callbacks |

**Total: 28 test cases**

---

##  Test Breakdown

### 1. LanguageContext Tests (`src/context/LanguageContext.test.jsx`)

**What it tests:**
- Default language is 'en'
- Language can be changed
- Translations are correctly retrieved
- Fallback behavior for missing keys
- Nested translation paths
- Support for all 3 languages (EN, FR, DE)

**Run only these tests:**
```bash
npm test -- LanguageContext.test
```

### 2. LanguageSwitcher Tests (`src/components/jsx/LanguageSwitcher.test.jsx`)

**What it tests:**
- All 3 language buttons render
- Language codes display correctly
- Language flags are shown
- Active button is marked correctly
- Language selection works
- Active class is properly managed
- Component is accessible

**Run only these tests:**
```bash
npm test -- LanguageSwitcher.test
```

### 3. AddImageForm Tests (`src/forms/AddImageForm.test.jsx`)

**What it tests:**
- URL input field renders
- Alt text input field renders
- Submit button renders with custom text
- onChange event is triggered
- onSubmit event is triggered
- URL and alt text update independently

**Run only these tests:**
```bash
npm test -- AddImageForm.test
```

### 4. EditImageForm Tests (`src/forms/EditImageForm.test.jsx`)

**What it tests:**
- URL input displays current value
- Alt text input displays current value
- Save button is present
- Cancel button has correct class
- onChange is called when URL changes
- onChange is called when alt text changes
- onSave callback works
- onCancel callback works

**Run only these tests:**
```bash
npm test -- EditImageForm.test
```

---

##  Writing New Tests

### Basic Test Structure

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import YourComponent from './YourComponent';

describe('YourComponent', () => {
  it('should render correctly', () => {
    render(<YourComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('should handle user interaction', () => {
    const mockFn = vi.fn();
    render(<YourComponent onClick={mockFn} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(mockFn).toHaveBeenCalled();
  });
});
```

### Common Testing Patterns

#### Testing Components with Providers

```javascript
const renderWithProvider = (component) => {
  return render(
    <LanguageProvider>
      {component}
    </LanguageProvider>
  );
};

renderWithProvider(<MyComponent />);
```

#### Testing Hooks

```javascript
import { renderHook, act } from '@testing-library/react';

const { result } = renderHook(() => useLanguage(), { wrapper: LanguageProvider });

act(() => {
  result.current.setLanguage('fr');
});

expect(result.current.language).toBe('fr');
```

#### Testing User Events

```javascript
import { fireEvent } from '@testing-library/react';

fireEvent.click(screen.getByRole('button'));
fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
fireEvent.submit(screen.getByRole('form'));
```

#### Testing Async Behavior

```javascript
import { waitFor } from '@testing-library/react';

it('should load data asynchronously', async () => {
  render(<AsyncComponent />);
  
  await waitFor(() => {
    expect(screen.getByText('Loaded')).toBeInTheDocument();
  });
});
```

---

##  Test Best Practices

###  DO

- **Use semantic queries**: `getByRole`, `getByLabelText`, `getByPlaceholderText`
- **Test user behavior**: Click, type, submit - not implementation details
- **Use descriptive test names**: "should display error message when email is invalid"
- **Keep tests focused**: One assertion per test when possible
- **Use beforeEach/afterEach**: For setup and cleanup
- **Mock external dependencies**: API calls, timers, window objects

###  DON'T

- **Query by CSS classes**: Use `getByRole` or `getByText` instead
- **Test internal state**: Test outputs and user-visible behavior
- **Create overly complex tests**: Keep them simple and readable
- **Skip important tests**: Aim for > 80% coverage
- **Use hardcoded wait times**: Use `waitFor` instead of `setTimeout`

---

##  Coverage Goals

Target coverage by type:

| Type | Goal | Current |
|------|------|---------|
| Statements | > 80% | TBD |
| Branches | > 75% | TBD |
| Functions | > 80% | TBD |
| Lines | > 80% | TBD |

View coverage report:
```bash
npm run test:coverage
```

---

##  Common Issues & Solutions

### Issue: "localStorage is not defined"
**Solution:** It's mocked in `src/test/setup.js`. If you need real localStorage, modify the setup file.

### Issue: "Cannot find module"
**Solution:** Check the import path. Use `@` alias if configured in `vitest.config.js`.

### Issue: "Expected element not found"
**Solution:** Use `screen.debug()` to see rendered output. Check if element is rendered with correct text.

### Issue: "Tests timeout"
**Solution:** Increase timeout in test: `it('test', async () => {...}, 10000)`

---

##  Testing Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

##  Advanced Testing

### Mocking Functions

```javascript
import { vi } from 'vitest';

const mockFn = vi.fn();
const mockFn2 = vi.fn().mockReturnValue('value');
const mockFn3 = vi.fn().mockResolvedValue({ data: 'success' });

expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledWith('arg');
expect(mockFn).toHaveBeenCalledTimes(2);
```

### Spying on Methods

```javascript
const spy = vi.spyOn(object, 'method');
// Use object
expect(spy).toHaveBeenCalled();
spy.mockRestore();
```

### Testing Timers

```javascript
import { vi } from 'vitest';

it('should auto-rotate after 5 seconds', () => {
  vi.useFakeTimers();
  render(<Carousel />);
  
  vi.advanceTimersByTime(5000);
  
  expect(screen.getByLabelText('Go to slide 2')).toHaveClass('active');
  
  vi.useRealTimers();
});
```

---

##  Checklist for Adding Tests

When adding new components, ensure you test:

- [ ] Component renders without props
- [ ] Component renders with various prop values
- [ ] Event handlers are called correctly
- [ ] State changes work as expected
- [ ] Conditional rendering works
- [ ] Error states are handled
- [ ] Loading states are handled
- [ ] Accessibility is maintained

---

##  CI/CD Integration

To run tests in CI/CD pipelines:

```bash
# GitHub Actions example
- name: Run tests
  run: npm test -- --run

- name: Generate coverage
  run: npm run test:coverage
```

---

##  Notes

- Tests use **Vitest** for speed (5-10x faster than Jest)
- Tests use **jsdom** for DOM simulation
- Setup file (`src/test/setup.js`) provides global mocks
- All tests are isolated and can run in any order

---


