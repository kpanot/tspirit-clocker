import { test, expect, type Page } from '@playwright/test';
import { config } from 'dotenv';

config();
const {LOGIN, PASSWORD} = process.env;
const TEAMS_SPIRIT_URL = 'https://amadeusjapan.my.salesforce.com/';

const gotoClockUrl = async (page: Page) => {
  await page.goto(TEAMS_SPIRIT_URL);

  await page.getByRole('textbox', { name: 'username' }).fill(LOGIN!);
  await page.locator('input[type="password"]').fill(PASSWORD!);

  await page.locator('input[type="submit"]').click();
  await page.waitForURL(/.*page.*/);

  await page.locator('a[title=Home]').click();
  await page.waitForURL(/.*page\/home.*/);
  await page.waitForTimeout(5000);
}


test('clock in', async ({ page }) => {
  await gotoClockUrl(page);
  const frame = page.frameLocator('iframe').first();
  const inButton = frame.locator('input[value="In"][type="button"]');

  expect(await inButton.isDisabled(), 'Not already clocked in').toBe(false);

  await inButton.click();
  await page.waitForTimeout(3000);
  await page.reload();
  
  expect(await inButton.isDisabled(), 'Not already clocked in').toBe(true);
});

test('clock out', async ({ page }) => {
  await gotoClockUrl(page);

  const frame = page.frameLocator('iframe').first();
  const outButton = frame.locator('input[value="Out"][type="button"]');

  expect(await outButton.isDisabled(), 'Not already clocked out').toBe(false);

  await outButton.click();
  await page.waitForTimeout(3000);
  await page.reload();

  expect(await outButton.isDisabled(), 'Not already clocked in').toBe(true);
});