import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IntegrationAccountType } from "./IntegrationAccountType";
import { OpenAIAuditLogsIntegrationAccountCreateAttributes } from "./OpenAIAuditLogsIntegrationAccountCreateAttributes";

/**
 * Data envelope for creating an OpenAI Audit Logs integration account.
 */
export class OpenAIAuditLogsIntegrationAccountCreateData {
  /**
   * Writable attributes used to create an OpenAI Audit Logs integration account.
   */
  "attributes": OpenAIAuditLogsIntegrationAccountCreateAttributes;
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
      type: "OpenAIAuditLogsIntegrationAccountCreateAttributes",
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
    return OpenAIAuditLogsIntegrationAccountCreateData.attributeTypeMap;
  }

  public constructor() {}
}
