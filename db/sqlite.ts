import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export const initializeDB = async (): Promise<SQLite.SQLiteDatabase> => {
    if (db) {
        return db;
    }

    try {
        db = await SQLite.openDatabaseAsync('ClinicVisitDB.db');
        console.log("INITIALIZED DB");
        return db;
    } catch (error) {
        console.error('Error initializing db', error);
        throw error;
    }
};

export const getDB = (): SQLite.SQLiteDatabase => {
    if (!db) {
        throw new Error('Database not initialized. Call initializeDB() first.');
    }
    return db;
};

export const initDB = async () => {
    const database = await initializeDB();

    try {
        await database.execAsync(`
            
        `); //add create table statement here
        console.log('Tables initialized');
    } catch (error) {
        console.error('Error initializing tables', error);
        throw error;
    }
};

// Example insert function
export const addVisit = async (checkInTime: string) => {
    const database = await initializeDB();

    try {
        // const result = await database.runAsync(
        // ); //add insert statement here
        // return result;
    } catch (error) {
        console.error('Error adding visit', error);
        throw error;
    }
};

// Example update function (checkout)
export const checkOutVisit = async (id: number, checkOutTime: string, notes?: string) => {
    const database = await initializeDB();

    try {
        const result = await database.runAsync(
            `;` //add update statement here
        );
        return result;
    } catch (error) {
        console.error('Error checking out visit', error);
        throw error;
    }
};

// Example fetch all
export const getAllVisits = async () => {
    const database = await initializeDB();

    try {
        const result = await database.getAllAsync(`;`); //add select statement here
        return result;
    } catch (error) {
        console.error('Error fetching visits', error);
        throw error;
    }
};
