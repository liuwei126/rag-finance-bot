import './AgentLayout.css'
import type { AgentRun, AgentTool } from '../types'

interface AgentLayoutProps {
  tools: AgentTool[]
  run: AgentRun
}

export function AgentLayout({ tools, run }: AgentLayoutProps) {
  const activeState = run.states[run.states.length - 1]

  return (
    <div className="agent-layout">
      <aside className="agent-sidebar">
        <h1 className="agent-title">AI Agent Dashboard</h1>
        <p className="agent-subtitle">
          前端可视化一个具备 <strong>Planner / Tool / State</strong> 的 AI Agent。
        </p>

        <section className="agent-section">
          <h2 className="agent-section-title">当前任务</h2>
          <div className="agent-query">
            <span className="agent-query-label">User</span>
            <p>{run.input.query}</p>
          </div>
        </section>

        <section className="agent-section">
          <h2 className="agent-section-title">工具集合 (Tools)</h2>
          <ul className="agent-tool-list">
            {tools.map((tool) => {
              const isActive = activeState?.activeToolId === tool.id
              return (
                <li
                  key={tool.id}
                  className={`agent-tool-item ${isActive ? 'agent-tool-item--active' : ''}`}
                >
                  <div className="agent-tool-header">
                    <span className="agent-tool-name">{tool.name}</span>
                    <span className="agent-tool-type">{tool.type}</span>
                  </div>
                  <p className="agent-tool-desc">{tool.description}</p>
                </li>
              )
            })}
          </ul>
        </section>
      </aside>

      <main className="agent-main">
        <section className="agent-section">
          <h2 className="agent-section-title">Planner 规划步骤</h2>
          <ol className="agent-planner-steps">
            {activeState?.plannerSteps.map((step) => (
              <li key={step.id} className="agent-planner-step">
                <div className="agent-planner-step-header">
                  <span className="agent-planner-step-title">{step.title}</span>
                  <span className={`agent-badge agent-badge--${step.status}`}>
                    {step.status === 'pending' && '待执行'}
                    {step.status === 'running' && '执行中'}
                    {step.status === 'done' && '已完成'}
                    {step.status === 'error' && '错误'}
                  </span>
                </div>
                <p className="agent-planner-step-detail">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="agent-grid">
          <div className="agent-card">
            <h2 className="agent-section-title">State 记忆与上下文</h2>
            <p className="agent-state-summary">{activeState?.summary}</p>
            <ul className="agent-memory-list">
              {activeState?.memoryNotes.map((note, index) => (
                <li key={index} className="agent-memory-item">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="agent-card">
            <h2 className="agent-section-title">对话与 Tool 调用轨迹</h2>
            <div className="agent-log-list">
              {run.logs.map((log) => (
                <div key={log.id} className={`agent-log-item agent-log-item--${log.from}`}>
                  <div className="agent-log-meta">
                    <span className="agent-log-from">
                      {log.from === 'user' && 'User'}
                      {log.from === 'agent' && 'Agent'}
                      {log.from === 'tool' && 'Tool'}
                    </span>
                    {log.meta?.toolId && <span className="agent-log-tool">#{log.meta.toolId}</span>}
                    {log.meta?.plannerStepId && (
                      <span className="agent-log-step">step: {log.meta.plannerStepId}</span>
                    )}
                  </div>
                  <p className="agent-log-content">{log.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

