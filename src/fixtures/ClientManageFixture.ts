import {test as base, request} from '@playwright/test';
import { ClientManager } from '../api/clients/ClientManager';
import { TestConfig } from '../../test.config';

type APIFixture = {
    clientManager: ClientManager;
};

export const test = base.extend<APIFixture>({
    clientManager: async({}, use) =>{
        const context = await request.newContext();
        const cm = new ClientManager(context,TestConfig.apiBaseUrl);
        await use(cm);
        await context.dispose();
    }
});

export {expect} from '@playwright/test';