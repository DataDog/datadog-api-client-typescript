import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IntegrationAccountType } from "./IntegrationAccountType";
import { OpenAIAuditLogsIntegrationAccountResponseAttributes } from "./OpenAIAuditLogsIntegrationAccountResponseAttributes";

/**
 * Data envelope of an OpenAI Audit Logs integration account, including server-assigned identity.
 */
export class OpenAIAuditLogsIntegrationAccountResponseData {
  /**
   * Attributes of an OpenAI Audit Logs integration account returned in responses.
   */
  "attributes": OpenAIAuditLogsIntegrationAccountResponseAttributes;
  /**
   * Server-generated unique identifier of the OpenAI Audit Logs integration account.
   */
  "id": string;
  /**
   * The type of the integration account resource. Always `integration-account`.
   */
  "type": IntegrationAccountType;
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
    attributes: {
      baseName: "attributes",
      type: "OpenAIAuditLogsIntegrationAccountResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "IntegrationAccountType",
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
    return OpenAIAuditLogsIntegrationAccountResponseData.attributeTypeMap;
  }

  public constructor() {}
}
