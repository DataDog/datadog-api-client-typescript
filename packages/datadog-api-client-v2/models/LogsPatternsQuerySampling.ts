/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * How the sample used to compute the patterns relates to all matching logs. Only returned
 * when `options.scaled` is `true`.
 */
export class LogsPatternsQuerySampling {
  /**
   * Whether the patterns were computed on a sample rather than on all matching logs.
   */
  "isSampled": boolean;
  /**
   * Granularity that estimated counts are rounded to. `1` when counts are exact.
   */
  "precision": Int64;
  /**
   * Number of logs sampled to compute the patterns.
   */
  "sampledLogCount": Int64;
  /**
   * Share of the matching logs that were sampled, between 0 and 1.
   */
  "samplingRate": number;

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
    isSampled: {
      baseName: "is_sampled",
      type: "boolean",
      required: true,
    },
    precision: {
      baseName: "precision",
      type: "number",
      required: true,
      format: "int64",
    },
    sampledLogCount: {
      baseName: "sampled_log_count",
      type: "number",
      required: true,
      format: "int64",
    },
    samplingRate: {
      baseName: "sampling_rate",
      type: "number",
      required: true,
      format: "double",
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
    return LogsPatternsQuerySampling.attributeTypeMap;
  }

  public constructor() {}
}
