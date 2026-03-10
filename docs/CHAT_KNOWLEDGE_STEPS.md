# 消费金融知识库聊天界面 — 实现步骤

本文档说明如何将聊天界面改为**浅色风格**，并接入**消费金融公司内部知识库**（公司制度、消费金融业务、国家政策）的完整步骤。

---

## 一、整体目标

1. **浅色风格**：对话框、背景、输入区统一为浅色主题（白/灰/蓝系）。
2. **知识库**：内置三类知识——公司制度、消费金融业务、国家政策。
3. **问答逻辑**：用户输入关键词后，从知识库匹配相关内容并返回 Markdown 格式回复。

---

## 二、实现步骤

### 步骤 1：搭建知识库数据结构

**位置**：`src/chat/knowledgeBase.ts`

- 定义知识库类型：
  - `KnowledgeCategory`：`'company' | 'business' | 'policy'`（公司制度 / 消费金融业务 / 国家政策）。
  - `KnowledgeEntry`：`id`、`category`、`title`、`content`、`keywords`。
- 维护常量 `KNOWLEDGE_CATEGORIES`，用于把 category 映射为中文展示名。
- 在 `KNOWLEDGE_BASE` 数组中录入知识条目，每条包含：
  - 分类、标题、正文内容（支持 Markdown）、关键词列表（用于检索）。

**公司制度示例**：员工行为规范、授信审批权限与流程、客户投诉处理规定等。  
**消费金融业务示例**：个人消费贷款产品说明、贷前风控与反欺诈、催收与逾期管理。  
**国家政策示例**：消费金融公司试点管理办法、个人贷款利率与信息披露、个人信息保护与数据安全。

---

### 步骤 2：实现知识库检索函数

**位置**：`src/chat/knowledgeBase.ts` 中的 `searchKnowledge(query: string)`

- 对用户输入 `query` 做 trim、转小写。
- 遍历 `KNOWLEDGE_BASE`，匹配逻辑：
  - 任一 `keywords` 包含在 query 中；
  - 或 `title` / `content` 包含 query。
- 去重（按 `id`），最多返回 N 条（如 5 条），避免回复过长。

生产环境可将此处替换为向量检索、全文检索等。

---

### 步骤 3：在 Chat 中接入知识库回复

**位置**：`src/chat/Chat.tsx`

- 引入 `searchKnowledge`、`KNOWLEDGE_CATEGORIES`。
- 新增 `buildReplyFromKnowledge(userText: string): string`：
  - 调用 `searchKnowledge(userText)`。
  - 若无结果：返回友好提示，并列出可查询的关键词类型（公司制度 / 业务 / 政策）。
  - 若有结果：按条拼接为 Markdown（标题、分类、正文），并加一句“以上内容来源于公司内部知识库”的免责说明。
- 在 `handleSend` 中，用 `buildReplyFromKnowledge(text)` 生成助手回复内容，替代原有固定模拟回复。

---

### 步骤 4：将界面改为浅色风格

**涉及文件**：`Chat.tsx`、`MessageList.tsx`、`ChatInput.tsx`、`src/index.css`。

- **Chat.tsx**
  - 根容器：`bg-slate-50`、`text-slate-800`。
  - 顶栏：`bg-white`、`border-slate-200`、`shadow-sm`，标题与副标题（公司制度·业务·政策）使用 `text-slate-800` / `text-slate-500`。

- **MessageList.tsx**
  - 列表区域：`bg-slate-50`。
  - 用户消息：保持右对齐，头像可用 `bg-emerald-500`。
  - 助手消息气泡：`bg-white`、`border-slate-200`、`shadow-sm`、`rounded-2xl`；头像 `bg-sky-500`。
  - 空状态、加载中：使用 `text-slate-500`、`bg-sky-400` 等浅色系。

- **ChatInput.tsx**
  - 底部区域：`bg-white`、`border-slate-200`，可选顶部浅阴影。
  - 输入框容器：`border-slate-300`、`bg-slate-50`，聚焦时 `border-sky-400`、`ring-sky-400/20`。
  - 发送按钮：`bg-sky-500`，hover `bg-sky-600`；占位符提示可写“输入问题，如：审批流程、消费贷款、利率规定…”。

- **index.css**
  - `body` 背景：浅灰（如 `rgb(248 250 252)`）。
  - `.message-content` 改为浅色主题：`code` / `pre` 用浅灰背景、深色字；`blockquote` 左边框用蓝色（如 `rgb(14 165 233)`）；`a`、`strong` 等使用深灰/蓝色，保证对比度。

---

### 步骤 5：统一文案与入口

- 标题改为「消费金融知识库助手」，副标题为「公司制度 · 消费金融业务 · 国家政策」。
- 空状态提示：说明可咨询上述三类问题，并提示“在下方输入关键词，按 Enter 发送”。
- 确保 `App.tsx` 入口仍渲染 `Chat` 组件。

---

### 步骤 6：验证与扩展

- **验证**：输入“审批”“投诉”“消费贷款”“风控”“利率”“个人信息”等关键词，检查是否命中对应知识条并返回浅色样式、Markdown 渲染正常。
- **扩展**：
  - 知识条目的增删改：仅维护 `KNOWLEDGE_BASE` 与关键词。
  - 更换为真实 API：在 `Chat.tsx` 的 `handleSend` 中调用后端接口，将接口返回内容作为助手消息；若后端支持，可保留 `searchKnowledge` 作为前端兜底或预检。
  - 若需更强检索：将 `searchKnowledge` 改为调用向量检索/全文检索引擎。

---

## 三、知识库分类与关键词速查

| 分类       | 说明           | 示例关键词                     |
|------------|----------------|--------------------------------|
| 公司制度   | 内部规章与流程 | 行为规范、审批、投诉、合规     |
| 消费金融业务 | 产品与运营     | 消费贷款、风控、催收、逾期     |
| 国家政策   | 监管与法律     | 监管、利率、个人信息、试点办法 |

---

## 四、文件结构一览

```
src/
├── chat/
│   ├── types.ts              # 消息类型
│   ├── knowledgeBase.ts      # 知识库数据 + searchKnowledge
│   ├── Chat.tsx              # 容器：状态 + 知识库回复逻辑 + 浅色布局
│   └── components/
│       ├── MessageList.tsx   # 消息列表（浅色气泡、Markdown）
│       └── ChatInput.tsx     # 输入框（浅色样式）
├── index.css                 # 全局 + 浅色 Markdown 样式
└── App.tsx                   # 渲染 Chat
docs/
└── CHAT_KNOWLEDGE_STEPS.md   # 本文档
```

按以上步骤即可完成浅色风格对话框与消费金融公司内部知识库的接入与展示。
