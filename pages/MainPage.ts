import { expect, Locator, Page } from "@playwright/test";

export class MainPage{
    private page: Page;
    readonly NAME_INPUT_BOX: Locator ;
    readonly EMAIL_INPUT_BOX: Locator ;
    readonly JOIN_GUILD_BUTTON: Locator;
    readonly MISSING_FIELDS_ALERT: Locator;
    readonly OK_BUTTON: Locator;
    readonly START_QUEST_BUTTON: Locator;
    readonly IMPROVE_YOUR_SKILLS_BUTTON: Locator;
    

    constructor(page: Page){
        this.page = page;
        this.NAME_INPUT_BOX = this.page.getByTestId('name-input');
        this.EMAIL_INPUT_BOX = this.page.getByTestId('email-input');
        this.JOIN_GUILD_BUTTON = this.page.getByTestId('join-guild-button');
        this.MISSING_FIELDS_ALERT = this.page.getByText('By the decree of the Guildmaster, thou must complete all required fields!');
        this.OK_BUTTON = this.page.getByRole('button', { name: 'Aye, I Shall Comply!' });
        this.START_QUEST_BUTTON = this.page.getByTestId('start-quest-button');
        this.IMPROVE_YOUR_SKILLS_BUTTON = this.page.getByTestId('improve-your-skills-button');
    }
   
    async open () {
        await this.page.goto('/')
    }

    async fillName(name: string) {
        await this.NAME_INPUT_BOX.fill(name);
    }

    async fillEmail(email: string) {
        await this.EMAIL_INPUT_BOX.fill(email);
    }

    async clickJoinGuildButton() {
        await this.JOIN_GUILD_BUTTON.click();
    }

    async verifyAlertIsVisible() {
        await expect(this.MISSING_FIELDS_ALERT).toBeVisible();
    }
    
    async verifyAlertIsNotVisible() {
        await expect(this.MISSING_FIELDS_ALERT).not.toBeVisible();
    }

    async clickOkButton() {
        await this.OK_BUTTON.click();
    }

    async startQuest() {
        await this.START_QUEST_BUTTON.click();
    }

    async clickImproveYourSkillsButton() {
        await this.IMPROVE_YOUR_SKILLS_BUTTON.click();
    }
        
}
