/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Global query options that are used during the query.
 */
export class CSMThreatsAgentEventsQueryOptions {
  /**
   * Time offset from UTC (in seconds) used to resolve date math rounding in `from` and `to`
   * (such as `now/d`) and dates without an explicit timezone. It can be combined with relative
   * `from` and `to` values, but it does not shift durations such as `now-15m`. Defaults to 0 (UTC).
   * Must be between -64800 and 64800 (±18 hours).
   */
  "timeOffset"?: Int64;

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
    timeOffset: {
      baseName: "time_offset",
      type: "number",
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
    return CSMThreatsAgentEventsQueryOptions.attributeTypeMap;
  }

  public constructor() {}
}
