/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AzureOpenAIIntegrationAccountBearerTokenAuthType } from "./AzureOpenAIIntegrationAccountBearerTokenAuthType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Bearer token authentication. Datadog uses this key to call the deployment in `settings` when it runs LLM Observability evaluations. Only the provided fields are changed. To keep the stored token, omit `token`.
 */
export class AzureOpenAIIntegrationAccountBearerTokenAuthUpdate {
  /**
   * The authentication method type.
   */
  "authType": AzureOpenAIIntegrationAccountBearerTokenAuthType;
  /**
   * Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.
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
      type: "AzureOpenAIIntegrationAccountBearerTokenAuthType",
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
    return AzureOpenAIIntegrationAccountBearerTokenAuthUpdate.attributeTypeMap;
  }

  public constructor() {}
}
