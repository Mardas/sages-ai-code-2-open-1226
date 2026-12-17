// Builds the app and serves it against a disposable, freshly seeded test database
import { execSync, spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { mkdirSync } from 'node:fs'

const port = process.argv[2] ?? '3100'

// Set here, not taken from the caller: the seed wipes whatever database it points at
const env = {
  ...process.env,
  DATABASE_URL: 'file:./.workshop/integration.db',
  WORKSHOP_MODE: 'true',
  SESSION_SECRET: randomBytes(32).toString('hex'),
  PAYMENT_MOCK_MODE: 'normal',
}
const run = (command) => execSync(command, { stdio: 'inherit', env })

mkdirSync('.workshop', { recursive: true })
run('npx prisma db push')
run('npm run seed')
run('npm run build')

const server = spawn(`npx next start -p ${port}`, { stdio: 'inherit', env, shell: true })
server.on('exit', (code) => process.exit(code ?? 1))
