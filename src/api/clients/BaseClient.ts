import { APIRequestContext } from '@playwright/test'
import { Schema } from 'ajv';
import { SchemaValidator } from '../../utils/SchemaValidator';

export class BaseClient {
    constructor(protected request: APIRequestContext, protected baseUrl: string) { }

    protected async validateSchema(schema: Schema, data: unknown): Promise<boolean> {
        return SchemaValidator.validate(schema, data);
    }

}