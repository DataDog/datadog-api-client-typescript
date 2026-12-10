/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeRequestAttributes } from "./SecurityAgentProceduralKnowledgeRequestAttributes";
import { SecurityAgentProceduralKnowledgeType } from "./SecurityAgentProceduralKnowledgeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data of a procedural knowledge entry request.
 */
export class SecurityAgentProceduralKnowledgeRequestData {
  /**
   * The fields of a procedure to save.
   */
  "attributes": SecurityAgentProceduralKnowledgeRequestAttributes;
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
      type: "SecurityAgentProceduralKnowledgeRequestAttributes",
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
    return SecurityAgentProceduralKnowledgeRequestData.attributeTypeMap;
  }

  public constructor() {}
}
