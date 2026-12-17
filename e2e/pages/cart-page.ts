import { expect, type Locator, type Page } from '@playwright/test'

export class CartPage {
  readonly page: Page
  readonly heading: Locator
  readonly increaseButton: Locator
  readonly removeButtons: Locator

  constructor(page: Page) {
    this.page = page
    this.heading = page.getByRole('heading', { level: 1 })
    this.increaseButton = page.getByRole('button', { name: 'Zwiększ ilość' })
    this.removeButtons = page.getByRole('button', { name: 'Usuń produkt' })
  }

  async open() {
    await this.page.goto('/cart')
    // No heading until the session is known and the cart is loaded
    await expect(this.heading).toBeVisible()
  }

  async empty() {
    await this.open()
    for (let left = await this.removeButtons.count(); left > 0; left--) {
      await this.removeButtons.first().click()
      await expect(this.removeButtons).toHaveCount(left - 1)
    }
    await expect(this.heading).toHaveText('Twój koszyk jest pusty')
  }
}
