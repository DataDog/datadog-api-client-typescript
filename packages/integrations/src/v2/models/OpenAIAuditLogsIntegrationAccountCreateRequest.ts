import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsIntegrationAccountCreateData } from "./OpenAIAuditLogsIntegrationAccountCreateData";

/**
 * Request payload to create an OpenAI Audit Logs integration account.
 */
export class OpenAIAuditLogsIntegrationAccountCreateRequest {
  /**
   * Data envelope for creating an OpenAI Audit Logs integration account.
   */
  "data": OpenAIAuditLogsIntegrationAccountCreateData;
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
    data: {
      baseName: "data",
      type: "OpenAIAuditLogsIntegrationAccountCreateData",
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
    return OpenAIAuditLogsIntegrationAccountCreateRequest.attributeTypeMap;
  }

  public constructor() {}
}
