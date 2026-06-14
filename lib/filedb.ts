import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'lib/data');

/**
 * Reads a JSON file from the lib/data directory.
 */
export async function readJSON(filename: string): Promise<any> {
    const filePath = path.join(DB_PATH, filename);
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // Return empty object/array if file doesn't exist
        return {};
    }
}

/**
 * Writes data to a JSON file in the lib/data directory.
 */
export async function writeJSON(filename: string, data: any): Promise<void> {
    const dirPath = DB_PATH;
    const filePath = path.join(dirPath, filename);
    
    try {
        // Ensure the directory exists
        await fs.mkdir(dirPath, { recursive: true });
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.error(`Error writing to ${filename}:`, error);
        throw error;
    }
}
