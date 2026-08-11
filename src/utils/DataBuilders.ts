import { faker } from "@faker-js/faker";
import { DateTime } from 'luxon';

export class DataBuilders {

    static generateFullName(): string {
        return faker.person.fullName();
    }

    static generateFirstName(): string {
        return faker.person.firstName();
    }

    static generateLastName(): string {
        return faker.person.lastName();
    }

    static generateEmail(): string {
        return faker.internet.email();
    }

    static generatePhoneNumber(): string {
        return faker.phone.number({ style: 'mobile' });
    }

    static generatePassword(): string {
        return faker.internet.password();
    }

    static generateDate(daysFromNow: number): string {
        return DateTime.now().plus({ days: daysFromNow }).toFormat('yyyy-MM-dd');
    }

    static generateRandomInt(maxNumber: number, minNumber?: number) {
        return faker.number.int({ min: minNumber, max: maxNumber });
    }

    static generateRandomText(minLength: number, maxLength: number) {
        return faker.string.alpha({ length: { min: minLength, max: maxLength } });
    }
}