/*
   Copyright 2026 ScriptForge666

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const entry = resolve(root, 'dist', 'index.html')

function log(message: string) {
  console.log(`[release] ${message}`)
}

// 命令均为脚本内的固定字符串，使用 shell 以兼容 Windows 下的 pnpm
function run(command: string) {
  log(`执行: ${command}`)

  const { error, status } = spawnSync(command, {
    cwd: root,
    stdio: 'inherit',
    shell: true,
  })

  if (error) throw error
  if (status !== 0) throw new Error(`命令失败 (退出码 ${status}): ${command}`)
}

function checkGitStatus() {
  const { error, status, stdout } = spawnSync('git', ['status', '--porcelain'], {
    cwd: root,
    encoding: 'utf8',
  })

  if (error || status !== 0) throw new Error('无法读取 Git 状态')

  if (stdout.trim()) {
    console.warn('[release] 警告: 存在未提交的更改，将部署当前本地代码')
  }
}

function main() {
  checkGitStatus()
  run('pnpm build')

  if (!existsSync(entry)) {
    throw new Error('未找到 dist/index.html，请检查 build.outDir 配置')
  }

  run('pnpm exec wrangler deploy')
  log('部署完成')
}

try {
  main()
} catch (error) {
  console.error(`[release] 错误: ${error instanceof Error ? error.message : error}`)
  process.exitCode = 1
}
