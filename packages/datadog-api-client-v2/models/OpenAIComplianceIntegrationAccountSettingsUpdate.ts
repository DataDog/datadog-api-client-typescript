/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Settings for updating the OpenAI Compliance integration account. Only the provided fields are changed.
 */
export class OpenAIComplianceIntegrationAccountSettingsUpdate {
  /**
   * ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings. Use the workspace ID, not the organization ID. A value that is not a UUID is rejected with a `422` response.
   */
  "openaiComplianceWorkspaceId"?: string;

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
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIComplianceIntegrationAccountSettingsUpdate.attributeTypeMap;
  }

  public constructor() {}
}
