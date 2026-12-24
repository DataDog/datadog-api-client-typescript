/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Options that control how the patterns are computed.
 */
export class LogsPatternsQueryOptions {
  /**
   * Whether logs with an empty or missing `pattern_field` are left out of the patterns.
   */
  "ignoreEmptyValues"?: boolean;
  /**
   * Maximum number of matching logs sampled to compute the patterns. When more logs
   * match the query, the patterns are computed on a sample of them.
   */
  "sampleSize"?: number;
  /**
   * Maximum number of sample logs returned for each pattern.
   */
  "samplesPerPattern"?: number;
  /**
   * Whether pattern counts are also extrapolated from the sample to all matching logs.
   * When `false`, the counts cover only the sampled logs.
   */
  "scaled"?: boolean;
  /**
   * Number of time buckets in the volume timeseries of each pattern. The buckets split
   * the time range of the query into intervals of equal length, returned in
   * `data.attributes.time_range`.
   */
  "timeBuckets"?: number;
  /**
   * Timezone used to resolve date math in `filter.from` and `filter.to`. It can be
   * GMT, UTC, an offset from UTC (such as UTC+1), or a Timezone Database identifier
   * (such as America/New_York).
   */
  "timezone"?: string;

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
    ignoreEmptyValues: {
      baseName: "ignore_empty_values",
      type: "boolean",
    },
    sampleSize: {
      baseName: "sample_size",
      type: "number",
      format: "int32",
    },
    samplesPerPattern: {
      baseName: "samples_per_pattern",
      type: "number",
      format: "int32",
    },
    scaled: {
      baseName: "scaled",
      type: "boolean",
    },
    timeBuckets: {
      baseName: "time_buckets",
      type: "number",
      format: "int32",
    },
    timezone: {
      baseName: "timezone",
      type: "string",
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
    return LogsPatternsQueryOptions.attributeTypeMap;
  }

  public constructor() {}
}
