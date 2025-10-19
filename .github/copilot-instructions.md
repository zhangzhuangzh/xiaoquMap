# Copilot Instructions for xiaoquMap

## 项目架构概览
- 本项目为微信小程序云开发示例，包含前端（`miniprogram/`）和云函数（`cloudfunctions/`）两大部分。
- 前端通过 `wx.cloud.callFunction` 与云函数进行交互，实现数据库、文件存储、AI能力等功能。
- 云函数 `quickstartFunctions` 统一处理多种后端操作（如获取 OpenId、生成二维码、CRUD 数据等），通过 `event.type` 分发。

## 关键目录与文件
- `miniprogram/`：小程序前端代码，页面逻辑、组件、样式等。
  - `pages/index/`：功能入口页面，展示各类云开发能力。
  - `pages/example/`：具体功能演示页面，包含数据库操作、AI对话等。
  - `components/agent-ui/`（如有）：AI agent UI 组件集成示例。
- `cloudfunctions/quickstartFunctions/`：云函数主目录，所有后端逻辑集中于 `index.js`，通过 `event.type` 路由。

## 开发者工作流
- 云函数需在微信开发者工具中右键 `cloudfunctions/quickstartFunctions` 目录，选择“上传并部署-云端安装依赖”。否则前端调用会报错。
- 前端页面通过 `wx.cloud.callFunction` 调用云函数，需确保 `miniprogram/app.js` 中 `env` 参数配置正确。
- 数据库集合需先创建，可通过页面触发或直接调用 `createCollection`。
- 常见云函数类型：`getOpenId`、`getMiniProgramCode`、`createCollection`、`selectRecord`、`updateRecord`、`insertRecord`、`deleteRecord`。

## 项目约定与模式
- 云函数采用“事件分发”模式，所有操作通过 `event.type` 路由到对应方法，便于扩展和维护。
- 数据库集合名为 `sales`，数据结构包含 `region`、`city`、`sales` 字段。
- 错误处理：云函数 catch 到集合已存在等业务错误时，返回 success，避免前端异常。
- AI agent 能力通过组件和配置集成，详见 `modelConfig`、`agentConfig` 示例。

## 外部依赖与集成
- 云函数依赖 `wx-server-sdk`。
- AI agent UI 组件可参考 [TencentCloudBase/cloudbase-agent-ui](https://gitee.com/TencentCloudBase/cloudbase-agent-ui/tree/main/apps/miniprogram-agent-ui/miniprogram/components/agent-ui)。

## 示例调用
```js
wx.cloud.callFunction({
  name: 'quickstartFunctions',
  data: { type: 'getOpenId' }
}).then(resp => console.log(resp))
```

## 常见问题排查
- 云环境未找到：检查 `env` 参数是否正确。
- 云函数未上传：需在开发者工具中上传并部署。
- 数据库集合未创建：需先调用 `createCollection`。

---
如需补充特殊约定或自定义 agent 行为，请在本文件继续补充说明。
