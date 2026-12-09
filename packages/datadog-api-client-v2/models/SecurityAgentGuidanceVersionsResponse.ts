/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGuidanceVersionData } from "./SecurityAgentGuidanceVersionData";
import { SecurityAgentGuidanceVersionsMeta } from "./SecurityAgentGuidanceVersionsMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Paginated list of guidance versions.
 */
export class SecurityAgentGuidanceVersionsResponse {
  /**
   * Version entries ordered newest first.
   */
  "data": Array<SecurityAgentGuidanceVersionData>;
  /**
   * Response metadata for listing guidance versions.
   */
  "meta": SecurityAgentGuidanceVersionsMeta;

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
      type: "Array<SecurityAgentGuidanceVersionData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentGuidanceVersionsMeta",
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
    return SecurityAgentGuidanceVersionsResponse.attributeTypeMap;
  }

  public constructor() {}
}
