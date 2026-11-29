import AccessibilityPanel from './components/accessibility/AccessibilityPanel'
import AuthProvider from './contexts/AuthProvider'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <AuthProvider>
      <AccessibilityPanel />
      <AppRoutes />
    </AuthProvider>
  )
}
