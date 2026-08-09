import { DataBuilders } from "../src/utils/DataBuilders"
export interface RegistrationDetails {
    firstName:string,
    lastName:string,
    email:string,
    phone:string,
    password:string
};

export const registrationDetails:RegistrationDetails = {
    firstName: DataBuilders.generateFirstName(),
    lastName: DataBuilders.generateLastName(),
    email: DataBuilders.generateEmail(),
    phone: DataBuilders.generatePhoneNumber(),
    password: DataBuilders.generatePassword()

};