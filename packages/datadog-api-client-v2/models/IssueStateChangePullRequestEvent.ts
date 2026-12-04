/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * What happened to the pull request.
 */

export type IssueStateChangePullRequestEvent =
  | typeof LINKED
  | typeof UNLINKED
  | typeof MERGED
  | typeof CLOSED
  | typeof REOPENED
  | UnparsedObject;
export const LINKED = "linked";
export const UNLINKED = "unlinked";
export const MERGED = "merged";
export const CLOSED = "closed";
export const REOPENED = "reopened";
