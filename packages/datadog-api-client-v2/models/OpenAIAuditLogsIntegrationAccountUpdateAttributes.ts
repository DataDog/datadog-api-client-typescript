/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OpenAIAuditLogsIntegrationAccountAuthenticationUpdate } from "./OpenAIAuditLogsIntegrationAccountAuthenticationUpdate";
import { OpenAIAuditLogsIntegrationDataflowsRequest } from "./OpenAIAuditLogsIntegrationDataflowsRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Writable attributes used to update an OpenAI Audit Logs integration account. Every field is optional. Only the provided fields are changed. When `dataflows` is provided, only the dataflow IDs in the request are modified.
 */
export class OpenAIAuditLogsIntegrationAccountUpdateAttributes {
  /**
   * Authentication for updating the OpenAI Audit Logs integration account. Exactly one method is set.
   */
  "authentication"?: OpenAIAuditLogsIntegrationAccountAuthenticationUpdate;
  /**
   * Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID. Set `enabled` to start or stop a dataflow. Creating an account requires `openai-audit-logs` with `enabled` set explicitly. On update, omitted fields keep their current values. Every dataflow requires audit logging to be enabled in your OpenAI organization. If you enable a dataflow without it, Datadog stores the setting but collects no data.
   */
  "dataflows"?: OpenAIAuditLogsIntegrationDataflowsRequest;
  /**
   * Human-readable name of the OpenAI Audit Logs integration account.
   */
  "name"?: string;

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
    authentication: {
      baseName: "authentication",
      type: "OpenAIAuditLogsIntegrationAccountAuthenticationUpdate",
    },
    dataflows: {
      baseName: "dataflows",
      type: "OpenAIAuditLogsIntegrationDataflowsRequest",
    },
    name: {
      baseName: "name",
      type: "string",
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
    return OpenAIAuditLogsIntegrationAccountUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
