import {test as base} from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import { TestConfig } from '../../test.config';

type MyFixture = {
    pageManager : PageManager;
};

export const test = base.extend<MyFixture>({
pageManager: async({page}, use)=>{
    const pm = new PageManager(page);
    await page.goto(TestConfig.appURL);
    await use(pm);
}
});

export {expect} from '@playwright/test';