'use client'

import { useEffect } from 'react'
import { trackGAEvent } from '@/lib/ga'

export function GAClickTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const link = target?.closest('a')
      if (!link) return

      const rawHref = link.getAttribute('href')?.trim() || ''
      const href = rawHref.toLowerCase()
      const pagePath = window.location.pathname

      if (
        href.includes('wa.me') ||
        href.includes('whatsapp.com') ||
        href.startsWith('whatsapp:')
      ) {
        trackGAEvent('whatsapp_click', {
          link_url: rawHref,
          page_path: pagePath,
        })
      } else if (href.startsWith('tel:')) {
        trackGAEvent('phone_click', {
          link_url: rawHref,
          page_path: pagePath,
        })
      } else if (href.startsWith('mailto:')) {
        trackGAEvent('email_click', {
          link_url: rawHref,
          page_path: pagePath,
        })
      }
    }

    document.addEventListener('click', handleClick, { capture: true })
    return () => {
      document.removeEventListener('click', handleClick, { capture: true })
    }
  }, [])

  return null
}