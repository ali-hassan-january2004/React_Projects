import { expect, test } from '@playwright/test'
import { login } from './helpers'

test('add, search and delete an employee', async ({ page }) => {
  const lastName = `E2E${Date.now()}`

  await login(page)
  await page.getByRole('link', { name: 'Employees' }).click()
  await page.getByRole('link', { name: 'Add employee' }).click()

  await page.getByLabel('First name').fill('Test')
  await page.getByLabel('Last name').fill(lastName)
  await page.getByLabel('Email').fill(`${lastName.toLowerCase()}@company.com`)
  await page.getByLabel('Phone').fill('03001234567')
  await page.getByLabel('Department').selectOption('Engineering')
  await page.getByLabel('Position').fill('Tester')
  await page.getByLabel('Salary (PKR)').fill('80000')
  await page.getByLabel('Join date').fill('2026-11-25')
  await page.getByRole('button', { name: 'Add employee' }).click()

  await expect(page.getByText('Employee added')).toBeVisible()
  await expect(page).toHaveURL(/\/employees$/)

  await page.getByLabel('Search employees').fill(lastName)
  const row = page.getByRole('row', { name: new RegExp(lastName) })
  await expect(row).toBeVisible()

  await page.getByRole('button', { name: `Delete Test ${lastName}` }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Delete' }).click()

  await expect(page.getByText('Employee deleted')).toBeVisible()
  await expect(row).toHaveCount(0)
})