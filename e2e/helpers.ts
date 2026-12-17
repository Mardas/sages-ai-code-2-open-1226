import { expect, type Locator, type Page } from '@playwright/test'

export type Role = 'guest' | 'client'

// Product created by prisma/seed.ts
export const PRODUCT_PATH = '/products/tshirt-basictee'
const PRODUCT_NAME = 'T-shirt bawełniany BasicTee'

// Account created by prisma/seed.ts
const CLIENT = { email: 'test@shopeasy.pl', password: 'Test1234!' }

export const cartHeading = (page: Page) => page.getByRole('heading', { level: 1 })

// Add button on the T-shirt card of the product list
export const listAddButton = (page: Page) =>
  page.getByRole('article', { name: PRODUCT_NAME }).getByRole('button', { name: 'Dodaj do koszyka' })

// The cart page has no heading until the session is known and the cart is loaded
export async function openCart(page: Page) {
  await page.goto('/cart')
  await expect(cartHeading(page)).toBeVisible()
}

export async function logIn(page: Page) {
  await page.goto('/login')
  const submit = page.getByRole('button', { name: 'Zaloguj się' })
  // Disabled until hydration: typing and submitting earlier would bypass React
  await expect(submit).toBeEnabled()
  await page.getByLabel('E-mail').fill(CLIENT.email)
  await page.getByLabel('Hasło').fill(CLIENT.password)
  await submit.click()
  await page.waitForURL('/')
}

export async function emptyCart(page: Page) {
  await openCart(page)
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
  await page.goto(PRODUCT_PATH)
  const addButton = page.getByRole('button', { name: 'Dodaj do koszyka' })
  // Disabled until the app is ready; a quantity selected earlier could be lost
  await expect(addButton).toBeEnabled()
  await page.getByLabel('Ilość:').selectOption('10')
  await addToCart(page, role, addButton)
  await openCart(page)
  await expect(cartHeading(page)).toHaveText('Koszyk (10 szt.)')
}
