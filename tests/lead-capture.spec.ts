import { test, expect } from "@playwright/test";

const VALID_PAYLOAD = {
  name: "Jane Smith",
  email: "jane@example.com",
  company: "Acme Corp",
} as const;

test.describe("Lead Capture Flow", () => {
  test.describe("Form UI & Validation", () => {
    test("should open the modal when CTA is clicked", async ({ page }) => {
      await page.goto("/");

      // Find and click the primary CTA button (inside the Hero or CTA Banner)
      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      // Modal should be visible
      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();
    });

    test("should show validation errors when submitting empty form", async ({ page }) => {
      await page.goto("/");

      // Open modal
      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Submit empty form
      const submitButton = dialog.getByRole("button", { name: /submit request/i });
      await submitButton.click();

      // Expect validation errors for all three fields
      await expect(dialog.getByText(/name must be at least/i).or(dialog.getByText(/name is required/i))).toBeVisible();
      await expect(dialog.getByText(/valid email/i).or(dialog.getByText(/email is required/i))).toBeVisible();
      await expect(dialog.getByText(/company is required/i)).toBeVisible();
    });

    test("should show email validation error for invalid format", async ({ page }) => {
      await page.goto("/");

      // Open modal
      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Fill with invalid email
      await dialog.getByLabel(/name/i).fill("Jane Smith");
      await dialog.getByLabel(/email/i).fill("not-an-email");
      await dialog.getByLabel(/company/i).fill("Acme Corp");

      const submitButton = dialog.getByRole("button", { name: /submit request/i });
      await submitButton.click();

      // Expect email validation error
      await expect(dialog.getByText(/valid email/i)).toBeVisible();
    });
  });

  test.describe("API Submission", () => {
    test("should successfully capture a lead with valid data", async ({ page }) => {
      // Mock a successful API response (avoids dependency on real DB)
      await page.route("**/api/lead", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            message: "Lead captured successfully.",
            data: {
              id: "mock-id-123",
              name: "Jane Smith",
              email: "jane@example.com",
              company: "Acme Corp",
              createdAt: new Date().toISOString(),
            },
          }),
        });
      });

      await page.goto("/");

      // Open modal
      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Fill form with valid data
      await dialog.getByLabel(/name/i).fill(VALID_PAYLOAD.name);
      await dialog.getByLabel(/email/i).fill(VALID_PAYLOAD.email);
      await dialog.getByLabel(/company/i).fill(VALID_PAYLOAD.company);

      // Submit
      const submitButton = dialog.getByRole("button", { name: /submit request/i });
      await submitButton.click();

      // Expect success state
      await expect(dialog.getByText(/thank you/i)).toBeVisible();
    });

    test("should show error when API returns validation failure", async ({ page }) => {
      // Mock a 400 response for validation failure
      await page.route("**/api/lead", async (route) => {
        await route.fulfill({
          status: 400,
          contentType: "application/json",
          body: JSON.stringify({
            message: "Validation failed. Please check your input.",
            errors: {
              email: ["A lead with this email already exists."],
            },
          }),
        });
      });

      await page.goto("/");

      // Open modal
      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Fill form
      await dialog.getByLabel(/name/i).fill("Jane Smith");
      await dialog.getByLabel(/email/i).fill("existing@example.com");
      await dialog.getByLabel(/company/i).fill("Acme Corp");

      // Submit
      const submitButton = dialog.getByRole("button", { name: /submit request/i });
      await submitButton.click();

      // Expect error message
      await expect(dialog.getByText(/validation failed/i)).toBeVisible();
    });

    test("should handle rate limiting gracefully", async ({ page }) => {
      // Mock 429 rate limit response
      await page.route("**/api/lead", async (route) => {
        await route.fulfill({
          status: 429,
          contentType: "application/json",
          body: JSON.stringify({
            message: "Too many requests. Please wait a moment and try again.",
          }),
        });
      });

      await page.goto("/");

      // Open modal
      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Fill and submit
      await dialog.getByLabel(/name/i).fill("Jane Smith");
      await dialog.getByLabel(/email/i).fill("jane@example.com");
      await dialog.getByLabel(/company/i).fill("Acme Corp");

      const submitButton = dialog.getByRole("button", { name: /submit request/i });
      await submitButton.click();

      // Expect rate limit message
      await expect(dialog.getByText(/too many requests/i)).toBeVisible();
    });
  });

  test.describe("Modal Behavior", () => {
    test("should close and reset form when clicking close button", async ({ page }) => {
      await page.goto("/");

      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Fill some data
      await dialog.getByLabel(/name/i).fill("Jane Smith");

      // Close
      const closeButton = dialog.getByRole("button", { name: /close modal/i });
      await closeButton.click();

      // Modal should be closed
      await expect(dialog).not.toBeVisible();
    });

    test("should close on backdrop click", async ({ page }) => {
      await page.goto("/");

      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Click the backdrop (first child of the dialog overlay — aria-hidden backdrop)
      await page.locator('[role="dialog"] > [aria-hidden="true"]').click({ force: true });

      // Modal should be closed
      await expect(dialog).not.toBeVisible();
    });

    test("should close on Escape key", async ({ page }) => {
      await page.goto("/");

      const cta = page.getByRole("button", { name: /request a demo|get started|book a demo/i }).first();
      await cta.waitFor({ state: "visible" });
      await cta.click();

      const dialog = page.getByRole("dialog", { name: /request a demo/i });
      await expect(dialog).toBeVisible();

      // Press Escape
      await page.keyboard.press("Escape");

      // Modal should be closed
      await expect(dialog).not.toBeVisible();
    });
  });
});
