import {test,expect} from '../../src/fixtures/ClientManageFixture';
import { BookingPayload } from '../../testData/BookingDetails';
import { TestConfig } from '../../test.config';

test('verify create booking, get booking id, update booking and delete booking @api @sanity @regression', async({clientManager})=>{
    
    const bookingPayload = BookingPayload(5, 10, true);
    const updateBookingPayload = BookingPayload(10, 20, false);

    console.log("Call create token api and store the token")
    const token = await clientManager.getAuthClient().createToken(TestConfig.authUsername, TestConfig.authPassword);
    console.log(token);
    expect(token).not.toBeNull();

    console.log('Call create booking api and store the booking id')
    let responseBody = await clientManager.getBookingClient().createBookingSchemaValidated(bookingPayload);
    expect(responseBody.bookingid).not.toBeNull();
    expect(responseBody.booking.firstname).toBe(bookingPayload.firstname);
    const id = responseBody.bookingid;

    console.log('Call get booking api and validate the details of the booking')
    responseBody = await clientManager.getBookingClient().getBookingSchemaValidated(id);
    expect(responseBody.firstname).toBe(bookingPayload.firstname);
    expect(responseBody.lastname).toBe(bookingPayload.lastname);
    expect(responseBody.totalprice).toBe(bookingPayload.totalprice);
    expect(responseBody.depositpaid).toBe(true);
    expect(responseBody.bookingdates.checkin).toBe(bookingPayload.bookingdates.checkin);
    expect(responseBody.bookingdates.checkout).toBe(bookingPayload.bookingdates.checkout);
    expect(responseBody.additionalneeds).toBe(bookingPayload.additionalneeds);

    console.log('Call put booking api and verify the modified details');
    responseBody = await clientManager.getBookingClient().updateBookingSchemaValidated(id, updateBookingPayload, token);
    expect(responseBody.firstname).toBe(updateBookingPayload.firstname);
    expect(responseBody.lastname).toBe(updateBookingPayload.lastname);
    expect(responseBody.totalprice).toBe(updateBookingPayload.totalprice);
    expect(responseBody.depositpaid).toBe(false);
    expect(responseBody.bookingdates.checkin).toBe(updateBookingPayload.bookingdates.checkin);
    expect(responseBody.bookingdates.checkout).toBe(updateBookingPayload.bookingdates.checkout);
    expect(responseBody.additionalneeds).toBe(updateBookingPayload.additionalneeds);

    console.log('Call delete booking api and verify the booking is deleted');
    await clientManager.getBookingClient().deleteBookingSchemaValidated(id, token);

});