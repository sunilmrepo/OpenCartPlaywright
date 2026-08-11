import {test,expect} from '../../src/fixtures/ClientManageFixture';

test('Verify token generated @api @sanity @regression', async({clientManager})=>{

    const token = await clientManager.getAuthClient().createToken('admin', 'password123');
    expect(token).toBeTruthy();
});

