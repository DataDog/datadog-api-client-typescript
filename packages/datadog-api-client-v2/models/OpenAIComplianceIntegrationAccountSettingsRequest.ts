/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Settings for creating the OpenAI Compliance integration account.
 */
export class OpenAIComplianceIntegrationAccountSettingsRequest {
  /**
   * ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings. Use the workspace ID, not the organization ID. A value that is not a UUID is rejected with a `422` response.
   */
  "openaiComplianceWorkspaceId": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    openaiComplianceWorkspaceId: {
      baseName: "openai_compliance_workspace_id",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIComplianceIntegrationAccountSettingsRequest.attributeTypeMap;
  }

  public constructor() {}
}
