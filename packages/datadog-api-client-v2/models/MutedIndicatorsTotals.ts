/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Number of muted indicators matching the query, broken down by scope. An indicator muted both
 * globally and by the organization counts toward `all`, `global`, and `org`.
 */
export class MutedIndicatorsTotals {
  /**
   * Number of matching indicators, regardless of scope.
   */
  "all": Int64;
  /**
   * Number of matching indicators on the global known-good list.
   */
  "global": Int64;
  /**
   * Number of matching indicators muted by the organization.
   */
  "org": Int64;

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
    all: {
      baseName: "all",
      type: "number",
      required: true,
      format: "int64",
    },
    global: {
      baseName: "global",
      type: "number",
      required: true,
      format: "int64",
    },
    org: {
      baseName: "org",
      type: "number",
      required: true,
      format: "int64",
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
    return MutedIndicatorsTotals.attributeTypeMap;
  }

  public constructor() {}
}
