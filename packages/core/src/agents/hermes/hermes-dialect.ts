import type { AcpDialect } from '../acp/acp-dialect'

// Hermes speaks standard ACP: its modes are its edit-approval policies, its models and reasoning
// levels ride in the session's configOptions, and its approvals arrive as standard permission
// requests. It has no plan mode, so read-only stages run in ask with Antumi denying file writes.
export const hermesDialect: AcpDialect = {
  name: 'Hermes Agent',
  idPrefix: 'hermes',
  modes: { ask: 'default', acceptEdits: 'accept_edits', auto: 'dont_ask' },
  readOnlyMode: 'ask',
  authMethod: 'custom'
}
