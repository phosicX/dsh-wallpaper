/** Minimal IndexedDB wrapper: only image blobs and their metadata live here. */

const DB_NAME = 'dsh-wallpaper'
const DB_VERSION = 1
const STORE_NAME = 'images'

let opening = null

function openDb() {
  if (opening) return opening
  opening = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this window'))
      return
    }
    let request
    try {
      request = indexedDB.open(DB_NAME, DB_VERSION)
    } catch (error) {
      reject(error)
      return
    }
    request.onupgradeneeded = () => {
      const database = request.result
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }
    request.onsuccess = () => {
      const database = request.result
      database.onversionchange = () => { database.close() }
      resolve(database)
    }
    request.onerror = () => { reject(request.error ?? new Error('Could not open the wallpaper store')) }
    request.onblocked = () => { reject(new Error('The wallpaper store is blocked by another window')) }
  }).catch((error) => {
    opening = null
    throw error
  })
  return opening
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => { resolve(request.result) }
    request.onerror = () => { reject(request.error ?? new Error('Wallpaper store request failed')) }
  })
}

async function withStore(mode, operation) {
  const database = await openDb()
  return new Promise((resolve, reject) => {
    let transaction
    try {
      transaction = database.transaction(STORE_NAME, mode)
    } catch (error) {
      reject(error)
      return
    }
    let result
    transaction.oncomplete = () => { resolve(result) }
    transaction.onabort = () => { reject(transaction.error ?? new Error('Wallpaper store transaction aborted')) }
    transaction.onerror = () => { reject(transaction.error ?? new Error('Wallpaper store transaction failed')) }
    try {
      result = operation(transaction.objectStore(STORE_NAME))
    } catch (error) {
      try { transaction.abort() } catch { /* the transaction is already unusable */ }
      reject(error)
    }
  })
}

export async function listRecords() {
  return withStore('readonly', (store) => requestResult(store.getAll()))
}

export async function getRecord(id) {
  return withStore('readonly', (store) => requestResult(store.get(id)))
}

export async function putRecord(record) {
  return withStore('readwrite', (store) => requestResult(store.put(record)))
}

export async function deleteRecord(id) {
  return withStore('readwrite', (store) => requestResult(store.delete(id)))
}
