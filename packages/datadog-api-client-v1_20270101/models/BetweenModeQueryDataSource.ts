/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Data source for the query.
 */

export type BetweenModeQueryDataSource =
  | typeof PRODUCT_ANALYTICS_JOURNEY
  | typeof RUM_JOURNEY
  | UnparsedObject;
export const PRODUCT_ANALYTICS_JOURNEY = "product_analytics_journey";
export const RUM_JOURNEY = "rum_journey";
