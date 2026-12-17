/** Bundle the browser half into the single ModuleLoader file DSH expects. */

import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, rmSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const entry = resolve(root, 'src/client/index.js')
const output = resolve(root, 'lib/client.js')
const temporary = resolve(root, 'lib/_bundle.tmp.cjs')

/**
 * The esbuild JavaScript API starts its service with piped stdio, which some
 * confined Windows workspaces reject with EPERM. Running the native binary
 * directly with inherited stdio works in those environments and produces the
 * same bundle. Locate whichever platform package npm installed.
 */
function findEsbuildBinary() {
  const scope = resolve(root, 'node_modules/@esbuild')
  if (existsSync(scope)) {
    for (const directory of readdirSync(scope)) {
      const local = resolve(scope, directory)
      for (const candidate of ['esbuild.exe', 'bin/esbuild', 'esbuild']) {
        const binary = resolve(local, candidate)
        if (existsSync(binary)) return binary
      }
    }
  }
  throw new Error('esbuild native binary not found. Run npm install in the plugin directory first.')
}

const binary = findEsbuildBinary()
const result = spawnSync(binary, [
  entry,
  '--bundle',
  '--format=cjs',
  '--platform=browser',
  '--target=chrome120',
  '--external:react',
  '--charset=utf8',
  '--legal-comments=none',
  `--outfile=${temporary}`,
], { cwd: root, stdio: 'inherit' })
if (result.error) throw result.error
if (result.status !== 0) process.exit(result.status ?? 1)

const bundle = await readFile(temporary, 'utf8')
rmSync(temporary, { force: true })
const indented = bundle.split('\n').map((line) => (line === '' ? line : `    ${line}`)).join('\n')
const wrapped = [
  'window.__ModuleLoader__.load({',
  '  id: "dsh-wallpaper",',
  '  factory(require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  indented,
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')

await mkdir(dirname(output), { recursive: true })
await writeFile(output, wrapped, 'utf8')
console.log(`built ${output} (${Buffer.byteLength(wrapped, 'utf8')} bytes)`)
