import React from 'react';
import { Terminal, Database, Globe, Cpu, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AgentConsole({ logs }) {
  return (
    <div className="card agent-console-card">
      <div className="console-header">
        <Terminal size={18} strokeWidth={2} />
        <h3>Agent Reasoning Log</h3>
      </div>
      
      <div className="console-body">
        {logs.length === 0 ? (
          <div style={{ color: 'var(--text-subtle)', fontStyle: 'italic', textAlign: 'center', margin: 'auto 0', fontSize: '0.8rem' }}>
            Console idle. Configure options and click "Generate Quiz" to inspect agent telemetry.
          </div>
        ) : (
          <>
            {logs.map((log, index) => {
              let typeClass = '';
              let prefix = '[INFO]';
              let IconComponent = Terminal;

              if (log.type === 'search') {
                typeClass = 'search';
                prefix = '[WEB SEARCH]';
                IconComponent = Globe;
              } else if (log.type === 'chroma') {
                typeClass = 'chroma';
                prefix = '[CHROMADB RAG]';
                IconComponent = Database;
              } else if (log.type === 'llm') {
                typeClass = 'llm';
                prefix = '[LLM GENERATION]';
                IconComponent = Cpu;
              } else if (log.type === 'success') {
                typeClass = 'success';
                prefix = '[SUCCESS]';
                IconComponent = CheckCircle2;
              } else if (log.type === 'error') {
                typeClass = 'error';
                prefix = '[ERROR]';
                IconComponent = AlertCircle;
              }

              return (
                <div key={index} className={`console-log-entry ${typeClass}`}>
                  <div className="console-log-header">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <IconComponent size={12} /> {prefix} {log.timestamp}
                    </span>
                  </div>
                  <div className="console-log-text">{log.message}</div>
                  {log.details && (
                    <pre className="console-log-subtext">{log.details}</pre>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
