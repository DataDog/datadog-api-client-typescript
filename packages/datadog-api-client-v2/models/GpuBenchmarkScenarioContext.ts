/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Context length of the replayed traces. Use `256k` for endpoints with a context window of about 256k tokens.
 */

export type GpuBenchmarkScenarioContext =
  | typeof CONTEXT_1M
  | typeof CONTEXT_256K
  | UnparsedObject;
export const CONTEXT_1M = "1m";
export const CONTEXT_256K = "256k";
