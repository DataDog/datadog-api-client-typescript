/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Counts of non-deleted situational knowledge entries grouped by status.
 */
export class SecurityAgentSituationalKnowledgeCountsByStatus {
  /**
   * Number of disabled situational knowledge entries.
   */
  "disabled": Int64;
  /**
   * Number of enabled situational knowledge entries.
   */
  "enabled": Int64;
  /**
   * Number of AI-suggested entries pending approval.
   */
  "pendingApproval": Int64;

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
    disabled: {
      baseName: "disabled",
      type: "number",
      required: true,
      format: "int64",
    },
    enabled: {
      baseName: "enabled",
      type: "number",
      required: true,
      format: "int64",
    },
    pendingApproval: {
      baseName: "pending_approval",
      type: "number",
      required: true,
      format: "int64",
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
    return SecurityAgentSituationalKnowledgeCountsByStatus.attributeTypeMap;
  }

  public constructor() {}
}
