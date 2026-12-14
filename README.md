# AtelierAI
This is an Application for your style

## Environment variables (Vercel)

| Variable | Required | Purpose |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Yes | Claude API key, used only on the server. |
| `ANTHROPIC_MODEL` | No | Model to use. Defaults to `claude-sonnet-5`. |
| `ALLOWED_ORIGINS` | No | Comma-separated extra origins allowed to call `/api/*` (the app's own domain is always allowed). |
| `API4AI_KEY` | No | Switches virtual try-on from the free demo endpoint to the paid one. |

`/api/claude` only runs the app's own tasks (`analyze`, `item`, `outfits`, `chat`). The model, token limits and stylist prompts are set on the server, so the endpoint can't be used as a general Claude proxy.
