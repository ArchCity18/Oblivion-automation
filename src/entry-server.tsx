import { renderToString } from 'react-dom/server'
import App from './App'

// Build-time prerender: the homepage HTML ships with real content so the
// hero paints before JS runs and crawlers/no-JS visitors see the page.
// The client hydrates this markup (see main.tsx).
export function render(): string {
  return renderToString(<App />)
}
