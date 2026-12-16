/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Summary of the latest reconciliation job for the configuration policy, or `null` if none
 * has run.
 */
export class FleetConfigPolicyV2ReconciliationSummary {
  /**
   * Number of hosts in each reconciliation status.
   */
  "countsPerStatus": { [key: string]: Int64 };
  /**
   * Unix timestamp in seconds when the reconciliation job finished, or `null` if still
   * running.
   */
  "endTimeUnix": Int64 | null;
  /**
   * High-level execution status of the reconciliation job.
   */
  "highLevelStatus": string;
  /**
   * Unique identifier of the latest reconciliation job.
   */
  "jobId": string;
  /**
   * Unix timestamp in seconds when the reconciliation job started.
   */
  "startTimeUnix": Int64;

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
    countsPerStatus: {
      baseName: "counts_per_status",
      type: "{ [key: string]: number; }",
      required: true,
      format: "int64",
    },
    endTimeUnix: {
      baseName: "end_time_unix",
      type: "number",
      required: true,
      format: "int64",
    },
    highLevelStatus: {
      baseName: "high_level_status",
      type: "string",
      required: true,
    },
    jobId: {
      baseName: "job_id",
      type: "string",
      required: true,
    },
    startTimeUnix: {
      baseName: "start_time_unix",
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
    return FleetConfigPolicyV2ReconciliationSummary.attributeTypeMap;
  }

  public constructor() {}
}
