/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Field to sort muted indicators by.
 */

export type MutedIndicatorSortField =
  | typeof INDICATOR
  | typeof INDICATOR_TYPE
  | typeof SOURCE
  | typeof REASON
  | UnparsedObject;
export const INDICATOR = "indicator";
export const INDICATOR_TYPE = "indicator_type";
export const SOURCE = "source";
export const REASON = "reason";
