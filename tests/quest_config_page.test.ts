import {test} from '@playwright/test';
import {MainPage} from '../pages/MainPage';
import {QuestConfigurationPage} from '../pages/questConfigurationPage';

test.describe("Main page tests", () => {
    let mainPage: MainPage;
    let questConfigurationPage: QuestConfigurationPage;

    test.beforeEach(async({page}) => {
        mainPage = new MainPage(page);
        questConfigurationPage = new QuestConfigurationPage(page);
        await mainPage.open();

    });

    test('Quest configuration test', async ({ page }) => {
        await mainPage.startQuest();
        await questConfigurationPage.verifyConfigurationHeaderTextIsVisible();
        await questConfigurationPage.verifyColorOfInitiateAdventureButton();
        await questConfigurationPage.clickInitiateAdventureButton();
        await questConfigurationPage.verifyEmbarkOnTestingButtonIsVisible();
        await questConfigurationPage.clickEmbarkOnTestingButton();
     

    });


});