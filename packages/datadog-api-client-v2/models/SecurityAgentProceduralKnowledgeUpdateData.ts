/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeType } from "./SecurityAgentProceduralKnowledgeType";
import { SecurityAgentProceduralKnowledgeUpdateAttributes } from "./SecurityAgentProceduralKnowledgeUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The procedure to save.
 */
export class SecurityAgentProceduralKnowledgeUpdateData {
  /**
   * Attributes that replace a procedure, also called a playbook.
   */
  "attributes": SecurityAgentProceduralKnowledgeUpdateAttributes;
  /**
   * The ID of the procedure. It must match the ID in the path. A request without it returns `400`.
   */
  "id": string;
  /**
   * Type of the procedural knowledge resource.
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
      type: "SecurityAgentProceduralKnowledgeUpdateAttributes",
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
    return SecurityAgentProceduralKnowledgeUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
