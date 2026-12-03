import { createRoot } from 'react-dom/client'
import App from './App'
import '@fontsource/fraunces/latin-400.css'
import '@fontsource/fraunces/latin-600.css'
import '@fontsource/inter-tight/latin-400.css'
import '@fontsource/inter-tight/latin-600.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import './index.css'

// StrictMode dimatikan: efek ganda mengganggu inisialisasi layer scroll.
createRoot(document.getElementById('root')!).render(<App />)
