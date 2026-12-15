import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsIntegrationAccountResponseData } from "./OpenAIAuditLogsIntegrationAccountResponseData";

/**
 * Response payload for a single OpenAI Audit Logs integration account.
 */
export class OpenAIAuditLogsIntegrationAccountResponse {
  /**
   * Data envelope of an OpenAI Audit Logs integration account, including server-assigned identity.
   */
  "data": OpenAIAuditLogsIntegrationAccountResponseData;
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
      type: "OpenAIAuditLogsIntegrationAccountResponseData",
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
    return OpenAIAuditLogsIntegrationAccountResponse.attributeTypeMap;
  }

  public constructor() {}
}
