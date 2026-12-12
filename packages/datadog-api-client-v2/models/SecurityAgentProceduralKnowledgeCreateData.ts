/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeCreateAttributes } from "./SecurityAgentProceduralKnowledgeCreateAttributes";
import { SecurityAgentProceduralKnowledgeType } from "./SecurityAgentProceduralKnowledgeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The procedure to create.
 */
export class SecurityAgentProceduralKnowledgeCreateData {
  /**
   * Attributes of a procedure to create, also called a playbook.
   */
  "attributes": SecurityAgentProceduralKnowledgeCreateAttributes;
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
      type: "SecurityAgentProceduralKnowledgeCreateAttributes",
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
    return SecurityAgentProceduralKnowledgeCreateData.attributeTypeMap;
  }

  public constructor() {}
}
