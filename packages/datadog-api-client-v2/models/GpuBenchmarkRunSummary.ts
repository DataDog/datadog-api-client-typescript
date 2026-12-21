/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkLatencyStats } from "./GpuBenchmarkLatencyStats";
import { GpuBenchmarkSessionSummary } from "./GpuBenchmarkSessionSummary";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Results of a run, once recorded: latencies in milliseconds, throughput per second.
 */
export class GpuBenchmarkRunSummary {
  /**
   * Share of requests within the targets, from 0 to 1. Only set when the run has targets.
   */
  "goodRequestFraction"?: number;
  /**
   * Percentiles, mean and standard deviation of a latency over the successful requests, in milliseconds.
   */
  "itlMs": GpuBenchmarkLatencyStats;
  /**
   * Output tokens per second, across all requests.
   */
  "outputTokenThroughput": number;
  /**
   * Requests completed per second.
   */
  "requestThroughput": number;
  /**
   * The sessions replayed during the run's profiling phase, end to end. Only for runs that
   * replay traces, with a scenario or a dataset. A session is a root session and the
   * subagents it spawned, such as one agentic investigation. Only the completed sessions,
   * those the end of a fixed-duration phase didn't cut, count in the durations and the
   * rate.
   */
  "sessions"?: GpuBenchmarkSessionSummary;
  /**
   * Number of requests that succeeded, the samples behind the latency means and standard deviations.
   */
  "successfulRequestCount"?: Int64;
  /**
   * Input and output tokens per second, across all requests.
   */
  "totalTokenThroughput": number;
  /**
   * Percentiles, mean and standard deviation of a latency over the successful requests, in milliseconds.
   */
  "ttftMs": GpuBenchmarkLatencyStats;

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
    goodRequestFraction: {
      baseName: "good_request_fraction",
      type: "number",
      format: "double",
    },
    itlMs: {
      baseName: "itl_ms",
      type: "GpuBenchmarkLatencyStats",
      required: true,
    },
    outputTokenThroughput: {
      baseName: "output_token_throughput",
      type: "number",
      required: true,
      format: "double",
    },
    requestThroughput: {
      baseName: "request_throughput",
      type: "number",
      required: true,
      format: "double",
    },
    sessions: {
      baseName: "sessions",
      type: "GpuBenchmarkSessionSummary",
    },
    successfulRequestCount: {
      baseName: "successful_request_count",
      type: "number",
      format: "int64",
    },
    totalTokenThroughput: {
      baseName: "total_token_throughput",
      type: "number",
      required: true,
      format: "double",
    },
    ttftMs: {
      baseName: "ttft_ms",
      type: "GpuBenchmarkLatencyStats",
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
    return GpuBenchmarkRunSummary.attributeTypeMap;
  }

  public constructor() {}
}
