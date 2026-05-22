import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('redirects to login when unauthenticated', async ({ page }) => {
    await page.goto('/dashboard/projects');
    await expect(page).toHaveURL(/.*\/login/);
  });

  test('shows validation errors on failed login', async ({ page }) => {
    // Intercept the API call to mock a failure
    await page.route('**/api/v1/auth/csrf', route => 
      route.fulfill({ json: { data: { token: 'mock-token' } } })
    );
    await page.route('**/api/v1/auth/login', route => 
      route.fulfill({ 
        status: 401,
        json: { error: { message: 'Invalid credentials' } } 
      })
    );

    await page.goto('/login');
    await page.fill('input[type="email"]', 'wrong@test.com');
    await page.fill('input[type="password"]', 'wrongpass');
    await page.click('button[type="submit"]');

    await expect(page.locator('text=Invalid credentials')).toBeVisible();
  });

  test('successfully logs in and redirects to dashboard', async ({ page }) => {
    // Intercept API calls for successful login
    await page.route('**/api/v1/auth/csrf', route => 
      route.fulfill({ json: { data: { token: 'mock-token' } } })
    );
    await page.route('**/api/v1/auth/login', route => 
      route.fulfill({ 
        json: { 
          data: { 
            user: { uuid: '1', email: 'test@test.com' },
            organization: { uuid: 'org-1', name: 'Test Org' },
            permissions: ['admin'],
            device_uuid: 'dev-123'
          } 
        } 
      })
    );
    await page.route('**/api/v1/projects', route => 
      route.fulfill({ json: { data: [] } })
    );
    await page.route('**/api/v1/sync/changes*', route => 
      route.fulfill({ json: { data: { changes: false, new_cursor: 1 } } })
    );

    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@test.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');

    // Should redirect to dashboard projects
    await expect(page).toHaveURL(/.*\/dashboard\/projects/);
    
    // Sidebar should display org name
    await expect(page.locator('text=Test Org')).toBeVisible();
  });
});
