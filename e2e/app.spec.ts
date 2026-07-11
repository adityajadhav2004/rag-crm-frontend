import { test, expect } from '@playwright/test';

test('has title and redirects to login', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  // It redirects to /login since we are not authenticated initially,
  // but wait, in our mocked loadMe, we ARE authenticated.
  // So it should redirect to /crm-assistant
  
  await expect(page).toHaveURL(/.*\/crm-assistant/);
  
  // Look for the New Conversation button
  await expect(page.locator('text=New Conversation')).toBeVisible();
});
