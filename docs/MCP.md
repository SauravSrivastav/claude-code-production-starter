# MCP Setup

The committed `.mcp.json` intentionally starts empty. Add only MCP servers the
whole team should use, and reference credentials through environment variables.

Examples:

```bash
claude mcp add --transport http --scope project context7 https://mcp.context7.com/mcp
claude mcp add --transport http --scope project stripe https://mcp.stripe.com
claude mcp list
```

Rules:

- Never commit tokens or credentials.
- Prefer OAuth or environment-variable expansion.
- Review every project-scoped server before approving it.
- Give subagents only the MCP servers required for their task.
