// Testlerden önce veritabanı şemasını bir kez kurar (bkz. globalSetup.ts).
import 'dotenv/config'

import { getPayload } from 'payload'

import config from '../src/payload.config'

const payload = await getPayload({ config: await config })
await payload.destroy()

// Payload kapanışta bazı tanıtıcıları açık bırakıyor; süreç kendiliğinden çıkmıyor.
process.exit(0)
