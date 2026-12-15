import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsAuditLogsIntegrationDataflowRequest } from "./OpenAIAuditLogsAuditLogsIntegrationDataflowRequest";

/**
 * Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID. Set `enabled` to start or stop a dataflow. Creating an account requires `openai-audit-logs` with `enabled` set explicitly. On update, omitted fields keep their current values. Every dataflow requires audit logging to be enabled in your OpenAI organization. If you enable a dataflow without it, Datadog stores the setting but collects no data.
 */
export class OpenAIAuditLogsIntegrationDataflowsRequest {
  /**
   * Audit logs from the OpenAI API Platform, covering API key, project, service account, user, invite, and login activity, along with role assignments, groups, SSO and SCIM, IP allowlist, certificate, and rate limit changes. Use them to investigate administrative activity in [Log Management](https://docs.datadoghq.com/logs/) and build detections in [Cloud SIEM](https://docs.datadoghq.com/security/cloud_siem/). Requires audit logging to be enabled in the OpenAI organization. Without it, this dataflow collects no data. Events older than 18 hours are not imported.
   */
  "openaiAuditLogs": OpenAIAuditLogsAuditLogsIntegrationDataflowRequest;
  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    openaiAuditLogs: {
      baseName: "openai-audit-logs",
      type: "OpenAIAuditLogsAuditLogsIntegrationDataflowRequest",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIAuditLogsIntegrationDataflowsRequest.attributeTypeMap;
  }

  public constructor() {}
}
