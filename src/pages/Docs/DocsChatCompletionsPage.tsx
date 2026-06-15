import { Code2 } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { EndpointCard } from "../../components/docs/EndpointCard";
import { ParamTable } from "../../components/docs/ParamTable";
import { DocsCodeBlock } from "../../components/docs/DocsCodeBlock";

const toc = [
  { id: "endpoint", title: "Endpoint", level: 2 },
  { id: "parameters", title: "Parameters", level: 2 },
  { id: "request", title: "Request example", level: 2 },
  { id: "response", title: "Response example", level: 2 },
];

export function DocsChatCompletionsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Chat Completions"
        description="Endpoint kompatibel OpenAI utama yang melayani semua query model bahasa dan sistem pesan alias."
        icon={Code2}
      />

      <DocSection id="endpoint" title="Endpoint">
        <EndpointCard
          method="POST"
          path="/v1/chat/completions"
          description="Membuat respon model chat untuk balasan yang diusulkan."
          authRequired={true}
        />
      </DocSection>

      <DocSection id="parameters" title="Parameters">
        <ParamTable
          params={[
            {
              name: "model",
              type: "string",
              required: true,
              description: "Nama Model Alias (contoh: free/fast) atau direct model provider bila didukung pada plan Anda."
            },
            {
              name: "messages",
              type: "array",
              required: true,
              description: "Daftar object pesan sesuai format GPT ({role, content})."
            },
            {
              name: "temperature",
              type: "number",
              required: false,
              description: "Tingkat acak respon (0.0 ke 2.0). 0.7 umumnya pas."
            },
            {
              name: "stream",
              type: "boolean",
              required: false,
              description: "Keluarkan respon dalam format Server-Sent Events (SSE) berurut per token."
            },
            {
              name: "max_tokens",
              type: "integer",
              required: false,
              description: "Batas kelola dari completion maksimal yang akan dikeluarkan."
            }
          ]}
        />
      </DocSection>

      <DocSection id="request" title="Request example">
        <DocsCodeBlock 
          language="json"
          code={`{
  "model": "free/fast",
  "messages": [
    {
      "role": "system",
      "content": "Kamu adalah assistant berbahasa Indonesia."
    },
    {
      "role": "user",
      "content": "Buatkan 5 ide konten untuk SaaS."
    }
  ],
  "temperature": 0.7
}`}
        />
      </DocSection>

      <DocSection id="response" title="Response example">
        <DocsCodeBlock 
          language="json"
          code={`{
  "id": "chatcmpl_mock_123",
  "object": "chat.completion",
  "model": "free/fast",
  "provider": "groq",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Berikut 5 ide konten..."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 128,
    "total_tokens": 170
  }
}`}
        />
      </DocSection>

    </DocsShell>
  );
}
