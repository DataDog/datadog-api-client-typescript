/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Status of a sweep.
 */

export type GpuBenchmarkSweepStatus =
  | typeof QUEUED
  | typeof RUNNING
  | typeof COMPLETED
  | typeof CANCELLED
  | typeof FAILED
  | UnparsedObject;
export const QUEUED = "queued";
export const RUNNING = "running";
export const COMPLETED = "completed";
export const CANCELLED = "cancelled";
export const FAILED = "failed";
