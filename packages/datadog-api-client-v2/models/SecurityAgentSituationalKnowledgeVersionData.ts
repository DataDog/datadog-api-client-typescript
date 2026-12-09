/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeVersionAttributes } from "./SecurityAgentSituationalKnowledgeVersionAttributes";
import { SecurityAgentSituationalKnowledgeVersionType } from "./SecurityAgentSituationalKnowledgeVersionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A single situational knowledge version entry.
 */
export class SecurityAgentSituationalKnowledgeVersionData {
  /**
   * Attributes of a single situational knowledge version.
   */
  "attributes": SecurityAgentSituationalKnowledgeVersionAttributes;
  /**
   * Identifier for the version entry (`<knowledge_id>:<version>`).
   */
  "id": string;
  /**
   * Resource type for a Bits Security Analyst situational knowledge version.
   */
  "type": SecurityAgentSituationalKnowledgeVersionType;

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
      type: "SecurityAgentSituationalKnowledgeVersionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentSituationalKnowledgeVersionType",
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
    return SecurityAgentSituationalKnowledgeVersionData.attributeTypeMap;
  }

  public constructor() {}
}
