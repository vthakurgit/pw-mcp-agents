import { test, expect } from "@playwright/test";

test.describe("Login Page - OrangeHRM", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    if (process.env.LOCAL === "true") {
      console.log("Running locally, waiting for 3 seconds...");
      await page.waitForTimeout(3000); // Wait for 3 seconds to allow local environment to stabilize
    }
    // Navigate to OrangeHRM and ensure login form is visible for every test
    await page.goto("https://opensource-demo.orangehrmlive.com");
    await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  });

  test("Login - Happy Path (valid credentials)", async ({ page }) => {
    // (navigation and login-form visibility moved to beforeEach)

    // Enter username `Admin` into username field.
    const username = page.locator('input[name="username"]');
    await expect(username).toBeVisible();
    await username.fill("Admin");

    // Enter password `admin123` into password field.
    const password = page.locator('input[name="password"]');
    await expect(password).toBeVisible();
    await password.fill("admin123");

    // Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify user is navigated to the dashboard and an authenticated UI element is visible.
    await expect(
      page.getByRole("heading", { name: "Dashboard" }),
    ).toBeVisible();

    // Logout for cleanup.
    await page.locator("p.oxd-userdropdown-name").click();
    await page.getByRole("menuitem", { name: "Logout" }).click();

    // Verify returned to login page.
    await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  });

  test("Login - Invalid Password", async ({ page }) => {
    // (navigation and login-form visibility moved to beforeEach)

    // Enter username 'Admin' into username field
    const username = page.locator('input[name="username"]');
    await expect(username).toBeVisible();
    await username.fill("Admin");

    // Enter incorrect password 'wrongpass' into password field
    const password = page.locator('input[name="password"]');
    await expect(password).toBeVisible();
    await password.fill("wrongpass");

    // Click the Login button
    await page.getByRole("button", { name: "Login" }).click();

    // Verify an error message appears and the user remains on the login page
    await expect(page.getByText("Invalid credentials")).toBeVisible();
    await expect(page).toHaveURL(/auth\/login/);
  });

  test("Login - Invalid Username", async ({ page }) => {
    // (navigation and login-form visibility moved to beforeEach)

    // Enter non-existent username and any password
    const username = page.locator('input[name="username"]');
    await expect(username).toBeVisible();
    await username.fill("no_such_user");

    const password = page.locator('input[name="password"]');
    await expect(password).toBeVisible();
    await password.fill("any");

    // Click on login button
    await page.getByRole("button", { name: "Login" }).click();

    // Expect an authentication error and remain on login page
    await expect(page.getByText("Invalid credentials")).toBeVisible();
    await expect(page).toHaveURL(/auth\/login/);
  });
});
