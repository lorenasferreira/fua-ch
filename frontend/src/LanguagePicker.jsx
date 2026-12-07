import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { languages } from './i18n'
import styles from './Homepage.module.css'

export function LanguagePicker() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const picker = useRef(null)
  const button = useRef(null)
  const current = languages.find(({ code }) => code === i18n.resolvedLanguage) || languages[0]

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!picker.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  return (
    <div ref={picker} className={styles.languageControl}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.preventDefault()
        setOpen(false)
        button.current.focus()
      }}>
      <span aria-hidden="true" className={styles.languageIcon} />
      <button ref={button} type="button" className={styles.language} aria-expanded={open}
        aria-label={`${t('nav.language')}: ${current.name}`} aria-controls="language-options"
        onClick={() => setOpen((value) => !value)}>
        <span lang={current.code}>{current.name}</span>
      </button>
      <ul id="language-options" className={styles.languageOptions} hidden={!open}>
        {languages.map(({ code, name }) => (
          <li key={code}>
            <button type="button" lang={code} aria-current={code === current.code ? 'true' : undefined}
              onClick={() => {
                i18n.changeLanguage(code)
                setOpen(false)
                button.current.focus()
              }}>
              {name}{code === current.code && <span aria-hidden="true">✓</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
