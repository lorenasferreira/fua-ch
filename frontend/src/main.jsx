import React from 'react'
import { createRoot } from 'react-dom/client'
import './global.css'
import './i18n'
import { Footer, Header, Homepage } from './Homepage'

createRoot(document.getElementById('root')).render(
  <>
    <Header page="home" />
    <main id="main" tabIndex={-1}><Homepage /></main>
    <Footer page="home" />
  </>,
)
