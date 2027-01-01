/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Defines how group-by are displayed in the funnel with a steps viz
 * - stacked: the group-by are displayed on a single bar on top of each other
 * - side_by_side: the group-by are displayed as a side-by-side bar chart for each step
 */

export type FunnelGroupByDisplay =
  | typeof STACKED
  | typeof SIDE_BY_SIDE
  | UnparsedObject;
export const STACKED = "stacked";
export const SIDE_BY_SIDE = "side_by_side";
