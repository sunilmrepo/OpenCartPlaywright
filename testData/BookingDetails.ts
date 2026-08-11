import { DataBuilders } from "../src/utils/DataBuilders";

export interface Bookingdates {
    checkin: string;
    checkout: string;
}

export interface BookingData {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: Bookingdates;
    additionalneeds: string;
}


export function BookingPayload(checkInDays: number, checkOutDays: number, depositPaid: boolean) {
    return {
        firstname: DataBuilders.generateFirstName(),
        lastname: DataBuilders.generateLastName(),
        totalprice: DataBuilders.generateRandomInt(500),
        depositpaid: depositPaid,
        bookingdates: {
            checkin: DataBuilders.generateDate(checkInDays),
            checkout: DataBuilders.generateDate(checkOutDays)
        },
        additionalneeds: DataBuilders.generateRandomText(3, 10)
    }
};