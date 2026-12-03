import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// StrictMode dimatikan: efek ganda mengganggu inisialisasi layer scroll.
createRoot(document.getElementById('root')!).render(<App />)
