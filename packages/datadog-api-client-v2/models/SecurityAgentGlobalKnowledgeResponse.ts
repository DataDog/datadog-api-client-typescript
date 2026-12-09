/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGlobalKnowledgeData } from "./SecurityAgentGlobalKnowledgeData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing the organization's global knowledge document.
 */
export class SecurityAgentGlobalKnowledgeResponse {
  /**
   * Global knowledge resource data.
   */
  "data": SecurityAgentGlobalKnowledgeData;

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
      type: "SecurityAgentGlobalKnowledgeData",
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
    return SecurityAgentGlobalKnowledgeResponse.attributeTypeMap;
  }

  public constructor() {}
}
