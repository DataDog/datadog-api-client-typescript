/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The execution mode.
 * - `batch`: Runs the same query on each execution and returns all results. Ignores end-to-end acknowledgments.
 * - `incremental`: Runs a parameterized query that returns only rows past a stored checkpoint. The query must include a placeholder for the checkpoint value (`?` for MySQL, `@P1` for Microsoft SQL Server) and an `ORDER BY` clause on `column`.
 */

export type ObservabilityPipelineDatabaseSourceQueryExecutionMode =
  | typeof BATCH
  | typeof INCREMENTAL
  | UnparsedObject;
export const BATCH = "batch";
export const INCREMENTAL = "incremental";
