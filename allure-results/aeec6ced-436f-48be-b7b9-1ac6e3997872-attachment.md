# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\BookingTest.spec.ts >> verify create booking and get booking id
- Location: tests\api\BookingTest.spec.ts:4:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 200
```

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import {test,expect,request} from '@playwright/test';
  2  | import { BookingClient } from '../../src/api/BookingClient';
  3  | 
  4  | test('verify create booking and get booking id', async()=>{
  5  |     const bookingPayload = {
  6  |     firstname : "Jim",
  7  |     lastname : "Brown",
  8  |     totalprice : 111,
  9  |     depositpaid : true,
  10 |     bookingdates : {
  11 |         checkin : "2018-01-01",
  12 |         checkout : "2019-01-01"
  13 |     },
  14 |     additionalneeds : "Breakfast"
  15 | };
  16 |     const context = await request.newContext();
  17 |     const bookingClient = new BookingClient(context, 'https://restful-booker.herokuapp.com');
  18 | 
  19 |     const createBookingResponse = await bookingClient.createBooking(bookingPayload);
  20 |     expect(createBookingResponse.ok()).toBeTruthy();
  21 |     expect.soft(createBookingResponse.status()).toBe(201);
  22 |     const createBookingBody = await createBookingResponse.json();
  23 |     console.log(createBookingBody);
  24 |     const id = createBookingBody.id;
  25 | 
  26 |     const getBookingResponse = await bookingClient.getBookingId(id);
> 27 |     expect(getBookingResponse.ok()).toBeTruthy();
     |                                     ^ Error: expect(received).toBeTruthy()
  28 | });
```