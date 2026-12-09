/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGlobalKnowledgeVersionAttributes } from "./SecurityAgentGlobalKnowledgeVersionAttributes";
import { SecurityAgentGlobalKnowledgeVersionType } from "./SecurityAgentGlobalKnowledgeVersionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A single global knowledge version entry.
 */
export class SecurityAgentGlobalKnowledgeVersionData {
  /**
   * Attributes of a single global knowledge version.
   */
  "attributes": SecurityAgentGlobalKnowledgeVersionAttributes;
  /**
   * Identifier for the version entry (`global:<version>`).
   */
  "id": string;
  /**
   * Resource type for a Bits Security Analyst global knowledge version.
   */
  "type": SecurityAgentGlobalKnowledgeVersionType;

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
      type: "SecurityAgentGlobalKnowledgeVersionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentGlobalKnowledgeVersionType",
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
    return SecurityAgentGlobalKnowledgeVersionData.attributeTypeMap;
  }

  public constructor() {}
}
