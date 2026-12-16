#!/usr/bin/env node
/**
 * Idempotentny setup projektu: `npm run setup`.
 *
 * Każdy krok ma hash swoich plików wejściowych zapisany w node_modules/.cache/setup-state.json.
 * Krok jest pomijany, jeśli hash się zgadza i jego artefakt istnieje. Stan zapisywany jest po każdym
 * udanym kroku, więc po przerwaniu wznowienie zaczyna od pierwszego niedokończonego kroku.
 *
 * Opcje:
 *   --status   tylko raport, bez zmian w systemie
 *   --force    ignoruje hashe i powtarza install, generate i push
 *   --reseed   wymusza seed nawet na niepustej bazie (kasuje dane!)
 *   --help
 */
import { spawnSync } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const STATE_DIR = join(ROOT, 'node_modules', '.cache')
const STATE_FILE = join(STATE_DIR, 'setup-state.json')
const ENV_FILE = join(ROOT, '.env')
const ENV_EXAMPLE = join(ROOT, '.env.example')
const PLACEHOLDER_SECRET = 'generate-with-npm-run-workshop-setup'
const MIN_NODE_MAJOR = 20

const ARGS = new Set(process.argv.slice(2))
const FORCE = ARGS.has('--force')
const RESEED = ARGS.has('--reseed')
const STATUS = ARGS.has('--status')

class StepError extends Error {}

const log = (msg) => console.log(msg)
const warn = (msg) => console.warn(`⚠ ${msg}`)

// ─── Pomocnicze: hashe, stan, polecenia ─────────────────────────────────────

function fileDigest(rel) {
  const p = join(ROOT, rel)
  return existsSync(p) ? createHash('sha256').update(readFileSync(p)).digest('hex') : 'brak'
}

const fileEntry = (rel) => [rel, fileDigest(rel)]

function digest(entries) {
  const h = createHash('sha256')
  for (const [k, v] of entries) h.update(`${k}\0${v}\0`)
  return h.digest('hex')
}

function loadState() {
  try {
    const s = JSON.parse(readFileSync(STATE_FILE, 'utf8'))
    if (s && s.version === 1 && s.steps && typeof s.steps === 'object') return s
  } catch {
    // brak lub uszkodzony plik stanu = pusty stan
  }
  return { version: 1, steps: {} }
}

function saveState(state) {
  mkdirSync(STATE_DIR, { recursive: true })
  const tmp = `${STATE_FILE}.tmp`
  writeFileSync(tmp, JSON.stringify(state, null, 2))
  renameSync(tmp, STATE_FILE)
}

function record(state, key, hash) {
  state.steps[key] = { hash, at: new Date().toISOString() }
  saveState(state)
}

function sh(command) {
  const r = spawnSync(command, { cwd: ROOT, shell: true, stdio: 'inherit' })
  if (r.error || r.status !== 0) throw new StepError(`Polecenie zakończyło się błędem: ${command}`)
}

function readDatabaseUrl() {
  const env = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8') : ''
  const m = env.match(/^DATABASE_URL=(.*)$/m)
  return (m ? m[1].trim() : 'file:./workshop.db').replace(/^"(.*)"$/, '$1')
}

function dbFilePath() {
  const url = readDatabaseUrl()
  return url.startsWith('file:') ? resolve(ROOT, url.slice(5)) : null
}

function productCount(dbPath) {
  if (!dbPath || !existsSync(dbPath)) return null
  const require = createRequire(join(ROOT, 'package.json'))
  const Database = require('better-sqlite3')
  const db = new Database(dbPath, { readonly: true, fileMustExist: true })
  try {
    return db.prepare('SELECT count(*) AS n FROM Product').get().n
  } catch {
    return 0 // tabela jeszcze nie istnieje
  } finally {
    db.close()
  }
}

// ─── Krok: .env (zawsze tani, bez hasha) ───────────────────────────────────

function ensureEnv() {
  if (!existsSync(ENV_EXAMPLE)) throw new StepError('Brak pliku .env.example.')
  const example = readFileSync(ENV_EXAMPLE, 'utf8')
  let env = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8') : null
  const changes = []

  if (env === null) {
    env = example
    changes.push('utworzono .env z .env.example')
  }

  for (const [, key, value] of example.matchAll(/^([A-Z_][A-Z0-9_]*)=(.*)$/gm)) {
    if (!new RegExp(`^${key}=`, 'm').test(env)) {
      env = `${env.replace(/\s*$/, '\n')}${key}=${value}\n`
      changes.push(`dopisano brakujący ${key}`)
    }
  }

  const m = env.match(/^SESSION_SECRET=(.*)$/m)
  const current = m ? m[1].trim().replace(/^"(.*)"$/, '$1') : ''
  if (!current || current.length < 32 || current === PLACEHOLDER_SECRET) {
    const line = `SESSION_SECRET="${randomBytes(32).toString('hex')}"`
    env = m ? env.replace(/^SESSION_SECRET=.*$/m, line) : `${env.replace(/\s*$/, '\n')}${line}\n`
    changes.push(current ? 'wygenerowano nowy SESSION_SECRET (poprzedni był za krótki lub placeholderem)' : 'wygenerowano SESSION_SECRET')
  }

  if (changes.length) writeFileSync(ENV_FILE, env)
  return changes
}

