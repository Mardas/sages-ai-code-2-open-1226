'use client'
import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// False in the server HTML, true once React has taken over the page
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
