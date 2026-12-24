/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Options for ordering timeseries gradient color palettes
 * 'monotonic' - colors ordered by lightness/darkness
 * 'shuffled' - colors are staggered, consecutive series don't have consecutive colors
 */

export type TimeseriesColorOrder =
  | typeof MONOTONIC
  | typeof SHUFFLED
  | UnparsedObject;
export const MONOTONIC = "monotonic";
export const SHUFFLED = "shuffled";
