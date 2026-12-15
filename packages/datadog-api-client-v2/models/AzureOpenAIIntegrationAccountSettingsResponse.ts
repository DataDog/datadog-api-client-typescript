/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Settings configured on the Azure OpenAI integration account.
 */
export class AzureOpenAIIntegrationAccountSettingsResponse {
  /**
   * Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output.
   */
  "deploymentId": string;
  /**
   * Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI.
   */
  "modelVersion": string;
  /**
   * Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`.
   */
  "resourceId": string;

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
    deploymentId: {
      baseName: "deployment_id",
      type: "string",
      required: true,
    },
    modelVersion: {
      baseName: "model_version",
      type: "string",
      required: true,
    },
    resourceId: {
      baseName: "resource_id",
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
    return AzureOpenAIIntegrationAccountSettingsResponse.attributeTypeMap;
  }

  public constructor() {}
}
