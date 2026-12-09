/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Why the count is missing. `query_failed` means the count query failed.
 */

export type SecurityMonitoringBatchMigrationResourceLogCoverageError =
  | typeof QUERY_FAILED
  | UnparsedObject;
export const QUERY_FAILED = "query_failed";
