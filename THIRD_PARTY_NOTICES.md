<div align="center">

# Third-Party Notices / 第三方声明

[English](#english) | [中文](#中文)

</div>

---

# English

> The structure and parts of the wording in this file are adapted from the `THIRD_PARTY_NOTICES.md` of the author's SFL project. Some portions of the original notice were copied from and modified based on [**Deepseek Harness**](https://github.com/deepseek-ai/deepseek-harness/blob/master/THIRD_PARTY_NOTICES.md), which is licensed under the `MIT License`.
>
> The copyright notice and full license text of Deepseek Harness are provided in the file linked in the ["Referenced Projects"](#referenced-projects) section below.

This project is licensed under the [Apache License 2.0](LICENSE.txt). It uses third-party software and resources listed below. Each component remains subject to its respective license. Nothing in this file changes those license terms.

This file records third-party software and resources used by this project, together with their respective license information. It is maintained manually and should be updated whenever dependencies are added, removed, upgraded, or otherwise changed.

## Dependencies

| Component     | Version              | Source                                                                             | License                                                            |
| ------------- | -------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Vue.js        | See `pnpm-lock.yaml` | [github.com/vuejs/core](https://github.com/vuejs/core)                             | [MIT](licenses/VUE_LICENSE.txt)                                    |
| Vite          | See `pnpm-lock.yaml` | [github.com/vitejs/vite](https://github.com/vitejs/vite)                           | [MIT](licenses/VITE_LICENSE.txt)                                   |
| Tailwind CSS  | See `pnpm-lock.yaml` | [github.com/tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | [MIT](licenses/TAILWIND_LICENSE.txt)                               |
| `@lucide/vue` | See `pnpm-lock.yaml` | [github.com/lucide-icons/lucide](https://github.com/lucide-icons/lucide)           | [ISC and MIT (Feather-derived icons)](licenses/LUCIDE_LICENSE.txt) |

## Development Tools

The following tools are used during development or build processes. They may not be included in the distributed runtime.

| Component  | Version                   | Source                                                                     | License                                               |
| ---------- | ------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------- |
| shadcn-vue | See project configuration | [github.com/unovue/shadcn-vue](https://github.com/unovue/shadcn-vue)       | [MIT](licenses/SHADCN_VUE_LICENSE.txt)                |
| TypeScript | See `pnpm-lock.yaml`      | [github.com/microsoft/TypeScript](https://github.com/microsoft/TypeScript) | [Apache License 2.0](licenses/TYPESCRIPT_LICENSE.txt) |
| ESLint     | See `pnpm-lock.yaml`      | [github.com/eslint/eslint](https://github.com/eslint/eslint)               | [MIT](licenses/ESLINT_LICENSE.txt)                    |
| Prettier   | See `pnpm-lock.yaml`      | [github.com/prettier/prettier](https://github.com/prettier/prettier)       | [MIT](licenses/PRETTIER_LICENSE.txt)                  |

## Referenced Projects

Parts of the wording in this file originate from the project below. Its copyright notice and license text are provided in the linked file.

| Project          | Source                                                                                     | Referenced From                                                                                              | License                                      |
| ---------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| Deepseek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | [THIRD_PARTY_NOTICES.md](https://github.com/deepseek-ai/deepseek-harness/blob/master/THIRD_PARTY_NOTICES.md) | [MIT](licenses/DEEPSEEK_HARNESS_LICENSE.txt) |

---

# 中文

> 本文件的结构及部分文字改编自作者的 SFL 项目中的 `THIRD_PARTY_NOTICES.md`。其中部分原始文字复制自 [Deepseek Harness](https://github.com/deepseek-ai/deepseek-harness/blob/master/THIRD_PARTY_NOTICES.md)，并作了修改。该项目采用 `MIT License`。
>
> Deepseek Harness 的版权声明和许可证全文见下方[“参考项目”](#参考项目)一节所链接的文件。

本项目以 [Apache License 2.0](LICENSE.txt) 授权。本项目使用了下列第三方软件及资源。各组件仍适用其各自的许可证，本文件不改变这些许可证条款。

本文件列出了本项目使用的第三方软件及资源，以及相应的许可证信息。本文件由人工维护；新增、移除、升级或以其他方式变更依赖项时，应同步更新本文件。

## 依赖项

| 组件          | 版本                | 来源                                                                               | 许可证                                                           |
| ------------- | ------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Vue.js        | 见 `pnpm-lock.yaml` | [github.com/vuejs/core](https://github.com/vuejs/core)                             | [MIT](licenses/VUE_LICENSE.txt)                                  |
| Vite          | 见 `pnpm-lock.yaml` | [github.com/vitejs/vite](https://github.com/vitejs/vite)                           | [MIT](licenses/VITE_LICENSE.txt)                                 |
| Tailwind CSS  | 见 `pnpm-lock.yaml` | [github.com/tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | [MIT](licenses/TAILWIND_LICENSE.txt)                             |
| `@lucide/vue` | 见 `pnpm-lock.yaml` | [github.com/lucide-icons/lucide](https://github.com/lucide-icons/lucide)           | [ISC 和 MIT（源自 Feather 的图标）](licenses/LUCIDE_LICENSE.txt) |

## 开发工具

以下工具用于开发或构建过程，通常不会作为运行时依赖随项目分发。

| 组件       | 版本                | 来源                                                                       | 许可证                                                |
| ---------- | ------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------- |
| shadcn-vue | 见项目配置          | [github.com/unovue/shadcn-vue](https://github.com/unovue/shadcn-vue)       | [MIT](licenses/SHADCN_VUE_LICENSE.txt)                |
| TypeScript | 见 `pnpm-lock.yaml` | [github.com/microsoft/TypeScript](https://github.com/microsoft/TypeScript) | [Apache License 2.0](licenses/TYPESCRIPT_LICENSE.txt) |
| ESLint     | 见 `pnpm-lock.yaml` | [github.com/eslint/eslint](https://github.com/eslint/eslint)               | [MIT](licenses/ESLINT_LICENSE.txt)                    |
| Prettier   | 见 `pnpm-lock.yaml` | [github.com/prettier/prettier](https://github.com/prettier/prettier)       | [MIT](licenses/PRETTIER_LICENSE.txt)                  |

## 参考项目

本文件的部分文字来源于下列项目。其版权声明和许可证文本见所链接的文件。

| 项目             | 来源                                                                                       | 参考内容                                                                                                     | 许可证                                       |
| ---------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| Deepseek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | [THIRD_PARTY_NOTICES.md](https://github.com/deepseek-ai/deepseek-harness/blob/master/THIRD_PARTY_NOTICES.md) | [MIT](licenses/DEEPSEEK_HARNESS_LICENSE.txt) |