function envStep() {
  const changes = ensureEnv()
  if (changes.length) {
    log('▶ Plik .env')
    for (const c of changes) log(`    • ${c}`)
  } else {
    log('✔ Plik .env jest aktualny (pominięto)')
  }
}

// ─── Kroki oparte o hash ───────────────────────────────────────────────────

const steps = [
  {
    key: 'install',
    name: 'Zależności (npm install)',
    hash: () => digest([fileEntry('package.json'), fileEntry('package-lock.json')]),
    artifactOk: () => existsSync(join(ROOT, 'node_modules', '.package-lock.json')),
    action: () => sh('npm install'),
  },
  {
    key: 'generate',
    name: 'Klient Prisma (prisma generate)',
    // zmiana zależności przebudowuje klienta, bo hash zawiera hash kroku install
    hash: (state) => digest([
      fileEntry('prisma/schema.prisma'),
      fileEntry('prisma.config.ts'),
      ['install', state.steps.install?.hash ?? 'brak'],
    ]),
    artifactOk: () => existsSync(join(ROOT, 'node_modules', '@prisma', 'client')),
    action: () => sh('npx prisma generate'),
  },
  {
    key: 'push',
    name: 'Schemat bazy (prisma db push)',
    hash: () => digest([fileEntry('prisma/schema.prisma'), ['DATABASE_URL', readDatabaseUrl()]]),
    artifactOk: () => {
      const p = dbFilePath()
      return p !== null && existsSync(p)
    },
    action: () => sh('npx prisma db push'),
  },
]

function execute(step, state) {
  const hash = step.hash(state)
  if (!FORCE && state.steps[step.key]?.hash === hash && step.artifactOk()) {
    log(`✔ ${step.name} — aktualny (pominięto)`)
    return
  }
  log(`▶ ${step.name}...`)
  step.action()
  record(state, step.key, step.hash(state))
  log(`▶ ${step.name} — wykonano`)
}

// ─── Krok: dane startowe (niezależny od hasha, bo seed kasuje dane) ───────

function seedStep(state) {
  const dbPath = dbFilePath()
  const count = productCount(dbPath)
  if (count === null) throw new StepError(`Brak bazy ${dbPath}. Krok push nie utworzył pliku.`)

  const seedHash = fileDigest('prisma/seed.ts')

  if (count === 0) {
    log('▶ Dane startowe (npm run seed)...')
    sh('npm run seed')
    record(state, 'seed', seedHash)
    return
  }

  if (RESEED) {
    warn('--reseed: seed skasuje istniejące dane (użytkownicy, zamówienia, koszyki).')
    sh('npm run seed')
    record(state, 'seed', seedHash)
    return
  }

  const last = state.steps.seed
  if (last && last.hash !== seedHash) {
    warn('prisma/seed.ts się zmienił, ale baza ma już dane — pomijam. Użyj `npm run setup -- --reseed`, aby zresetować dane.')
  } else {
    log(`✔ Dane startowe już są (${count} produktów) — pomijam`)
  }
}

// ─── Tryby: --status, --help ──────────────────────────────────────────────

function printStatus() {
  const state = loadState()
  log(`.env: ${existsSync(ENV_FILE) ? 'istnieje' : 'brak'}`)
  for (const step of steps) {
    const current = state.steps[step.key]?.hash === step.hash(state) && step.artifactOk()
    log(`${current ? '✔ aktualny' : '○ do wykonania'}  ${step.name}`)
  }
  try {
    const count = productCount(dbFilePath())
    log(`Dane startowe: ${count === null ? 'brak bazy' : count === 0 ? 'baza pusta' : `${count} produktów`}`)
  } catch (e) {
    log(`Dane startowe: nie można odczytać bazy (${e.message})`)
  }
}

function printHelp() {
  log(`Użycie: npm run setup -- [opcje]

Bez opcji uruchamia kolejne kroki i pomija te, które są aktualne.

  --status   tylko raport stanu, bez zmian
  --force    powtarza npm install, prisma generate i prisma db push
  --reseed   wymusza seed nawet na bazie z danymi (kasuje dane!)
  --help     ta pomoc`)
}

function checkNode() {
  const major = Number(process.versions.node.split('.')[0])
  if (major < MIN_NODE_MAJOR) {
    throw new StepError(`Wymagany Node.js ≥ ${MIN_NODE_MAJOR}, masz ${process.versions.node}.`)
  }
}

// ─── Główna ścieżka ───────────────────────────────────────────────────────

function main() {
  if (ARGS.has('--help')) return printHelp()
  checkNode()
  if (STATUS) return printStatus()

  const state = loadState()
  envStep()
  for (const step of steps) execute(step, state)
  seedStep(state)

  log('')
  log('✔ Setup gotowy. Uruchom serwer: npm run dev')
  log('  Adres: http://localhost:3000')
  log('  Konto testowe: test@shopeasy.pl / Test1234!')
}

try {
  main()
} catch (e) {
  if (e instanceof StepError) {
    console.error(`✖ ${e.message}`)
    console.error('  Popraw przyczynę i uruchom `npm run setup` ponownie. Zapisany postęp zostaje.')
  } else {
    console.error(e)
  }
  process.exit(1)
}
