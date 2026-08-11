import { BaseClient } from './BaseClient';

export class AuthClient extends BaseClient{

    async createToken(username: string, password: string){
        const response = await this.request.post(`${this.baseUrl}/auth`,{
            data:{username,password}});

        const responseBody = await response.json();
        return responseBody.token;
    }
}