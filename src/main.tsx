import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/unbounded/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import './styles/reset.css';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';
import heroAvifUrl from '@/assets/films/logo.jpg?w=960&format=avif&as=url';
import heroWebpUrl from '@/assets/films/logo.jpg?w=960&format=webp&as=url';

// Preload hero LCP image so browsers discover it without waiting for JS to render
const preloadAvif = document.createElement('link');
preloadAvif.rel = 'preload';
preloadAvif.as = 'image';
preloadAvif.href = heroAvifUrl;
preloadAvif.type = 'image/avif';
document.head.insertBefore(preloadAvif, document.head.firstChild);

const preloadWebp = document.createElement('link');
preloadWebp.rel = 'preload';
preloadWebp.as = 'image';
preloadWebp.href = heroWebpUrl;
preloadWebp.type = 'image/webp';
document.head.insertBefore(preloadWebp, document.head.firstChild);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
