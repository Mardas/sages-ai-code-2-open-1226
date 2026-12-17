import { expect, type Locator, type Page } from '@playwright/test'

export type Role = 'guest' | 'client'

export const PRODUCT_PATH = '/products/tshirt-basictee'

// Account created by prisma/seed.ts
const CLIENT = { email: 'test@shopeasy.pl', password: 'Test1234!' }

export const cartHeading = (page: Page) => page.getByRole('heading', { level: 1 })

// Add button on the T-shirt card of the product list
export const listAddButton = (page: Page) =>
  page.locator(`a[href="${PRODUCT_PATH}"]`).first().locator('..').getByRole('button', { name: 'Dodaj do koszyka' })

// useCart learns about the session only after hydration; a click made earlier adds as a guest
export async function openPage(page: Page, path: string) {
  await page.goto(path)
  await page.waitForLoadState('networkidle')
}

export async function logIn(page: Page) {
  await openPage(page, '/login')
  await page.getByLabel('E-mail').fill(CLIENT.email)
  await page.getByLabel('Hasło').fill(CLIENT.password)
  await page.getByRole('button', { name: 'Zaloguj się' }).click()
  await page.waitForURL('/')
}

export async function emptyCart(page: Page) {
  await openPage(page, '/cart')
  const removeButtons = page.getByRole('button', { name: 'Usuń produkt' })
  for (let left = await removeButtons.count(); left > 0; left--) {
    await removeButtons.first().click()
    await expect(removeButtons).toHaveCount(left - 1)
  }
  await expect(cartHeading(page)).toHaveText('Twój koszyk jest pusty')
}

export async function addToCart(page: Page, role: Role, button: Locator) {
  // For a client the add is a server action: wait for it before looking at the cart
  const saved =
    role === 'client'
      ? page.waitForResponse((res) => res.request().method() === 'POST' && 'next-action' in res.request().headers())
      : null
  await button.click()
  await saved
}

export async function addTenFromProductPage(page: Page, role: Role) {
  await openPage(page, PRODUCT_PATH)
  await page.getByLabel('Ilość:').selectOption('10')
  await addToCart(page, role, page.getByRole('button', { name: 'Dodaj do koszyka' }))
  await openPage(page, '/cart')
  await expect(cartHeading(page)).toHaveText('Koszyk (10 szt.)')
}
