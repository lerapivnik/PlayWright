import {test} from '@playwright/test';
import {MainPage} from '../pages/MainPage';

test.describe("Main page tests", () => {
    let mainPage: MainPage;

    test.beforeEach(async({page}) => {
        mainPage = new MainPage(page);
        await mainPage.open();

    });

    test('click start Quest Button', async ({ page }) => {
        await mainPage.fillName('Valeria');
        await mainPage.fillEmail('valeria@example.com');
        await mainPage.clickJoinGuildButton();
        await mainPage.verifyAlertIsVisible();
        await mainPage.clickOkButton();
        await mainPage.verifyAlertIsNotVisible();
        await mainPage.startQuest();

    });


});