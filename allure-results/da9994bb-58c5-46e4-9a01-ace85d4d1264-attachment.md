# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\BookingTest.spec.ts >> verify create booking and get booking id
- Location: tests\api\BookingTest.spec.ts:4:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import {test,expect} from '../../src/fixtures/ClientManageFixture';
  2  | import { BookingData, BookingPayload } from '../../testData/BookingDetails';
  3  | 
  4  | test('verify create booking and get booking id', async({clientManager})=>{
  5  |     
  6  |     const bookingPayload = BookingPayload(5, 10, true);
  7  | 
  8  |     const createBookingResponse = await clientManager.getBookingClient().createBooking(bookingPayload);
> 9  |     expect(createBookingResponse.ok()).toBeTruthy();
     |                                        ^ Error: expect(received).toBeTruthy()
  10 |     expect.soft(createBookingResponse.status()).toBe(200);
  11 |     const createBookingBody = await createBookingResponse.json();
  12 |     console.log(createBookingBody);
  13 |     const id = createBookingBody.bookingid;
  14 | 
  15 |     const getBookingResponse = await clientManager.getBookingClient().getBookingId(id);
  16 |     expect(getBookingResponse.ok()).toBeTruthy();
  17 | });
```