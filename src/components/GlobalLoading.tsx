'use client'

import { useEffect, useState } from 'react'
import LoadingSpinner from './LoadingSpinner'
import { chromeCopy, useSiteLocale } from '@/lib/siteLocale'

type NetworkEffectiveType = 'slow-2g' | '2g' | '3g' | '4g'
type NetworkInformationLike = { effectiveType?: NetworkEffectiveType }
type NavigatorWithConnection = Navigator & { connection?: NetworkInformationLike }

export default function GlobalLoading() {
  const { locale } = useSiteLocale()
  const loadingCopy = chromeCopy[locale].loading
  const [isLoading, setIsLoading] = useState(true)
  const [showDelayedMessage, setShowDelayedMessage] = useState(false)

  useEffect(() => {
    let hideTimer = 0
    let pollTimer = 0

    const hide = () => {
      window.clearTimeout(hideTimer)
      window.clearTimeout(pollTimer)
      hideTimer = window.setTimeout(() => setIsLoading(false), 280)
    }

    if (document.readyState === 'complete') {
      hide()
    } else {
      window.addEventListener('load', hide)
      // Poll in case `load` already fired between check and listener attach
      pollTimer = window.setTimeout(function check() {
        if (document.readyState === 'complete') hide()
        else pollTimer = window.setTimeout(check, 50)
      }, 0)
    }

    // Hard failsafe — never leave the overlay stuck after HMR / missed load
    const failsafe = window.setTimeout(() => setIsLoading(false), 2500)
    const slowMessageTimer = window.setTimeout(() => setShowDelayedMessage(true), 3000)

    return () => {
      window.removeEventListener('load', hide)
      window.clearTimeout(hideTimer)
      window.clearTimeout(pollTimer)
      window.clearTimeout(failsafe)
      window.clearTimeout(slowMessageTimer)
    }
  }, [])

  useEffect(() => {
    if ('connection' in navigator) {
      const connection = (navigator as NavigatorWithConnection).connection
      if (connection) {
        const effectiveType = connection.effectiveType
        if (effectiveType === 'slow-2g' || effectiveType === '2g') {
          const t = window.setTimeout(() => setShowDelayedMessage(true), 2000)
          return () => window.clearTimeout(t)
        }
      }
    }
  }, [])

  if (!isLoading) return null

  return (
    <LoadingSpinner
      message={showDelayedMessage ? loadingCopy.delayed : loadingCopy.message}
    />
  )
}
