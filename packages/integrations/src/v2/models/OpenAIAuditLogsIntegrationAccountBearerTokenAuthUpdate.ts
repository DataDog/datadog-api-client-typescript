import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsIntegrationAccountBearerTokenAuthType } from "./OpenAIAuditLogsIntegrationAccountBearerTokenAuthType";

/**
 * Bearer token authentication. Only the provided fields are changed. To keep the stored token, omit `token`.
 */
export class OpenAIAuditLogsIntegrationAccountBearerTokenAuthUpdate {
  /**
   * The authentication method type.
   */
  "authType": OpenAIAuditLogsIntegrationAccountBearerTokenAuthType;
  /**
   * OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**. An invalid, revoked, or project API key, or a key without organization owner access, is rejected with a `422` response.
   */
  "token"?: string;
  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    authType: {
      baseName: "auth_type",
      type: "OpenAIAuditLogsIntegrationAccountBearerTokenAuthType",
      required: true,
    },
    token: {
      baseName: "token",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIAuditLogsIntegrationAccountBearerTokenAuthUpdate.attributeTypeMap;
  }

  public constructor() {}
}
