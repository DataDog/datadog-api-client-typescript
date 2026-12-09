/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeAttributes } from "./SecurityAgentSituationalKnowledgeAttributes";
import { SecurityAgentSituationalKnowledgeType } from "./SecurityAgentSituationalKnowledgeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Situational knowledge resource data.
 */
export class SecurityAgentSituationalKnowledgeData {
  /**
   * Attributes of a situational knowledge entry.
   */
  "attributes": SecurityAgentSituationalKnowledgeAttributes;
  /**
   * UUID of the situational knowledge entry.
   */
  "id": string;
  /**
   * Resource type for Bits Security Analyst situational knowledge.
   */
  "type": SecurityAgentSituationalKnowledgeType;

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
    attributes: {
      baseName: "attributes",
      type: "SecurityAgentSituationalKnowledgeAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentSituationalKnowledgeType",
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
    return SecurityAgentSituationalKnowledgeData.attributeTypeMap;
  }

  public constructor() {}
}
