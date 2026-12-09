/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGlobalKnowledgeVersionData } from "./SecurityAgentGlobalKnowledgeVersionData";
import { SecurityAgentGlobalKnowledgeVersionsMeta } from "./SecurityAgentGlobalKnowledgeVersionsMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Paginated list of global knowledge versions.
 */
export class SecurityAgentGlobalKnowledgeVersionsResponse {
  /**
   * List of global knowledge version entries ordered newest first.
   */
  "data": Array<SecurityAgentGlobalKnowledgeVersionData>;
  /**
   * Response metadata for listing global knowledge versions.
   */
  "meta": SecurityAgentGlobalKnowledgeVersionsMeta;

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
      type: "Array<SecurityAgentGlobalKnowledgeVersionData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentGlobalKnowledgeVersionsMeta",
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
    return SecurityAgentGlobalKnowledgeVersionsResponse.attributeTypeMap;
  }

  public constructor() {}
}
