# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\BookingTest.spec.ts >> verify create booking and get booking id
- Location: tests\api\BookingTest.spec.ts:5:5

# Error details

```
SyntaxError: Unexpected token 'F', "Forbidden" is not valid JSON
```

# Test source

```ts
  1   | import { APIResponse, expect } from "@playwright/test";
  2   | import { BaseClient } from "./BaseClient";
  3   | import { BookingData } from "../../testData/BookingDetails";
  4   | import { SchemaValidator } from "../utils/SchemaValidator";
  5   | import { createBookingResponseSchema } from "./schemas/CreateBookingSchema";
  6   | import { bookingResponseSchema } from "./schemas/BookingResponseSchema";
  7   | 
  8   | export class BookingClient extends BaseClient {
  9   | 
  10  |     /**
  11  |      * This method is used to get booking id
  12  |      * @param id 
  13  |      * @returns Promise<APIResponse>
  14  |      */
  15  |     async getBookingId(id: number) {
  16  |         return await this.request.get(`${this.baseUrl}/booking/${id}`);
  17  |     };
  18  | 
  19  |     /**
  20  |      * This method is used to get booking ids
  21  |      * @returns Promise<APIResponse>
  22  |      */
  23  |     async getBookingIds(): Promise<APIResponse> {
  24  |         return await this.request.get(`${this.baseUrl}/booking`)
  25  |     };
  26  | 
  27  |     /**
  28  |      * This method is used to get bookingIds using name
  29  |      * @param firstName 
  30  |      * @param lastName 
  31  |      * @returns Promise<APIResponse>
  32  |      */
  33  |     async getBookingIdsByName(firstName: string, lastName: string): Promise<APIResponse> {
  34  |         return await this.request.get(`${this.baseUrl}/booking`, { params: { firstName, lastName } });
  35  |     };
  36  | 
  37  |     /**
  38  |      * This method is used to create booking
  39  |      * @param booking 
  40  |      * @returns Promise<APIResponse>
  41  |      */
  42  |     async createBooking(booking: object): Promise<APIResponse> {
  43  |         return await this.request.post(`${this.baseUrl}/booking`, { data: booking });
  44  |     };
  45  | 
  46  |     /**
  47  |      * This method is used update booking
  48  |      * @param bookingId 
  49  |      * @param booking 
  50  |      * @param token 
  51  |      * @returns Promise<APIResponse>
  52  |      */
  53  |     async updateBooking(bookingId: number, booking: object, token: string): Promise<APIResponse> {
  54  |         return await this.request.put(`${this.baseUrl}/booking/${bookingId}`, { data: booking, headers: { Cookies: `token=${token}` } });
  55  |     }
  56  | 
  57  |     /**
  58  |      * This method is used delete booking
  59  |      * @param bookingId
  60  |      * @param token 
  61  |      * @returns 
  62  |      */
  63  |     async deleteBooking(bookingId: number, token: string) {
  64  |         return await this.request.delete(`${this.baseUrl}/booking/${bookingId}`, { headers: { Cookie: `token=${token}` } });
  65  |     }
  66  | 
  67  |     async createBookingSchemaValidated(booking: BookingData) {
  68  |         const response = await this.createBooking(booking);
  69  |         const responseBody = await response.json();
  70  |         expect(response.ok()).toBeTruthy();
  71  |         expect(response.status()).toBe(200);
  72  |         expect(await this.validateSchema(createBookingResponseSchema, responseBody)).toBeTruthy();
  73  |         return responseBody;
  74  |     }
  75  | 
  76  |     async getBookingSchemaValidated(id: number){
  77  |         const response = await this.getBookingId(id);
  78  |         const responseBody = await response.json();
  79  |         expect(response.ok()).toBeTruthy();
  80  |         expect(response.status()).toBe(200);
  81  |         expect(await this.validateSchema(bookingResponseSchema, responseBody));
  82  |         return responseBody;
  83  |     }
  84  | 
  85  |     async updateBookingSchemaValidated(bookingId: number, booking: BookingData, token: string){
  86  |         const response = await this.updateBooking(bookingId, booking, token);
> 87  |         const responseBody = await response.json();
      |                              ^ SyntaxError: Unexpected token 'F', "Forbidden" is not valid JSON
  88  |         expect(response.ok()).toBeTruthy();
  89  |         expect(response.status()).toBe(200);
  90  |         await this.validateSchema(createBookingResponseSchema, responseBody);
  91  |         return response;
  92  |     }
  93  | 
  94  |     async deleteBookingSchemaValidated(bookingId: number, token: string){
  95  |         const response = await this.deleteBooking(bookingId, token);
  96  |         expect(response.ok()).toBeTruthy();
  97  |         expect(response.status()).toBe(201);
  98  |     }
  99  | 
  100 | }
```