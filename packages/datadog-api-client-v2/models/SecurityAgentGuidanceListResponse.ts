/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGuidanceData } from "./SecurityAgentGuidanceData";
import { SecurityAgentGuidanceListMeta } from "./SecurityAgentGuidanceListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Paginated list of guidance entries.
 */
export class SecurityAgentGuidanceListResponse {
  /**
   * Guidance entries for the requested page.
   */
  "data": Array<SecurityAgentGuidanceData>;
  /**
   * Response metadata for listing guidance entries.
   */
  "meta": SecurityAgentGuidanceListMeta;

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
      type: "Array<SecurityAgentGuidanceData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentGuidanceListMeta",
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
    return SecurityAgentGuidanceListResponse.attributeTypeMap;
  }

  public constructor() {}
}
