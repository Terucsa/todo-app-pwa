import type { Task } from "../../domain/task/task.types.ts";

const NAME_DB = "TASKPWA";
const VERSION_DB = 1;
const COLECTION_NAME = "TASK";

function initDB() : Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request: IDBOpenDBRequest = indexedDB.open(NAME_DB, VERSION_DB);

        request.onupgradeneeded = function(e: IDBVersionChangeEvent) {
            const db = (e.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(COLECTION_NAME)) {
                db.createObjectStore(COLECTION_NAME, { keyPath: "id" });
                console.log("Base de datos creada");
            }
        }

        request.onsuccess = function() {
            resolve(request.result);
        }

        request.onerror = function() {
            reject("Error al abrir la coleccion");
        }
    })
}

export async function addTaskDB(task : Task): Promise<boolean> {
    const db = await initDB();

    return new Promise((resolve, reject) => {
        const transaction: IDBTransaction = db.transaction([COLECTION_NAME], "readwrite");
        const store: IDBObjectStore = transaction.objectStore(COLECTION_NAME);

        const request = store.put(task);

        request.onsuccess = function() {
            resolve(true);
        };

        request.onerror = function() {
            reject(false);
        };
    })
}

export async function loadTaskDB(): Promise<Task[]> {
    const db = await initDB();

    return new Promise((resolve, reject) => {
        const transaction: IDBTransaction = db.transaction([COLECTION_NAME], "readonly");
        const store: IDBObjectStore = transaction.objectStore(COLECTION_NAME);

        const request = store.getAll();
        request.onsuccess = function() {
            resolve(request.result);
        }

        request.onerror = function() {
            reject(false);
        }
    })
}

export async function deleteDB(id: string): Promise<boolean> {
    const db = await initDB();

    return new Promise((resolve, reject) => {
        const transaction: IDBTransaction = db.transaction([COLECTION_NAME], "readwrite");
        const store: IDBObjectStore = transaction.objectStore(COLECTION_NAME);

        const request = store.delete(id);
        request.onsuccess = function() {
            resolve(true);
        }

        request.onerror = function() {
            reject(false);
        }
    })
}