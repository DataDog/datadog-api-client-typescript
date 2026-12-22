/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Field and direction used to sort signal grouping strategies.
 */

export type SignalGroupingStrategySort =
  | typeof NAME_ASCENDING
  | typeof NAME_DESCENDING
  | typeof UPDATED_AT_ASCENDING
  | typeof UPDATED_AT_DESCENDING
  | typeof CREATED_AT_ASCENDING
  | typeof CREATED_AT_DESCENDING
  | typeof STRATEGY_TYPE_ASCENDING
  | typeof STRATEGY_TYPE_DESCENDING
  | typeof LOOKBACK_ASCENDING
  | typeof LOOKBACK_DESCENDING
  | UnparsedObject;
export const NAME_ASCENDING = "name";
export const NAME_DESCENDING = "-name";
export const UPDATED_AT_ASCENDING = "updated_at";
export const UPDATED_AT_DESCENDING = "-updated_at";
export const CREATED_AT_ASCENDING = "created_at";
export const CREATED_AT_DESCENDING = "-created_at";
export const STRATEGY_TYPE_ASCENDING = "strategy_type";
export const STRATEGY_TYPE_DESCENDING = "-strategy_type";
export const LOOKBACK_ASCENDING = "lookback";
export const LOOKBACK_DESCENDING = "-lookback";
