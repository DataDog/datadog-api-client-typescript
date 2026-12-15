import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsIntegrationAccountUpdateData } from "./OpenAIAuditLogsIntegrationAccountUpdateData";

/**
 * Request payload to update an OpenAI Audit Logs integration account.
 */
export class OpenAIAuditLogsIntegrationAccountUpdateRequest {
  /**
   * Data envelope for updating an OpenAI Audit Logs integration account.
   */
  "data": OpenAIAuditLogsIntegrationAccountUpdateData;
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
      type: "OpenAIAuditLogsIntegrationAccountUpdateData",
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
    return OpenAIAuditLogsIntegrationAccountUpdateRequest.attributeTypeMap;
  }

  public constructor() {}
}
