# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\BookingTest.spec.ts >> verify create booking and get booking id
- Location: tests\api\BookingTest.spec.ts:5:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Arjun"
Received: undefined
```

# Test source

```ts
  1  | import {test,expect} from '../../src/fixtures/ClientManageFixture';
  2  | import { BookingPayload } from '../../testData/BookingDetails';
  3  | import { TestConfig } from '../../test.config';
  4  | 
  5  | test('verify create booking and get booking id', async({clientManager})=>{
  6  |     
  7  |     const bookingPayload = BookingPayload(5, 10, true);
  8  |     const updateBookingPayload = BookingPayload(10, 20, false);
  9  | 
  10 |     console.log("Call create token api and store the token")
  11 |     const token = await clientManager.getAuthClient().createToken(TestConfig.authUsername, TestConfig.authPassword);
  12 |     console.log(token);
  13 |     expect(token).not.toBeNull();
  14 | 
  15 |     console.log('Call create booking api and store the booking id')
  16 |     let responseBody = await clientManager.getBookingClient().createBookingSchemaValidated(bookingPayload);
  17 |     expect(responseBody.bookingid).not.toBeNull();
  18 |     expect(responseBody.booking.firstname).toBe(bookingPayload.firstname);
  19 |     const id = responseBody.bookingid;
  20 | 
  21 |     console.log('Call get booking api and validate the details of the booking')
  22 |     responseBody = await clientManager.getBookingClient().getBookingSchemaValidated(id);
  23 |     expect(responseBody.firstname).toBe(bookingPayload.firstname);
  24 |     expect(responseBody.lastname).toBe(bookingPayload.lastname);
  25 |     expect(responseBody.totalprice).toBe(bookingPayload.totalprice);
  26 |     expect(responseBody.depositpaid).toBe(true);
  27 |     expect(responseBody.bookingdates.checkin).toBe(bookingPayload.bookingdates.checkin);
  28 |     expect(responseBody.bookingdates.checkout).toBe(bookingPayload.bookingdates.checkout);
  29 |     expect(responseBody.additionalneeds).toBe(bookingPayload.additionalneeds);
  30 | 
  31 |     console.log('Call put booking api and verify the modified details');
  32 |     responseBody = await clientManager.getBookingClient().updateBookingSchemaValidated(id, updateBookingPayload, token);
> 33 |     expect(responseBody.firstname).toBe(updateBookingPayload.firstname);
     |                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  34 |     expect(responseBody.lastname).toBe(updateBookingPayload.lastname);
  35 |     expect(responseBody.totalprice).toBe(updateBookingPayload.totalprice);
  36 |     expect(responseBody.depositpaid).toBe(false);
  37 |     expect(responseBody.bookingdates.checkin).toBe(updateBookingPayload.bookingdates.checkin);
  38 |     expect(responseBody.bookingdates.checkout).toBe(updateBookingPayload.bookingdates.checkout);
  39 |     expect(responseBody.additionalneeds).toBe(updateBookingPayload.additionalneeds);
  40 | 
  41 |     console.log('Call delete booking api and verify the booking is deleted');
  42 |     await clientManager.getBookingClient().deleteBookingSchemaValidated(id, token);
  43 | 
  44 | });
```