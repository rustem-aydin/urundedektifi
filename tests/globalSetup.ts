import { execFile } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

/**
 * Payload'ın geliştirme modu şemayı açılışta push ediyor. Vitest her test
 * dosyasını ayrı bir süreçte çalıştırdığı için boş veritabanında paralel
 * dosyalar aynı DDL'i eşzamanlı deniyor ve "relation/type already exists"
 * ile düşüyordu. Şemayı işçiler başlamadan ayrı bir süreçte bir kez kuralım;
 * Payload'ı test koşucusunun ana sürecine yüklemek kapanışı geciktiriyor.
 */
export default async function setup() {
  const script = fileURLToPath(new URL('./setupDb.ts', import.meta.url))
  await execFileAsync(process.execPath, ['--import', 'tsx/esm', script], {
    env: process.env,
    windowsHide: true,
  })
}
