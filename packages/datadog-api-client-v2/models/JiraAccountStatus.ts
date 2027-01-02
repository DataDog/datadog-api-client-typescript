/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Status of the OAuth 2.0 connection for a Jira account. Only present for accounts connected with OAuth 2.0.
 */

export type JiraAccountStatus =
  | typeof ACTIVE
  | typeof ERROR
  | typeof PENDING
  | typeof UNSPECIFIED
  | UnparsedObject;
export const ACTIVE = "active";
export const ERROR = "error";
export const PENDING = "pending";
export const UNSPECIFIED = "unspecified";
