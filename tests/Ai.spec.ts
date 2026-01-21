
import { test, expect } from '@playwright/test';

test('OrangeHRM login', async ({ page }) => {
	// Navigate to the login page
	await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

	// Enter Username
	await page.getByPlaceholder('Username').fill('Admin');

	// Enter Password
	await page.getByPlaceholder('Password').fill('admin123');

	// Click on Login button
	await page.getByRole('button', { name: 'Login' }).click();

	// Assert successful login by checking for dashboard element
	await expect(page).toHaveURL(/dashboard/);
});
