import type { AgentRun, AgentTool } from './types'

export const TOOLS: AgentTool[] = [
  {
    id: 'planner',
    name: 'Planner',
    type: 'memory',
    description: 'Breaks down the user goal into executable steps.',
  },
  {
    id: 'browser',
    name: 'Web Browser',
    type: 'browser',
    description: 'Searches the web and fetches external information.',
  },
  {
    id: 'code',
    name: 'Code Executor',
    type: 'code',
    description: 'Executes code snippets in a sandboxed environment.',
  },
  {
    id: 'vector-store',
    name: 'Vector Store',
    type: 'memory',
    description: 'Retrieves long-term memory relevant to the current task.',
  },
]

export const MOCK_RUN: AgentRun = {
  id: 'run-1',
  input: {
    id: 'input-1',
    query: '给我制定一个前端学习计划，帮助我三个月入门 React 和 TypeScript。',
    createdAt: new Date().toISOString(),
  },
  logs: [
    {
      id: 'log-1',
      timestamp: new Date().toISOString(),
      from: 'user',
      content:
        '目标：三个月入门 React + TypeScript，希望有每周学习安排，并配合一些小项目练习。',
    },
    {
      id: 'log-2',
      timestamp: new Date().toISOString(),
      from: 'agent',
      content: '已收到你的目标，我先为你拆解整体学习路径。',
      meta: { plannerStepId: 'step-1' },
    },
    {
      id: 'log-3',
      timestamp: new Date().toISOString(),
      from: 'tool',
      content: '使用向量数据库检索历史学习计划模板和最佳实践。',
      meta: { toolId: 'vector-store' },
    },
  ],
  states: [
    {
      id: 'state-1',
      timestamp: new Date().toISOString(),
      summary: '已分析用户目标，初步生成三大阶段的学习规划。',
      activeToolId: 'planner',
      memoryNotes: [
        '用户可以每周投入 10 小时左右。',
        '更偏向实战小项目练习，而不是纯理论。',
      ],
      plannerSteps: [
        {
          id: 'step-1',
          title: '理解目标与约束',
          detail: '分析用户时间投入、技术背景和具体目标。',
          status: 'done',
        },
        {
          id: 'step-2',
          title: '生成三个月学习阶段划分',
          detail: '基础、进阶、实战三个阶段，每阶段 4 周。',
          status: 'running',
        },
        {
          id: 'step-3',
          title: '为每个阶段设计小项目',
          detail: '结合 ToDo 应用 / Dashboard / 小型后台管理系统。',
          status: 'pending',
        },
      ],
    },
  ],
}

