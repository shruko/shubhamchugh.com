import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sync = () => setDark(document.documentElement.dataset.theme === 'dark');
    sync(); window.addEventListener('seo-theme-change', sync);
    return () => window.removeEventListener('seo-theme-change', sync);
  }, []);
  function toggle() {
    const value = !dark; setDark(value);
    document.documentElement.dataset.theme = value ? 'dark' : 'light';
    window.dispatchEvent(new Event('seo-theme-change'));
    try { localStorage.setItem('seo-studio-theme', value ? 'dark' : 'light'); } catch { /* theme still works without storage */ }
  }
  return <Button variant="ghost" size="icon" onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`} title={`Switch to ${dark ? 'light' : 'dark'} theme`}>{dark ? <Sun size={19} /> : <Moon size={19} />}</Button>;
}
