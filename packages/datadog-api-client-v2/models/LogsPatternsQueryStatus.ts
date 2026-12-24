/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Execution status of the query. While it is `running`, poll the query to get more
 * complete results.
 */

export type LogsPatternsQueryStatus =
  | typeof RUNNING
  | typeof DONE
  | typeof CANCELLED
  | UnparsedObject;
export const RUNNING = "running";
export const DONE = "done";
export const CANCELLED = "cancelled";
