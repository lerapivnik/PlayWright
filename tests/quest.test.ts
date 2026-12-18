import {expect, test} from '@playwright/test';
import {MainPage} from '../pages/MainPage';
import {QuestConfigurationPage} from '../pages/questConfigurationPage';
import {QAQuestPage} from '../pages/questPage';

test.describe("QA Quest Tests", () => {
    let mainPage: MainPage;
    let questConfigurationPage: QuestConfigurationPage;
    let questPage: QAQuestPage;

    test.beforeEach(async({page}) => {
        mainPage = new MainPage(page);
        questConfigurationPage = new QuestConfigurationPage(page);
        questPage = new QAQuestPage(page);
        await mainPage.open();

    });

    test('Quest name and description are displayed correctly', async ({ page }) => {
        const questName = 'Functional Test Quest';
        const questDescription = 'Verify the configured quest details appear on the quest page.';

        await mainPage.startQuest();
        await questConfigurationPage.verifyConfigurationHeaderTextIsVisible();
        await questConfigurationPage.verifyColorOfInitiateAdventureButton();
        await questConfigurationPage.fillQuestName(questName);
        await questConfigurationPage.fillQuestDescription(questDescription);
        await questConfigurationPage.clickInitiateAdventureButton();
        await questConfigurationPage.clickEmbarkOnTestingButton();

        const questPage = new QAQuestPage(page);
        await expect(questPage.QUEST_NAME).toHaveText(`QA Quest: ${questName}`);
        await expect(questPage.QUEST_DESCRIPTION).toHaveText(questDescription);
    });

    test('Quest progress updates and displays victory and failure alerts', async () => {
        await mainPage.startQuest();
        await questConfigurationPage.clickInitiateAdventureButton();
        await questConfigurationPage.clickEmbarkOnTestingButton();

        await expect(questPage.PROGRESS_BAR).toHaveText('30% Defect-Free');

        await questPage.fixBug();
        await expect(questPage.PROGRESS_BAR).toHaveText('40% Defect-Free');
        await questPage.findBug();
        await expect(questPage.PROGRESS_BAR).toHaveText('30% Defect-Free');

        for (let i = 0; i < 7; i++) {
            await questPage.fixBug();
        }
        await expect(questPage.PROGRESS_BAR).toHaveText('100% Defect-Free');
        await questPage.verifyVictoryAlertIsVisible();
        await questPage.closeNotification();

        for (let i = 0; i < 10; i++) {
            await questPage.findBug();
        }
        await expect(questPage.PROGRESS_BAR).toHaveText('0% Defect-Free');
        await questPage.verifyFailureAlertIsVisible();
    });

    test('Reward actions update their counters', async () => {
        await mainPage.startQuest();
        await questConfigurationPage.clickInitiateAdventureButton();
        await questConfigurationPage.clickEmbarkOnTestingButton();

        await expect(questPage.GOLD_COIN_COUNT).toHaveText('0');
        await expect(questPage.ARTIFACT_COUNT).toHaveText('0');
        await expect(questPage.DAYS_OFF_COUNT).toHaveText('0');

        await questPage.claimBonus();
        await expect(questPage.GOLD_COIN_COUNT).toHaveText('10');
        await questPage.obtainQAArtifact();
        await expect(questPage.ARTIFACT_COUNT).toHaveText('1');
        await questPage.earnDaysOff();
        await expect(questPage.DAYS_OFF_COUNT).toHaveText('5');
    });

    test('Custom actions show success and validation notifications', async () => {
        await mainPage.startQuest();
        await questConfigurationPage.clickInitiateAdventureButton();
        await questConfigurationPage.clickEmbarkOnTestingButton();

        await questPage.submitCustomAction('Run regression suite');
        await questPage.verifyCustomActionAlertIsVisible('Run regression suite');
        await questPage.closeNotification();

        await questPage.submitCustomAction('');
        await questPage.verifyInvalidCustomActionAlertIsVisible();
    });

    test('Default QA Warriors are displayed', async () => {
        await mainPage.startQuest();
        await questConfigurationPage.clickInitiateAdventureButton();
        await questConfigurationPage.clickEmbarkOnTestingButton();

        await expect(questPage.QA_WARRIORS_LIST).toBeVisible();
        await expect(questPage.QA_WARRIORS).toHaveText([
            'Warrior 1: Bug Hunter',
            'Warrior 2: Code Guardian',
            'Warrior 3: Test Mage',
        ]);
    });

});