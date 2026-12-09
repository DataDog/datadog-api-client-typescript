/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGlobalKnowledgeAttributes } from "./SecurityAgentGlobalKnowledgeAttributes";
import { SecurityAgentGlobalKnowledgeType } from "./SecurityAgentGlobalKnowledgeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Global knowledge resource data.
 */
export class SecurityAgentGlobalKnowledgeData {
  /**
   * Attributes of the organization's global knowledge document.
   */
  "attributes": SecurityAgentGlobalKnowledgeAttributes;
  /**
   * Deterministic resource identifier (`global`).
   */
  "id": string;
  /**
   * Resource type for Bits Security Analyst global knowledge.
   */
  "type": SecurityAgentGlobalKnowledgeType;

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
      type: "SecurityAgentGlobalKnowledgeAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentGlobalKnowledgeType",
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
    return SecurityAgentGlobalKnowledgeData.attributeTypeMap;
  }

  public constructor() {}
}
