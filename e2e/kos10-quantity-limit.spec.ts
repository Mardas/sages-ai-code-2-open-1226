// Acceptance criteria from docs/spec/obszary/koszyk/testy.md (KOS-10: at most 10 pieces)
import { expect, test } from './fixtures'
import type { CartPage } from './pages/cart-page'
import type { ProductPage } from './pages/product-page'

// Setup shared by the tests below; fails the test when the cart does not get 10 pieces
async function addTenPieces(productPage: ProductPage, cartPage: CartPage) {
  await productPage.open()
  await productPage.add(10)
  await cartPage.open()
  await expect(cartPage.heading).toHaveText('Koszyk (10 szt.)')
}

test('AC-KOS10-2: quantity list offers 1 to 10', async ({ productPage }) => {
  await productPage.open()

  await expect(productPage.quantityOptions).toHaveText(Array.from({ length: 10 }, (_, i) => String(i + 1)))
})

for (const role of ['guest', 'client'] as const) {
  test.describe(`KOS-10 as ${role}`, () => {
    test.use({ role })

    test('AC-KOS10-1: "+" is disabled at 10 pieces', async ({ productPage, cartPage }) => {
      await addTenPieces(productPage, cartPage)

      await expect(cartPage.increaseButton).toBeDisabled()
    })

    test(
      'AC-KOS10-3: adding from the list keeps 10 pieces',
      { annotation: { type: 'issue', description: 'BUG-10 in docs/spec/bledy.md' } },
      async ({ productPage, productListPage, cartPage }) => {
        await addTenPieces(productPage, cartPage)
        await productListPage.open()
        await productListPage.add()
        await cartPage.open()
        await expect(cartPage.heading).toHaveText(/^Koszyk \(\d+ szt\.\)$/)

        // Known bug: called this late so that a broken setup still fails the test.
        // Remove once BUG-10 is fixed (Playwright reports "expected to fail, but passed").
        test.fail(true, 'BUG-10: the list button goes over 10 pieces')
        await expect(cartPage.heading).toHaveText('Koszyk (10 szt.)')
      },
    )
  })
}
