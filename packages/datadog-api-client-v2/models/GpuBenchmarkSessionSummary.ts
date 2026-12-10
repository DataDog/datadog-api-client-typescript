/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSessionDurationStats } from "./GpuBenchmarkSessionDurationStats";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The sessions replayed during the run's profiling phase, end to end. Only for runs that
 * replay traces, with a scenario or a dataset. A session is a root session and the
 * subagents it spawned, such as one agentic investigation. Only the completed sessions,
 * those the end of a fixed-duration phase didn't cut, count in the durations and the
 * rate.
 */
export class GpuBenchmarkSessionSummary {
  /**
   * Number of sessions completed.
   */
  "completed": Int64;
  /**
   * Percentiles and mean of the end-to-end duration of the completed sessions, in seconds.
   */
  "e2eS": GpuBenchmarkSessionDurationStats;
  /**
   * Sessions completed per hour.
   */
  "perHour"?: number;
  /**
   * Number of sessions started.
   */
  "started": Int64;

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
    completed: {
      baseName: "completed",
      type: "number",
      required: true,
      format: "int64",
    },
    e2eS: {
      baseName: "e2e_s",
      type: "GpuBenchmarkSessionDurationStats",
      required: true,
    },
    perHour: {
      baseName: "per_hour",
      type: "number",
      format: "double",
    },
    started: {
      baseName: "started",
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
    return GpuBenchmarkSessionSummary.attributeTypeMap;
  }

  public constructor() {}
}
