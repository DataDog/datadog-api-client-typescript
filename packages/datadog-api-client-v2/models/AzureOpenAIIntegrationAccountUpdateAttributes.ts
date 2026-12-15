/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AzureOpenAIIntegrationAccountAuthenticationUpdate } from "./AzureOpenAIIntegrationAccountAuthenticationUpdate";
import { AzureOpenAIIntegrationAccountSettingsUpdate } from "./AzureOpenAIIntegrationAccountSettingsUpdate";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Writable attributes used to update an Azure OpenAI integration account. Every field is optional. Only the provided fields are changed.
 */
export class AzureOpenAIIntegrationAccountUpdateAttributes {
  /**
   * Authentication for updating the Azure OpenAI integration account. Exactly one method is set.
   */
  "authentication"?: AzureOpenAIIntegrationAccountAuthenticationUpdate;
  /**
   * Human-readable name of the Azure OpenAI integration account.
   */
  "name"?: string;
  /**
   * Settings for updating the Azure OpenAI integration account. Only the provided fields are changed.
   */
  "settings"?: AzureOpenAIIntegrationAccountSettingsUpdate;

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
      type: "AzureOpenAIIntegrationAccountAuthenticationUpdate",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    settings: {
      baseName: "settings",
      type: "AzureOpenAIIntegrationAccountSettingsUpdate",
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
    return AzureOpenAIIntegrationAccountUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
