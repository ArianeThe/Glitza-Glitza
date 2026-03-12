# Test Index

This file lists all available unit tests and their coverage.

## Test Files

### Context Tests
- **File:** `src/context/LanguageContext.test.jsx`
- **Tests:** 6
- **Coverage:** Language state, translations, hooks

### Component Tests
- **File:** `src/components/jsx/LanguageSwitcher.test.jsx`
- **Tests:** 7
- **Coverage:** Language switching, UI rendering, accessibility

### Form Tests
- **File:** `src/forms/AddImageForm.test.jsx`
- **Tests:** 7
- **Coverage:** Form inputs, submissions, callbacks

- **File:** `src/forms/EditImageForm.test.jsx`
- **Tests:** 8
- **Coverage:** Form editing, state updates, user interactions

## Test Statistics

| Category | Count |
|----------|-------|
| Test Files | 4 |
| Total Tests | 28 |
| Lines of Test Code | 450+ |

## Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm test -- --watch

# Coverage report
npm run test:coverage

# Run specific test file
npm test -- LanguageContext
```

## Test Framework
- **Runner:** Vitest
- **Library:** React Testing Library
- **Environment:** jsdom

---

For detailed testing documentation, see `TESTING.md`
