/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Determine which numeric value to display
 * Absolute: the raw count of sessions as an integer
 * Percentage: The fraction of sessions relative to the first window in a cohort
 */

export type DisplayMode = typeof PERCENTAGE | typeof ABSOLUTE | UnparsedObject;
export const PERCENTAGE = "percentage";
export const ABSOLUTE = "absolute";
