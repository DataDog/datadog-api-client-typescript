/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OpenAIComplianceAgentConsoleIntegrationDataflowRequest } from "./OpenAIComplianceAgentConsoleIntegrationDataflowRequest";
import { OpenAIComplianceAppAuthLogsIntegrationDataflowRequest } from "./OpenAIComplianceAppAuthLogsIntegrationDataflowRequest";
import { OpenAIComplianceAppLogsIntegrationDataflowRequest } from "./OpenAIComplianceAppLogsIntegrationDataflowRequest";
import { OpenAIComplianceAuditLogsIntegrationDataflowRequest } from "./OpenAIComplianceAuditLogsIntegrationDataflowRequest";
import { OpenAIComplianceAuthLogsIntegrationDataflowRequest } from "./OpenAIComplianceAuthLogsIntegrationDataflowRequest";
import { OpenAIComplianceCodexLogsIntegrationDataflowRequest } from "./OpenAIComplianceCodexLogsIntegrationDataflowRequest";
import { OpenAIComplianceCodexSecurityLogsIntegrationDataflowRequest } from "./OpenAIComplianceCodexSecurityLogsIntegrationDataflowRequest";
import { OpenAIComplianceConversationMessagesIntegrationDataflowRequest } from "./OpenAIComplianceConversationMessagesIntegrationDataflowRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data Datadog collects from OpenAI Compliance, keyed by dataflow ID. Each dataflow turns on a distinct type of collection. Set `enabled` to start or stop a dataflow. Every dataflow defaults to `false` when the account is created. On update, omitted fields keep their current values. Every dataflow requires a ChatGPT Enterprise or Edu workspace. If the workspace's Compliance API IP allowlist has entries, it must include the Datadog Webhooks IP ranges. If you enable a dataflow without these, Datadog stores the setting but collects no data. Logs older than 18 hours are not imported.
 */
export class OpenAIComplianceIntegrationDataflowsRequest {
  /**
   * ChatGPT conversation messages, shown in Agent Console. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAgentConsole"?: OpenAIComplianceAgentConsoleIntegrationDataflowRequest;
  /**
   * Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAppAuthLogs"?: OpenAIComplianceAppAuthLogsIntegrationDataflowRequest;
  /**
   * Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAppLogs"?: OpenAIComplianceAppLogsIntegrationDataflowRequest;
  /**
   * Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAuditLogs"?: OpenAIComplianceAuditLogsIntegrationDataflowRequest;
  /**
   * User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAuthLogs"?: OpenAIComplianceAuthLogsIntegrationDataflowRequest;
  /**
   * Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceCodexLogs"?: OpenAIComplianceCodexLogsIntegrationDataflowRequest;
  /**
   * Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceCodexSecurityLogs"?: OpenAIComplianceCodexSecurityLogsIntegrationDataflowRequest;
  /**
   * User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceConversationMessages"?: OpenAIComplianceConversationMessagesIntegrationDataflowRequest;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    openaiComplianceAgentConsole: {
      baseName: "openai-compliance-agent-console",
      type: "OpenAIComplianceAgentConsoleIntegrationDataflowRequest",
    },
    openaiComplianceAppAuthLogs: {
      baseName: "openai-compliance-app-auth-logs",
      type: "OpenAIComplianceAppAuthLogsIntegrationDataflowRequest",
    },
    openaiComplianceAppLogs: {
      baseName: "openai-compliance-app-logs",
      type: "OpenAIComplianceAppLogsIntegrationDataflowRequest",
    },
    openaiComplianceAuditLogs: {
      baseName: "openai-compliance-audit-logs",
      type: "OpenAIComplianceAuditLogsIntegrationDataflowRequest",
    },
    openaiComplianceAuthLogs: {
      baseName: "openai-compliance-auth-logs",
      type: "OpenAIComplianceAuthLogsIntegrationDataflowRequest",
    },
    openaiComplianceCodexLogs: {
      baseName: "openai-compliance-codex-logs",
      type: "OpenAIComplianceCodexLogsIntegrationDataflowRequest",
    },
    openaiComplianceCodexSecurityLogs: {
      baseName: "openai-compliance-codex-security-logs",
      type: "OpenAIComplianceCodexSecurityLogsIntegrationDataflowRequest",
    },
    openaiComplianceConversationMessages: {
      baseName: "openai-compliance-conversation-messages",
      type: "OpenAIComplianceConversationMessagesIntegrationDataflowRequest",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIComplianceIntegrationDataflowsRequest.attributeTypeMap;
  }

  public constructor() {}
}
