import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import App from './App.tsx'
import './index.css'

const root = createRoot(document.getElementById('root')!)

if (window.location.pathname.replace(/\/$/, '') === '/dev/design-system/page-templates/previa') {
  void import('./pages/dev/pageTemplates/PageTemplatePreview').then(({ default: PageTemplatePreview }) => {
    root.render(<StrictMode><PageTemplatePreview /></StrictMode>)
  })
} else if (import.meta.env.DEV && window !== window.top && window.location.pathname === '/dev/showcase-preview') {
  void import('./dev/showcasePreview').then(({ mountShowcasePreview }) => mountShowcasePreview(root))
} else {
  root.render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}