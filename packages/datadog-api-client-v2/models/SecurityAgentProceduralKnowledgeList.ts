/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeListAttributes } from "./SecurityAgentProceduralKnowledgeListAttributes";
import { SecurityAgentProceduralKnowledgeListType } from "./SecurityAgentProceduralKnowledgeListType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The organization's procedures.
 */
export class SecurityAgentProceduralKnowledgeList {
  /**
   * Attributes of the organization's procedures.
   */
  "attributes": SecurityAgentProceduralKnowledgeListAttributes;
  /**
   * The organization ID.
   */
  "id": string;
  /**
   * Type of the procedural knowledge list resource.
   */
  "type": SecurityAgentProceduralKnowledgeListType;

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
      type: "SecurityAgentProceduralKnowledgeListAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentProceduralKnowledgeListType",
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
    return SecurityAgentProceduralKnowledgeList.attributeTypeMap;
  }

  public constructor() {}
}
