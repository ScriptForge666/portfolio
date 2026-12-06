import { exec } from 'node:child_process'
import { promisify } from 'node:util'
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

const execAsync = promisify(exec)

async function main() {
  // 获取依赖信息
  const { stdout: stdoutProd } = await execAsync('pnpm licenses list --prod --json')
  const dataProd: Record<string, PreLicensePackage[]> = JSON.parse(stdoutProd)

  const { stdout: stdoutDev } = await execAsync('pnpm licenses list --dev --json')
  const dataDev: Record<string, PreLicensePackage[]> = JSON.parse(stdoutDev)

  // 读取模板
  const template = await readFile('./THIRD_PARTY_NOTICES_TEMPLATE.md', 'utf8')

  // 检查占位符

  const requiredMarkers = [
    'DEPENDENCIES_EN',
    'DEPENDENCIES_ZH',
    'DEV_DEPENDENCIES_EN',
    'DEV_DEPENDENCIES_ZH',
  ]

  for (const marker of requiredMarkers) {
    if (!template.includes(`<!-- ${marker} -->`)) {
      throw new Error(`模板中缺少占位符：${marker}`)
    }
  }

  // 生成依赖数组
  const dependencies: LicensePackage[] = []
  const devDependencies: LicensePackage[] = []

  for (const [, packages] of Object.entries(dataProd)) {
    for (const pkg of packages) {
      await addDependencyToArray(dependencies, pkg)
    }
  }

  for (const [, packages] of Object.entries(dataDev)) {
    for (const pkg of packages) {
      await addDependencyToArray(devDependencies, pkg)
    }
  }

  console.log('dependencies:', dependencies)
  console.log('devDependencies:', devDependencies)

  // 输出文件
  await writeFile('./THIRD-PARTY-NOTICES.md', template, 'utf8')
}

async function addDependencyToArray(
  dependencies: LicensePackage[],
  prePkg: PreLicensePackage,
): Promise<void> {
  // TODO: 处理依赖项
  const pkg: LicensePackage = {
    name: prePkg.name,
    versions: prePkg.versions,
    license: prePkg.license,
    licensePath: null,
    homepage: prePkg.homepage,
  }

  const licenseRegex = /^(?:LICEN[CS]E|COPYING)(?:[._-].*)?$/i

  if (licenseRegex.test(pkg.license)) {
    for (const path of prePkg.paths) {
      const files = await readdir(path)

      const licenseFile = files.find((file) => licenseRegex.test(file))

      if (licenseFile) {
        pkg.licensePath = join(path, licenseFile)
        break
      }
    }
  }
  dependencies.push(pkg)
}

interface PreLicensePackage {
  name: string
  versions: string[]
  paths: string[]
  license: string
  homepage: string
  description?: string
}

interface LicensePackage {
  name: string
  versions: string[]
  license: string
  licensePath: string | null
  homepage: string
}

main().catch((error: unknown) => {
  console.error('执行失败:', error)
  process.exitCode = 1
})
