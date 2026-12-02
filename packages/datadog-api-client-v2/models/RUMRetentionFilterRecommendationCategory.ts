/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The category in which the recommendation is displayed.
 */

export type RUMRetentionFilterRecommendationCategory =
  | typeof DYNAMIC_SESSION_SAMPLING
  | typeof ERRORS
  | typeof SLOW_PERFORMANCE
  | typeof USER_ACTIVITY
  | typeof ADDED_ON_PRODUCTS
  | typeof SPECIFIC_VERSIONS
  | UnparsedObject;
export const DYNAMIC_SESSION_SAMPLING = "dynamic-session-sampling";
export const ERRORS = "errors";
export const SLOW_PERFORMANCE = "slow-performance";
export const USER_ACTIVITY = "user-activity";
export const ADDED_ON_PRODUCTS = "added-on-products";
export const SPECIFIC_VERSIONS = "specific-versions";
