import { APIRequestContext } from "@playwright/test";
import { AuthClient } from "./AuthClient";
import { BookingClient } from "./BookingClient";

export class ClientManager{
    private authClient: AuthClient | undefined;
    private bookinClient: BookingClient | undefined;

    constructor(protected request: APIRequestContext, protected baseUrl:string){}

    getAuthClient(){
        if(!this.authClient)
            return this.authClient = new AuthClient(this.request, this.baseUrl);
        else
            return this.authClient;
    }

    getBookingClient(){
        if(!this.bookinClient)
            return this.bookinClient = new BookingClient(this.request, this.baseUrl);
        else
            return this.bookinClient;
    }
}