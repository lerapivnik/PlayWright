import { expect, Locator, Page } from "@playwright/test";

export class QuestConfigurationPage{
    private page: Page;
    readonly HEADER_TEXT: Locator;
    readonly QUEST_NAME_INPUT: Locator;
    readonly QUEST_DESCRIPTION_INPUT: Locator;
    readonly INITIATE_ADVENTURE_BUTTON: Locator;
    readonly EMBARK_ON_TESTING_BUTTON: Locator;

    constructor(page: Page){
        this.page = page;
        this.HEADER_TEXT = this.page.getByRole('heading', { name: 'QA Adventure Configuration' });
        this.QUEST_NAME_INPUT = this.page.getByRole('textbox', { name: 'Test Quest Name:' });
        this.QUEST_DESCRIPTION_INPUT = this.page.getByRole('textbox', { name: 'Test Quest Description:' });
        this.INITIATE_ADVENTURE_BUTTON = this.page.getByRole('button', { name: 'Initiate QA Adventure' });
        this.EMBARK_ON_TESTING_BUTTON = this.page.getByRole('button', { name: 'Embark on Testing' });

    }

    async fillQuestName(name: string) {
        await this.QUEST_NAME_INPUT.fill(name);
    }

    async fillQuestDescription(description: string) {
        await this.QUEST_DESCRIPTION_INPUT.fill(description);
    }

    async verifyConfigurationHeaderTextIsVisible() {
        await expect(this.HEADER_TEXT).toBeVisible();
        return await this.HEADER_TEXT.textContent();
    }

    async verifyColorOfInitiateAdventureButton() {
        await expect(this.INITIATE_ADVENTURE_BUTTON).toHaveCSS('background-color', 'rgb(139, 26, 26)');
    }

    async clickInitiateAdventureButton() {
        await this.INITIATE_ADVENTURE_BUTTON.click();
    }

    async verifyEmbarkOnTestingButtonIsVisible() {
        await expect(this.EMBARK_ON_TESTING_BUTTON).toBeVisible();
    }

    async clickEmbarkOnTestingButton() {
        await this.EMBARK_ON_TESTING_BUTTON.click();
    }

}