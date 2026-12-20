import type { ContactSubmission, Language, PortfolioData, Theme } from '../types';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultData';
import { normalizePortfolioData } from './portfolioLogic';

const DATA_KEY = 'makrageh_portfolio_data_v1';
const LANG_KEY = 'makrageh_lang_v1';
const THEME_KEY = 'makrageh_theme_v1';
const INQUIRIES_KEY = 'makrageh_inquiries_v1';

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(DATA_KEY);
    if (!raw) return structuredClone(DEFAULT_PORTFOLIO_DATA);
    const parsed = JSON.parse(raw);
    return normalizePortfolioData(parsed);
  } catch {
    return structuredClone(DEFAULT_PORTFOLIO_DATA);
  }
}

export function savePortfolioData(data: PortfolioData): boolean {
  try {
    const payload: PortfolioData = {
      ...data,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(DATA_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function resetPortfolioData(): PortfolioData {
  try {
    window.localStorage.removeItem(DATA_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return structuredClone(DEFAULT_PORTFOLIO_DATA);
}

export function loadLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore
  }
  return 'ar';
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore
  }
}

export function loadTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore
  }
  return 'light';
}

export function saveTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function loadContactSubmissions(): ContactSubmission[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactSubmission[]) : [];
  } catch {
    return [];
  }
}

export function saveContactSubmission(submission: ContactSubmission): ContactSubmission[] {
  const current = loadContactSubmissions();
  const next = [submission, ...current].slice(0, 50);
  try {
    window.localStorage.setItem(INQUIRIES_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}
