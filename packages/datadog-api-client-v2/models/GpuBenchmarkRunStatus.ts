/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Status of a run. `queued`, `applying`, `running` and `collecting` are in progress; `completed`, `cancelled`, `failed`, `invalid` and `timeout` are final.
 */

export type GpuBenchmarkRunStatus =
  | typeof QUEUED
  | typeof APPLYING
  | typeof RUNNING
  | typeof COLLECTING
  | typeof COMPLETED
  | typeof CANCELLED
  | typeof FAILED
  | typeof INVALID
  | typeof TIMEOUT
  | UnparsedObject;
export const QUEUED = "queued";
export const APPLYING = "applying";
export const RUNNING = "running";
export const COLLECTING = "collecting";
export const COMPLETED = "completed";
export const CANCELLED = "cancelled";
export const FAILED = "failed";
export const INVALID = "invalid";
export const TIMEOUT = "timeout";
