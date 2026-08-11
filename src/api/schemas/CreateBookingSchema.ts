import { bookingResponseSchema } from "./BookingResponseSchema";

export const createBookingResponseSchema = {
  type: 'object',
  properties: {
    bookingid: { type: 'number' },
    booking: bookingResponseSchema,
  },
  required: ['bookingid', 'booking'],
  additionalProperties: false,
};