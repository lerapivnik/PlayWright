import { expect, Locator, Page } from "@playwright/test";

export class QAQuestPage {
    readonly QUEST_NAME: Locator;
    readonly QUEST_DESCRIPTION: Locator;
    readonly PROGRESS_BAR: Locator;
    readonly QA_WARRIORS_LIST: Locator;
    readonly QA_WARRIORS: Locator;
    readonly GOLD_COIN_COUNT: Locator;
    readonly ARTIFACT_COUNT: Locator;
    readonly DAYS_OFF_COUNT: Locator;
    readonly FIX_BUG_BUTTON: Locator;
    readonly FIND_BUG_BUTTON: Locator;
    readonly CLAIM_BONUS_BUTTON: Locator;
    readonly OBTAIN_QA_ARTIFACT_BUTTON: Locator;
    readonly EARN_DAYS_OFF_BUTTON: Locator;
    readonly CUSTOM_ACTION_INPUT: Locator;
    readonly SUBMIT_ACTION_BUTTON: Locator;
    readonly NOTIFICATION: Locator;
    readonly NOTIFICATION_MESSAGE: Locator;
    readonly VICTORY_ALERT: Locator;
    readonly FAILURE_ALERT: Locator;
    readonly CUSTOM_ACTION_ALERT: Locator;
    readonly INVALID_CUSTOM_ACTION_ALERT: Locator;
    readonly CLOSE_NOTIFICATION_BUTTON: Locator;

    constructor(page: Page) {
        this.QUEST_NAME = page.locator("#questName");
        this.QUEST_DESCRIPTION = page.locator("#questDescription");
        this.PROGRESS_BAR = page.locator("#progressBarFill");
        this.QA_WARRIORS_LIST = page.getByRole("list");
        this.QA_WARRIORS = page.getByRole("listitem");
        this.GOLD_COIN_COUNT = page.locator("#goldCount");
        this.ARTIFACT_COUNT = page.locator("#artifactCount");
        this.DAYS_OFF_COUNT = page.locator("#honorCount");
        this.FIX_BUG_BUTTON = page.getByRole("button", { name: "Fix Bug", exact: true });
        this.FIND_BUG_BUTTON = page.getByRole("button", { name: "Find Bug", exact: true });
        this.CLAIM_BONUS_BUTTON = page.getByRole("button", { name: "Claim Bonus", exact: true });
        this.OBTAIN_QA_ARTIFACT_BUTTON = page.getByRole("button", { name: "Obtain QA Artifact", exact: true });
        this.EARN_DAYS_OFF_BUTTON = page.getByRole("button", { name: "Earn Days Off", exact: true });
        this.CUSTOM_ACTION_INPUT = page.getByPlaceholder("Enter custom QA action");
        this.SUBMIT_ACTION_BUTTON = page.getByRole("button", { name: "Submit Action", exact: true });
        this.NOTIFICATION = page.locator("#customAlert");
        this.NOTIFICATION_MESSAGE = page.locator("#customAlertMessage");
        this.VICTORY_ALERT = this.NOTIFICATION_MESSAGE.filter({ hasText: "Victory!" });
        this.FAILURE_ALERT = this.NOTIFICATION_MESSAGE.filter({ hasText: "Quest Failed!" });
        this.CUSTOM_ACTION_ALERT = this.NOTIFICATION_MESSAGE.filter({ hasText: "You have performed the action:" });
        this.INVALID_CUSTOM_ACTION_ALERT = this.NOTIFICATION_MESSAGE.filter({ hasText: "Please enter a valid action." });
        this.CLOSE_NOTIFICATION_BUTTON = this.NOTIFICATION.getByRole("button", {
            name: "Aye, I Shall Comply!",
            exact: true,
        });
    }

    async verifyQuestDetailsAreVisible() {
        await expect(this.QUEST_NAME).toBeVisible();
        await expect(this.QUEST_DESCRIPTION).toBeVisible();
        await expect(this.PROGRESS_BAR).toBeVisible();
        await expect(this.QA_WARRIORS_LIST).toBeVisible();
    }

    async getQuestName() {
        return await this.QUEST_NAME.innerText();
    }

    async getQuestDescription() {
        return await this.QUEST_DESCRIPTION.innerText();
    }

    async getProgress() {
        return await this.PROGRESS_BAR.innerText();
    }

    async getQAWarriorDetails() {
        return await this.QA_WARRIORS.allTextContents();
    }

    async fixBug() {
        await this.FIX_BUG_BUTTON.click();
    }

    async findBug() {
        await this.FIND_BUG_BUTTON.click();
    }

    async claimBonus() {
        await this.CLAIM_BONUS_BUTTON.click();
    }

    async obtainQAArtifact() {
        await this.OBTAIN_QA_ARTIFACT_BUTTON.click();
    }

    async earnDaysOff() {
        await this.EARN_DAYS_OFF_BUTTON.click();
    }

    async submitCustomAction(action: string) {
        await this.CUSTOM_ACTION_INPUT.fill(action);
        await this.SUBMIT_ACTION_BUTTON.click();
    }

    async verifyVictoryAlertIsVisible() {
        await expect(this.VICTORY_ALERT).toBeVisible();
    }

    async verifyFailureAlertIsVisible() {
        await expect(this.FAILURE_ALERT).toBeVisible();
    }

    async verifyCustomActionAlertIsVisible(action: string) {
        await expect(this.CUSTOM_ACTION_ALERT).toBeVisible();
        await expect(this.NOTIFICATION_MESSAGE).toHaveText(`You have performed the action: ${action}`);
    }

    async verifyInvalidCustomActionAlertIsVisible() {
        await expect(this.INVALID_CUSTOM_ACTION_ALERT).toBeVisible();
    }

    async closeNotification() {
        await this.CLOSE_NOTIFICATION_BUTTON.click();
    }
}
