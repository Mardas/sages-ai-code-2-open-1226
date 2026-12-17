import type { Page } from '@playwright/test'
import { addToCart, PRODUCT, type Role } from '../helpers'

export class ProductListPage {
  readonly page: Page
  readonly role: Role

  constructor(page: Page, role: Role) {
    this.page = page
    this.role = role
  }

  async open() {
    await this.page.goto('/products')
  }

  addButton(productName: string) {
    return this.page.getByRole('article', { name: productName }).getByRole('button', { name: 'Dodaj do koszyka' })
  }

  async add(productName = PRODUCT.name) {
    await addToCart(this.page, this.role, this.addButton(productName))
  }
}
