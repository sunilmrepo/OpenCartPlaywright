import fs from 'fs';
import { parse } from 'csv-parse/sync';

export class DataProviders {

    static getDataFromJsonFile(filePath: string): any {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        return data;
    }

    static getDataFromCsvFile<T = Record<string, string>>(filePath: string): T[] {
        const content = fs.readFileSync(filePath, 'utf-8');
        let data = parse<T>(content, { columns: true, skip_empty_lines: true });
        return data;
    }
}