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

  it('should support all 3 languages', () => {
    const wrapper = ({ children }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => useLanguage(), { wrapper });

    const languages = ['en', 'fr', 'de'];
    
    languages.forEach(lang => {
      act(() => {
        result.current.setLanguage(lang);
      });
      expect(result.current.language).toBe(lang);
    });
  });
});
