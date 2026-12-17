// Seed data and steps shared by several page objects
import type { Locator, Page } from '@playwright/test'

export type Role = 'guest' | 'client'

// Product created by prisma/seed.ts
export const PRODUCT = { path: '/products/tshirt-basictee', name: 'T-shirt bawełniany BasicTee' }

// Account created by prisma/seed.ts
export const CLIENT = { email: 'test@shopeasy.pl', password: 'Test1234!' }

export async function addToCart(page: Page, role: Role, button: Locator) {
  // For a client the add is a server action: wait for it before looking at the cart
  const saved =
    role === 'client'
      ? page.waitForResponse((res) => res.request().method() === 'POST' && 'next-action' in res.request().headers())
      : null
  await button.click()
  await saved
}
