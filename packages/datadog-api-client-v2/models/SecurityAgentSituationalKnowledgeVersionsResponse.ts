/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeVersionData } from "./SecurityAgentSituationalKnowledgeVersionData";
import { SecurityAgentSituationalKnowledgeVersionsMeta } from "./SecurityAgentSituationalKnowledgeVersionsMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Paginated list of situational knowledge versions.
 */
export class SecurityAgentSituationalKnowledgeVersionsResponse {
  /**
   * Version entries ordered newest first.
   */
  "data": Array<SecurityAgentSituationalKnowledgeVersionData>;
  /**
   * Response metadata for listing situational knowledge versions.
   */
  "meta": SecurityAgentSituationalKnowledgeVersionsMeta;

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
      type: "Array<SecurityAgentSituationalKnowledgeVersionData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentSituationalKnowledgeVersionsMeta",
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
    return SecurityAgentSituationalKnowledgeVersionsResponse.attributeTypeMap;
  }

  public constructor() {}
}
