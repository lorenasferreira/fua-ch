import React from 'react'
import { createRoot } from 'react-dom/client'
import './global.css'
import './i18n'
import { Homepage } from './Homepage'

createRoot(document.getElementById('root')).render(<Homepage />)
