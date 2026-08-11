import { APIResponse, expect } from "@playwright/test";
import { BaseClient } from "./BaseClient";
import { BookingData } from "../../../testData/BookingDetails";
import { createBookingResponseSchema } from "../schemas/CreateBookingSchema";
import { bookingResponseSchema } from "../schemas/BookingResponseSchema";

export class BookingClient extends BaseClient {

    /**
     * This method is used to get booking id
     * @param id 
     * @returns Promise<APIResponse>
     */
    async getBookingId(id: number) {
        return await this.request.get(`${this.baseUrl}/booking/${id}`);
    };

    /**
     * This method is used to get booking ids
     * @returns Promise<APIResponse>
     */
    async getBookingIds(): Promise<APIResponse> {
        return await this.request.get(`${this.baseUrl}/booking`)
    };

    /**
     * This method is used to get bookingIds using name
     * @param firstName 
     * @param lastName 
     * @returns Promise<APIResponse>
     */
    async getBookingIdsByName(firstName: string, lastName: string): Promise<APIResponse> {
        return await this.request.get(`${this.baseUrl}/booking`, { params: { firstName, lastName } });
    };

    /**
     * This method is used to create booking
     * @param booking 
     * @returns Promise<APIResponse>
     */
    async createBooking(booking: object): Promise<APIResponse> {
        return await this.request.post(`${this.baseUrl}/booking`, { data: booking });
    };

    /**
     * This method is used update booking
     * @param bookingId 
     * @param booking 
     * @param token 
     * @returns Promise<APIResponse>
     */
    async updateBooking(bookingId: number, booking: object, token: string): Promise<APIResponse> {
        return await this.request.put(`${this.baseUrl}/booking/${bookingId}`, { data: booking, headers: { Cookie: `token=${token}` } });
    }

    /**
     * This method is used delete booking
     * @param bookingId
     * @param token 
     * @returns 
     */
    async deleteBooking(bookingId: number, token: string) {
        return await this.request.delete(`${this.baseUrl}/booking/${bookingId}`, { headers: { Cookie: `token=${token}` } });
    }

    async createBookingSchemaValidated(booking: BookingData) {
        const response = await this.createBooking(booking);
        const responseBody = await response.json();
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        expect(await this.validateSchema(createBookingResponseSchema, responseBody)).toBeTruthy();
        return responseBody;
    }

    async getBookingSchemaValidated(id: number){
        const response = await this.getBookingId(id);
        const responseBody = await response.json();
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        expect(await this.validateSchema(bookingResponseSchema, responseBody));
        return responseBody;
    }

    async updateBookingSchemaValidated(bookingId: number, booking: BookingData, token: string){
        const response = await this.updateBooking(bookingId, booking, token);
        const responseBody = await response.json();
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        await this.validateSchema(createBookingResponseSchema, responseBody);
        return responseBody;
    }

    async deleteBookingSchemaValidated(bookingId: number, token: string){
        const response = await this.deleteBooking(bookingId, token);
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(201);
    }

}