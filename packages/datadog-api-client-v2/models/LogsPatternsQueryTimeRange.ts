/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Time range of the query, with relative bounds such as `now-15m` resolved when the query
 * started. The time buckets split it into equal intervals: with `n` buckets, bucket `i`
 * (from `0`) starts at `from + i * (to - from) / n`.
 */
export class LogsPatternsQueryTimeRange {
  /**
   * Start of the time range, inclusive.
   */
  "from": Date;
  /**
   * End of the time range, exclusive.
   */
  "to": Date;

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
    from: {
      baseName: "from",
      type: "Date",
      required: true,
      format: "date-time",
    },
    to: {
      baseName: "to",
      type: "Date",
      required: true,
      format: "date-time",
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
    return LogsPatternsQueryTimeRange.attributeTypeMap;
  }

  public constructor() {}
}
