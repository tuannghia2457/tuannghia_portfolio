import { test, expect } from '@playwright/test'
test('Learning plan page maps five goals to evidence and stays out of the main navigation', async ({ page }) => {
  await page.goto('/learning-plan')
  await expect(page.getByRole('heading', { level: 1, name: 'Learning plan 2026.' })).toBeVisible()
  await expect(page.locator('.lp-goal')).toHaveCount(5)
  await expect(page.locator('#next li')).toHaveCount(5)
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link')).toHaveCount(5)
  await page.getByRole('link', { name: /MoMo Tech Contest/ }).click()
  await expect(page).toHaveURL(/\/projects\/innate$/)
  await page.goto('/learning-plan')
  await page.setViewportSize({ width: 320, height: 800 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
})
