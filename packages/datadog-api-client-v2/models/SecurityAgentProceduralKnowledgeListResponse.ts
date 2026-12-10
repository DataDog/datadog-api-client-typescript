/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeList } from "./SecurityAgentProceduralKnowledgeList";
import { SecurityAgentProceduralKnowledgeListMeta } from "./SecurityAgentProceduralKnowledgeListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response with the organization's procedures.
 */
export class SecurityAgentProceduralKnowledgeListResponse {
  /**
   * The organization's procedures.
   */
  "data": SecurityAgentProceduralKnowledgeList;
  /**
   * Metadata of the procedure list.
   */
  "meta": SecurityAgentProceduralKnowledgeListMeta;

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
    data: {
      baseName: "data",
      type: "SecurityAgentProceduralKnowledgeList",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentProceduralKnowledgeListMeta",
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
    return SecurityAgentProceduralKnowledgeListResponse.attributeTypeMap;
  }

  public constructor() {}
}
