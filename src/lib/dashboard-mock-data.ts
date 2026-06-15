export const activeProject = {
  id: "proj_1",
  name: "Webuildy AI",
  environments: 2,
};

export const providers = [
  { id: "prv_1", name: "Groq", type: "Native", status: "Connected", lastChecked: "1m ago" },
  { id: "prv_2", name: "OpenRouter", type: "Router", status: "Connected", lastChecked: "5m ago" },
  { id: "prv_3", name: "Gemini", type: "Native", status: "Not Connected", lastChecked: "-" },
  { id: "prv_4", name: "Ollama", type: "Local", status: "Local Ready", lastChecked: "Online" },
  { id: "prv_5", name: "DeepSeek", type: "Router", status: "Available", lastChecked: "-" },
];

export const recentLogs = [
  { id: "log_1", status: "Success", code: 200, endpoint: "POST /v1/chat/completions", alias: "free/fast", provider: "Groq", project: "Webuildy AI", time: "1m ago", latency: "420ms", result: "Response completed successfully" },
  { id: "log_2", status: "Success", code: 200, endpoint: "POST /v1/chat/completions", alias: "free/code", provider: "OpenRouter", project: "Webuildy AI", time: "15m ago", latency: "630ms", result: "Routed successfully to fallback provider" },
  { id: "log_3", status: "Warning", code: 200, endpoint: "POST /v1/chat/completions", alias: "free/smart", provider: "Gemini", project: "Webuildy AI", time: "30m ago", latency: "1200ms", result: "Fallback triggered" },
  { id: "log_4", status: "Error", code: 429, endpoint: "POST /v1/chat/completions", alias: "free/fast", provider: "Groq", project: "Webuildy AI", time: "1h ago", latency: "190ms", result: "429 rate limit exceeded", error: { code: "rate_limit_exceeded", provider: "Groq", retry_after: "42s", message: "Provider Groq sedang terkena rate limit. Request ini gagal karena batas request atau token pada akun provider sudah tercapai. Jika fallback diaktifkan, kamu bisa route ke provider lain." } },
  { id: "log_5", status: "Error", code: 401, endpoint: "POST /v1/models", alias: "-", provider: "-", project: "Webuildy AI", time: "2h ago", latency: "45ms", result: "Invalid gateway key", error: { code: "invalid_gateway_key", message: "Kunci gateway tidak valid atau sudah direvoke." } },
];

export const apiKeys = [
  { id: "key_1", name: "Production Key", prefix: "tin_live_••••••••••", env: "Production", created: "Jan 12", lastUsed: "1m ago", status: "Active" },
  { id: "key_2", name: "Staging Key", prefix: "tin_test_••••••••••", env: "Testing", created: "Feb 03", lastUsed: "2h ago", status: "Active" },
  { id: "key_3", name: "Playground Key", prefix: "tin_test_••••••••••", env: "Testing", created: "Mar 15", lastUsed: "Never", status: "Revoked" },
];

export const projects = [
  { id: "proj_1", name: "Webuildy AI", envs: 2, providers: 3, aliases: 4, keys: 2, activity: "1m ago", volume: "1.2k/mo", status: "Active" },
  { id: "proj_2", name: "Portfolio Bot", envs: 1, providers: 1, aliases: 1, keys: 1, activity: "2d ago", volume: "45/mo", status: "Active" },
  { id: "proj_3", name: "Internal Support", envs: 1, providers: 2, aliases: 2, keys: 1, activity: "5h ago", volume: "350/mo", status: "Active" },
  { id: "proj_4", name: "Client Demo", envs: 1, providers: 1, aliases: 1, keys: 0, activity: "Never", volume: "0/mo", status: "Inactive" },
];

export const stats = {
  totalRequests: "1,248",
  successRate: "97.2%",
  avgLatency: "512ms",
  activeProviders: 2,
  rateLimitErrors: 3,
};
