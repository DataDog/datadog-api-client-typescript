/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Data source for pattern-clustered list stream queries.
 */

export type PatternListStreamDataSource =
  | typeof EVENT_PATTERN_STREAM
  | typeof SECURITY_RUNTIME_PATTERN_STREAM
  | UnparsedObject;
export const EVENT_PATTERN_STREAM = "event_pattern_stream";
export const SECURITY_RUNTIME_PATTERN_STREAM =
  "security_runtime_pattern_stream";
