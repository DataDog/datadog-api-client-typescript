/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * What was counted: `rule_query` for the rule's own query, or `log_source` for one source
 * it names, counted because the rule query matched nothing.
 */

export type SecurityMonitoringBatchMigrationResourceLogCoverageScope =
  | typeof RULE_QUERY
  | typeof LOG_SOURCE
  | UnparsedObject;
export const RULE_QUERY = "rule_query";
export const LOG_SOURCE = "log_source";
