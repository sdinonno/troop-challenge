import { expect, test as base } from '@playwright/test';
import DropdownPage from './pages/dropdown-page';
import DynamicContentPage from './pages/dynamic-content-page';
import FormAuthenticationPage from './pages/form-authentication-page';
import urls from './utils/urls';

type Pages = {
    dropdownPage: DropdownPage;
    dynamicContentPage: DynamicContentPage;
    formAuthenticationPage: FormAuthenticationPage;
};

/**
 * Each fixture builds its page object and opens the page before the test starts,
 * so specs only declare the pages they need.
 */
export const test = base.extend<Pages>({
    dropdownPage: async ({ page }, use) => {
        await page.goto(urls.dropdown);
        await expect(page).toHaveURL(urls.dropdown);
        await use(new DropdownPage(page));
    },
    dynamicContentPage: async ({ page }, use) => {
        await page.goto(urls.dynamicContent);
        await expect(page).toHaveURL(urls.dynamicContent);
        await use(new DynamicContentPage(page));
    },
    formAuthenticationPage: async ({ page }, use) => {
        await page.goto(urls.formAuthentication);
        await expect(page).toHaveURL(urls.formAuthentication);
        await use(new FormAuthenticationPage(page));
    },
});

export { expect };
