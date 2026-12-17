import { test as base } from '@playwright/test'
import { CLIENT, type Role } from './helpers'
import { CartPage } from './pages/cart-page'
import { LoginPage } from './pages/login-page'
import { ProductListPage } from './pages/product-list-page'
import { ProductPage } from './pages/product-page'

type Fixtures = {
  role: Role
  loginPage: LoginPage
  cartPage: CartPage
  productPage: ProductPage
  productListPage: ProductListPage
}

export const test = base.extend<Fixtures>({
  // Choose with test.use({ role: 'client' })
  role: ['guest', { option: true }],

  // A client starts logged in with an empty cart
  page: async ({ page, role }, provide) => {
    if (role === 'client') {
      // Built here: the page object fixtures depend on this one
      await new LoginPage(page).logIn(CLIENT)
      await new CartPage(page).empty()
    }
    await provide(page)
  },

  loginPage: async ({ page }, provide) => {
    await provide(new LoginPage(page))
  },
  cartPage: async ({ page }, provide) => {
    await provide(new CartPage(page))
  },
  productPage: async ({ page, role }, provide) => {
    await provide(new ProductPage(page, role))
  },
  productListPage: async ({ page, role }, provide) => {
    await provide(new ProductListPage(page, role))
  },
})

export { expect } from '@playwright/test'
