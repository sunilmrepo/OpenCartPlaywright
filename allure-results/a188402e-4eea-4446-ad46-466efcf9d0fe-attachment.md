# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\BookingTest.spec.ts >> verify create booking and get booking id
- Location: tests\api\BookingTest.spec.ts:7:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 3313
Received: undefined
```

# Test source

```ts
  1  | import {test,expect} from '../../src/fixtures/ClientManageFixture';
  2  | import { BookingPayload } from '../../testData/BookingDetails';
  3  | import { SchemaValidator } from '../../src/utils/SchemaValidator';
  4  | import { createBookingResponseSchema } from '../../src/api/schemas/CreateBookingSchema';
  5  | import { bookingResponseSchema } from '../../src/api/schemas/BookingResponseSchema';
  6  | 
  7  | test('verify create booking and get booking id', async({clientManager})=>{
  8  |     
  9  |     const bookingPayload = BookingPayload(5, 10, true);
  10 | 
  11 |     // const createBookingResponse = await clientManager.getBookingClient().createBooking(bookingPayload);
  12 |     // expect(createBookingResponse.ok()).toBeTruthy();
  13 |     // expect.soft(createBookingResponse.status()).toBe(200);
  14 |     // const createBookingBody = await createBookingResponse.json();
  15 |     // expect(SchemaValidator.validate(createBookingResponseSchema, createBookingBody));
  16 |     // console.log(createBookingBody);
  17 |     // const id = createBookingBody.bookingid;
  18 | 
  19 |     // const getBookingResponse = await clientManager.getBookingClient().getBookingId(id);
  20 |     // expect(getBookingResponse.ok()).toBeTruthy();
  21 |     // const getBookingResponseBody = await getBookingResponse.json();
  22 |     // expect(SchemaValidator.validate(bookingResponseSchema, getBookingResponseBody));
  23 |     let responseBody = await clientManager.getBookingClient().createBookingSchemaValidated(bookingPayload);
  24 |     expect(responseBody.bookingid).not.toBeNull();
  25 |     expect(responseBody.booking.firstname).toBe(bookingPayload.firstname);
  26 |     const id = responseBody.bookingid;
  27 | 
  28 |     responseBody = await clientManager.getBookingClient().getBookingSchemaValidated(id);
  29 |     console.log(responseBody);
> 30 |     expect(responseBody.id).toBe(id);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  31 |     expect(responseBody.booking.firstname).toBe(bookingPayload.firstname);
  32 | });
```