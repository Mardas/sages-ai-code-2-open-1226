import { test as base } from '@playwright/test'
import { emptyCart, logIn, type Role } from './helpers'

export const test = base.extend<{ role: Role }>({
  // Choose with test.use({ role: 'client' })
  role: ['guest', { option: true }],

  // A client starts logged in with an empty cart
  page: async ({ page, role }, provide) => {
    if (role === 'client') {
      await logIn(page)
      await emptyCart(page)
    }
    await provide(page)
  },
})

export { expect } from '@playwright/test'
