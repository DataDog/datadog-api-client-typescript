/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AzureOpenAIIntegrationAccountAuthenticationResponse } from "./AzureOpenAIIntegrationAccountAuthenticationResponse";
import { AzureOpenAIIntegrationAccountSettingsResponse } from "./AzureOpenAIIntegrationAccountSettingsResponse";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an Azure OpenAI integration account returned in responses.
 */
export class AzureOpenAIIntegrationAccountResponseAttributes {
  /**
   * Authentication configured on the Azure OpenAI integration account.
   */
  "authentication"?: AzureOpenAIIntegrationAccountAuthenticationResponse;
  /**
   * Human-readable name of the Azure OpenAI integration account.
   */
  "name": string;
  /**
   * Settings configured on the Azure OpenAI integration account.
   */
  "settings": AzureOpenAIIntegrationAccountSettingsResponse;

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
      type: "AzureOpenAIIntegrationAccountAuthenticationResponse",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    settings: {
      baseName: "settings",
      type: "AzureOpenAIIntegrationAccountSettingsResponse",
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
    return AzureOpenAIIntegrationAccountResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
