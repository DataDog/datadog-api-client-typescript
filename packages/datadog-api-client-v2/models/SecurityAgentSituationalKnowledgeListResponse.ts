/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeList } from "./SecurityAgentSituationalKnowledgeList";
import { SecurityAgentSituationalKnowledgeListMeta } from "./SecurityAgentSituationalKnowledgeListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response with a page of situational knowledge entries.
 */
export class SecurityAgentSituationalKnowledgeListResponse {
  /**
   * A page of situational knowledge entries.
   */
  "data": SecurityAgentSituationalKnowledgeList;
  /**
   * Metadata of a page of situational knowledge entries.
   */
  "meta": SecurityAgentSituationalKnowledgeListMeta;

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
      type: "SecurityAgentSituationalKnowledgeList",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentSituationalKnowledgeListMeta",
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
    return SecurityAgentSituationalKnowledgeListResponse.attributeTypeMap;
  }

  public constructor() {}
}
