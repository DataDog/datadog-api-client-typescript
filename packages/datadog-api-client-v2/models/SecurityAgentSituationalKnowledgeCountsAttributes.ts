/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeCount } from "./SecurityAgentSituationalKnowledgeCount";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of situational knowledge entry counts.
 */
export class SecurityAgentSituationalKnowledgeCountsAttributes {
  /**
   * One count per group, largest first.
   */
  "entries": Array<SecurityAgentSituationalKnowledgeCount>;
  /**
   * The organization ID.
   */
  "orgId": Int64;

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
    entries: {
      baseName: "entries",
      type: "Array<SecurityAgentSituationalKnowledgeCount>",
      required: true,
    },
    orgId: {
      baseName: "org_id",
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
    return SecurityAgentSituationalKnowledgeCountsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
