import { type Locator, type Page } from '@playwright/test';

class DynamicContentPage {
    readonly page: Page;
    readonly clickHereLink: Locator;
    readonly images: Locator;
    readonly paragraphs: Locator;

    constructor(page: Page) {
        this.page = page;
        this.clickHereLink = page.getByRole('link', { name: 'click here'});
        this.images = page.locator('#content img');
        this.paragraphs = page.locator('#content.large-centered .large-10');
    }

    async clickLink() {
        await this.clickHereLink.click();
    }

    async getImagesSource() {
        return this.images.evaluateAll(elements => elements.map(element => element.getAttribute('src')));
    }

    async getParagraphs() {
        return this.paragraphs.allTextContents();
    }
}

export default DynamicContentPage;