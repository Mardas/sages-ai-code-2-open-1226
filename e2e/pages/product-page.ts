import { expect, type Locator, type Page } from '@playwright/test'
import { addToCart, PRODUCT, type Role } from '../helpers'

export class ProductPage {
  readonly page: Page
  readonly role: Role
  readonly quantity: Locator
  readonly quantityOptions: Locator
  readonly addButton: Locator

  constructor(page: Page, role: Role) {
    this.page = page
    this.role = role
    this.quantity = page.getByLabel('Ilość:')
    this.quantityOptions = this.quantity.getByRole('option')
    this.addButton = page.getByRole('button', { name: 'Dodaj do koszyka' })
  }

  async open(path = PRODUCT.path) {
    await this.page.goto(path)
  }

  async add(quantity: number) {
    // Disabled until the app is ready; a quantity selected earlier could be lost
    await expect(this.addButton).toBeEnabled()
    await this.quantity.selectOption(String(quantity))
    await addToCart(this.page, this.role, this.addButton)
  }
}
