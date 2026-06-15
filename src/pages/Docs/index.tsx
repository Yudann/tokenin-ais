import { Routes, Route, Navigate } from "react-router-dom";
import { DocsShell } from "../../components/docs/DocsShell";

// Import pages
import { DocsOverviewPage } from "./DocsOverviewPage";
import { DocsQuickstartNextJSPage } from "./DocsQuickstartNextJSPage";
import { DocsConceptsPage } from "./DocsConceptsPage";
import { DocsProjectsPage } from "./DocsProjectsPage";
import { DocsGatewayKeyPage } from "./DocsGatewayKeyPage";
import { DocsProviderConnectionsPage } from "./DocsProviderConnectionsPage";
import { DocsModelAliasPage } from "./DocsModelAliasPage";
import { DocsRoutingFallbackPage } from "./DocsRoutingFallbackPage";
import { DocsApiReferencePage } from "./DocsApiReferencePage";
import { DocsChatCompletionsPage } from "./DocsChatCompletionsPage";
import { DocsStreamingPage } from "./DocsStreamingPage";
import { DocsModelsPage } from "./DocsModelsPage";
import { DocsLimitsPage } from "./DocsLimitsPage";
import { DocsRateLimitsPage } from "./DocsRateLimitsPage";
import { DocsUsageLogsPage } from "./DocsUsageLogsPage";
import { DocsErrorHandlingPage } from "./DocsErrorHandlingPage";
import { DocsSecurityPage } from "./DocsSecurityPage";
import { DocsFaqPage } from "./DocsFaqPage";
import { DocsComingSoonPage } from "./DocsComingSoonPage"; // For unwritten pages

export default function DocsRouter() {
  return (
    <Routes>
      <Route path="/" element={<DocsOverviewPage />} />
      <Route path="/quickstart/nextjs" element={<DocsQuickstartNextJSPage />} />
      
      <Route path="/concepts" element={<DocsConceptsPage />} />
      <Route path="/projects" element={<DocsProjectsPage />} />
      <Route path="/gateway-api-key" element={<DocsGatewayKeyPage />} />
      <Route path="/provider-connections" element={<DocsProviderConnectionsPage />} />
      <Route path="/model-alias" element={<DocsModelAliasPage />} />
      <Route path="/routing-fallback" element={<DocsRoutingFallbackPage />} />
      
      <Route path="/api-reference" element={<DocsApiReferencePage />} />
      <Route path="/chat-completions" element={<DocsChatCompletionsPage />} />
      <Route path="/streaming" element={<DocsStreamingPage />} />
      <Route path="/models" element={<DocsModelsPage />} />
      
      <Route path="/limits" element={<DocsLimitsPage />} />
      <Route path="/rate-limits" element={<DocsRateLimitsPage />} />
      <Route path="/usage-logs-detail" element={<DocsUsageLogsPage />} />
      <Route path="/error-handling" element={<DocsErrorHandlingPage />} />
      
      <Route path="/security" element={<DocsSecurityPage />} />
      <Route path="/faq" element={<DocsFaqPage />} />
      
      {/* Fallback for other pages */}
      <Route path="*" element={<DocsComingSoonPage />} />
    </Routes>
  );
}
