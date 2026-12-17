// Acceptance criteria from docs/spec/obszary/koszyk/testy.md (KOS-10: at most 10 pieces)
import { expect, test } from '@playwright/test'
import {
  PRODUCT_PATH,
  addTenFromProductPage,
  addToCart,
  cartHeading,
  emptyCart,
  listAddButton,
  logIn,
  openPage,
} from './helpers'

test('AC-KOS10-2: quantity list offers 1 to 10', async ({ page }) => {
  await openPage(page, PRODUCT_PATH)

  await expect(page.getByLabel('Ilość:').getByRole('option')).toHaveText(
    Array.from({ length: 10 }, (_, i) => String(i + 1)),
  )
})

for (const role of ['guest', 'client'] as const) {
  test.describe(`KOS-10 as ${role}`, () => {
    test.beforeEach(async ({ page }) => {
      if (role === 'client') {
        await logIn(page)
        await emptyCart(page)
      }
    })

    test('AC-KOS10-1: "+" is disabled at 10 pieces', async ({ page }) => {
      await addTenFromProductPage(page, role)

      await expect(page.getByRole('button', { name: 'Zwiększ ilość' })).toBeDisabled()
    })

    test(
      'AC-KOS10-3: adding from the list keeps 10 pieces',
      { annotation: { type: 'issue', description: 'BUG-10 in docs/spec/bledy.md' } },
      async ({ page }) => {
        await addTenFromProductPage(page, role)
        await openPage(page, '/products')
        await addToCart(page, role, listAddButton(page))
        await openPage(page, '/cart')
        await expect(cartHeading(page)).toHaveText(/^Koszyk \(\d+ szt\.\)$/)

        // Known bug: called this late so that a broken setup still fails the test.
        // Remove once BUG-10 is fixed (Playwright reports "expected to fail, but passed").
        test.fail(true, 'BUG-10: the list button goes over 10 pieces')
        await expect(cartHeading(page)).toHaveText('Koszyk (10 szt.)')
      },
    )
  })
}
