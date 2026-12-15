/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Settings for creating the Azure OpenAI integration account.
 */
export class AzureOpenAIIntegrationAccountSettingsRequest {
  /**
   * Name of the Azure OpenAI model deployment that Datadog calls for evaluations, as set when you deployed the model. The deployed model must support structured output.
   */
  "deploymentId": string;
  /**
   * Azure OpenAI API version to use, as in the `api-version` query parameter of the deployment's Target URI. LLM Observability evaluations require structured output, which Azure OpenAI supports from API version `2024-08-01-preview`.
   */
  "modelVersion": string;
  /**
   * Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`. Only letters, digits, and hyphens are allowed. Any other value is rejected with a `422` response.
   */
  "resourceId": string;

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
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return AzureOpenAIIntegrationAccountSettingsRequest.attributeTypeMap;
  }

  public constructor() {}
}
