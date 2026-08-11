import AJV,{ Schema} from 'ajv';

export class SchemaValidator{

    private static ajv = new AJV({allErrors: true});

    static validate(schema: Schema, data: unknown): boolean{
        const validSchema = this.ajv.compile(schema);
        const isValid = validSchema(data);
        return isValid;
    }
};