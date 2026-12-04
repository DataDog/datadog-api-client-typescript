/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Kind of the watch condition that was met.
 */

export type IssueStateChangeWatchConditionKind =
  | typeof OCCURRENCES
  | typeof CARDINALITY
  | typeof ELAPSED_TIME
  | UnparsedObject;
export const OCCURRENCES = "OCCURRENCES";
export const CARDINALITY = "CARDINALITY";
export const ELAPSED_TIME = "ELAPSED_TIME";
