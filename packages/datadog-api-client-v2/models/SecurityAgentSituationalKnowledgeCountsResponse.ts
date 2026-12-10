/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeCounts } from "./SecurityAgentSituationalKnowledgeCounts";
import { SecurityAgentSituationalKnowledgeCountsMeta } from "./SecurityAgentSituationalKnowledgeCountsMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response with situational knowledge entry counts.
 */
export class SecurityAgentSituationalKnowledgeCountsResponse {
  /**
   * Situational knowledge entry counts.
   */
  "data": SecurityAgentSituationalKnowledgeCounts;
  /**
   * Metadata of situational knowledge entry counts.
   */
  "meta": SecurityAgentSituationalKnowledgeCountsMeta;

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
      type: "SecurityAgentSituationalKnowledgeCounts",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentSituationalKnowledgeCountsMeta",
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
    return SecurityAgentSituationalKnowledgeCountsResponse.attributeTypeMap;
  }

  public constructor() {}
}
