/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeAttributes } from "./SecurityAgentProceduralKnowledgeAttributes";
import { SecurityAgentProceduralKnowledgeType } from "./SecurityAgentProceduralKnowledgeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A procedural knowledge entry resource.
 */
export class SecurityAgentProceduralKnowledge {
  /**
   * Attributes of a procedural knowledge entry response.
   */
  "attributes": SecurityAgentProceduralKnowledgeAttributes;
  /**
   * The ID of the procedure.
   */
  "id": string;
  /**
   * Type of the procedural knowledge entry resource.
   */
  "type": SecurityAgentProceduralKnowledgeType;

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
      type: "SecurityAgentProceduralKnowledgeAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentProceduralKnowledgeType",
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
    return SecurityAgentProceduralKnowledge.attributeTypeMap;
  }

  public constructor() {}
}
