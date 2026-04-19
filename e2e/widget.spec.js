import { test, expect } from '@playwright/test'

// Reusable login helper — used by tests that need an authenticated state
async function loginAs(page, username = 'testuser', password = 'testpass') {
  await page.goto('/')
  await page.getByPlaceholder('Enter username').fill(username)
  await page.getByPlaceholder('Enter password').fill(password)
  await page.getByRole('button', { name: /sign in/i }).click()
  await expect(page.getByText('Mini Sentiment Widget')).toBeVisible()
}

test.describe('Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Clear any stored session before each auth test
    await page.evaluate(() => localStorage.removeItem('auth_token'))
    await page.reload()
  })

  test('shows login page when unauthenticated', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /sign in/i })).toBeVisible()
    await expect(page.getByText('Mini Sentiment Widget')).not.toBeVisible()
  })

  test('shows error on invalid credentials', async ({ page }) => {
    await page.getByPlaceholder('Enter username').fill('wrong')
    await page.getByPlaceholder('Enter password').fill('wrong')
    await page.getByRole('button', { name: /sign in/i }).click()
    await expect(page.getByText(/invalid username or password/i)).toBeVisible()
  })

  test('submit button disabled when fields empty', async ({ page }) => {
    await expect(page.getByRole('button', { name: /sign in/i })).toBeDisabled()
  })

  test('redirects to widget after successful login', async ({ page }) => {
    await loginAs(page)
    await expect(page.getByText('Mini Sentiment Widget')).toBeVisible()
    await expect(page.getByRole('heading', { name: /sign in/i })).not.toBeVisible()
  })

  test('token is persisted in localStorage after login', async ({ page }) => {
    await loginAs(page)
    const token = await page.evaluate(() => localStorage.getItem('auth_token'))
    expect(token).toBeTruthy()
  })
})

test.describe('Logout', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page)
  })

  test('logout button returns to login page', async ({ page }) => {
    await page.getByRole('button', { name: /logout/i }).click()
    await expect(page.getByRole('heading', { name: /sign in/i })).toBeVisible()
  })

  test('token is cleared from localStorage after logout', async ({ page }) => {
    await page.getByRole('button', { name: /logout/i }).click()
    const token = await page.evaluate(() => localStorage.getItem('auth_token'))
    expect(token).toBeNull()
  })

  test('cannot access widget after logout', async ({ page }) => {
    await page.getByRole('button', { name: /logout/i }).click()
    await expect(page.getByText('Mini Sentiment Widget')).not.toBeVisible()
  })
})

test.describe('Sentiment Widget (authenticated)', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page)
  })

  test('renders all 5 rating buttons', async ({ page }) => {
    for (const n of [1, 2, 3, 4, 5]) {
      await expect(page.getByText(n.toString())).toBeVisible()
    }
  })

  test('shows validation error when submitting without a rating', async ({ page }) => {
    await page.getByText('Submit').click()
    await expect(page.getByText(/please select a rating/i)).toBeVisible()
  })

  test('can select a rating and submit a comment', async ({ page }) => {
    await page.getByText('4').click()
    await page.getByPlaceholder('Enter your comment').fill('Great service!')
    await page.getByText('Submit').click()
    await expect(page.getByText(/total submissions/i)).toBeVisible()
  })

  test('dark mode toggle adds dark class to html element', async ({ page }) => {
    await page.getByRole('button', { name: /toggle dark mode/i }).click()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('dark mode preference persists on reload', async ({ page }) => {
    await page.getByRole('button', { name: /toggle dark mode/i }).click()
    await page.reload()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('summary updates after a new submission', async ({ page }) => {
    await page.getByText('5').click()
    await page.getByText('Submit').click()
    await expect(page.getByText(/average rating/i)).toBeVisible()
  })
})
