/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OpenAIComplianceAgentConsoleIntegrationDataflowResponse } from "./OpenAIComplianceAgentConsoleIntegrationDataflowResponse";
import { OpenAIComplianceAppAuthLogsIntegrationDataflowResponse } from "./OpenAIComplianceAppAuthLogsIntegrationDataflowResponse";
import { OpenAIComplianceAppLogsIntegrationDataflowResponse } from "./OpenAIComplianceAppLogsIntegrationDataflowResponse";
import { OpenAIComplianceAuditLogsIntegrationDataflowResponse } from "./OpenAIComplianceAuditLogsIntegrationDataflowResponse";
import { OpenAIComplianceAuthLogsIntegrationDataflowResponse } from "./OpenAIComplianceAuthLogsIntegrationDataflowResponse";
import { OpenAIComplianceCodexLogsIntegrationDataflowResponse } from "./OpenAIComplianceCodexLogsIntegrationDataflowResponse";
import { OpenAIComplianceCodexSecurityLogsIntegrationDataflowResponse } from "./OpenAIComplianceCodexSecurityLogsIntegrationDataflowResponse";
import { OpenAIComplianceConversationMessagesIntegrationDataflowResponse } from "./OpenAIComplianceConversationMessagesIntegrationDataflowResponse";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.
 */
export class OpenAIComplianceIntegrationDataflowsResponse {
  /**
   * ChatGPT conversation messages, shown in Agent Console. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAgentConsole"?: OpenAIComplianceAgentConsoleIntegrationDataflowResponse;
  /**
   * Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAppAuthLogs"?: OpenAIComplianceAppAuthLogsIntegrationDataflowResponse;
  /**
   * Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAppLogs"?: OpenAIComplianceAppLogsIntegrationDataflowResponse;
  /**
   * Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAuditLogs"?: OpenAIComplianceAuditLogsIntegrationDataflowResponse;
  /**
   * User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceAuthLogs"?: OpenAIComplianceAuthLogsIntegrationDataflowResponse;
  /**
   * Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceCodexLogs"?: OpenAIComplianceCodexLogsIntegrationDataflowResponse;
  /**
   * Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceCodexSecurityLogs"?: OpenAIComplianceCodexSecurityLogsIntegrationDataflowResponse;
  /**
   * User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.
   */
  "openaiComplianceConversationMessages"?: OpenAIComplianceConversationMessagesIntegrationDataflowResponse;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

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
      type: "OpenAIComplianceAgentConsoleIntegrationDataflowResponse",
    },
    openaiComplianceAppAuthLogs: {
      baseName: "openai-compliance-app-auth-logs",
      type: "OpenAIComplianceAppAuthLogsIntegrationDataflowResponse",
    },
    openaiComplianceAppLogs: {
      baseName: "openai-compliance-app-logs",
      type: "OpenAIComplianceAppLogsIntegrationDataflowResponse",
    },
    openaiComplianceAuditLogs: {
      baseName: "openai-compliance-audit-logs",
      type: "OpenAIComplianceAuditLogsIntegrationDataflowResponse",
    },
    openaiComplianceAuthLogs: {
      baseName: "openai-compliance-auth-logs",
      type: "OpenAIComplianceAuthLogsIntegrationDataflowResponse",
    },
    openaiComplianceCodexLogs: {
      baseName: "openai-compliance-codex-logs",
      type: "OpenAIComplianceCodexLogsIntegrationDataflowResponse",
    },
    openaiComplianceCodexSecurityLogs: {
      baseName: "openai-compliance-codex-security-logs",
      type: "OpenAIComplianceCodexSecurityLogsIntegrationDataflowResponse",
    },
    openaiComplianceConversationMessages: {
      baseName: "openai-compliance-conversation-messages",
      type: "OpenAIComplianceConversationMessagesIntegrationDataflowResponse",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIComplianceIntegrationDataflowsResponse.attributeTypeMap;
  }

  public constructor() {}
}
