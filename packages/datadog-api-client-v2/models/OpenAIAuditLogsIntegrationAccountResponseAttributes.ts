/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OpenAIAuditLogsIntegrationAccountAuthenticationResponse } from "./OpenAIAuditLogsIntegrationAccountAuthenticationResponse";
import { OpenAIAuditLogsIntegrationDataflowsResponse } from "./OpenAIAuditLogsIntegrationDataflowsResponse";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an OpenAI Audit Logs integration account returned in responses.
 */
export class OpenAIAuditLogsIntegrationAccountResponseAttributes {
  /**
   * Authentication configured on the OpenAI Audit Logs integration account.
   */
  "authentication"?: OpenAIAuditLogsIntegrationAccountAuthenticationResponse;
  /**
   * Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID.
   */
  "dataflows"?: OpenAIAuditLogsIntegrationDataflowsResponse;
  /**
   * Human-readable name of the OpenAI Audit Logs integration account.
   */
  "name": string;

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
      type: "OpenAIAuditLogsIntegrationAccountAuthenticationResponse",
    },
    dataflows: {
      baseName: "dataflows",
      type: "OpenAIAuditLogsIntegrationDataflowsResponse",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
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
    return OpenAIAuditLogsIntegrationAccountResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
