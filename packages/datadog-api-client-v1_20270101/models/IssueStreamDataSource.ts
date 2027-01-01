/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Data source for Error Tracking issue stream queries.
 */

export type IssueStreamDataSource =
  | typeof APM_ISSUE_STREAM
  | typeof RUM_ISSUE_STREAM
  | typeof LOGS_ISSUE_STREAM
  | typeof ISSUE_STREAM
  | UnparsedObject;
export const APM_ISSUE_STREAM = "apm_issue_stream";
export const RUM_ISSUE_STREAM = "rum_issue_stream";
export const LOGS_ISSUE_STREAM = "logs_issue_stream";
export const ISSUE_STREAM = "issue_stream";
