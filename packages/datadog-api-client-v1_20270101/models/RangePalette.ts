/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Range Palette.
 */

export type RangePalette =
  | typeof TRANSPARENT_TO_GREEN
  | typeof TRANSPARENT_TO_ORANGE
  | typeof TRANSPARENT_TO_RED
  | typeof TRANSPARENT_TO_BLUE
  | typeof RED_TRANSPARENT_GREEN
  | typeof RED_TRANSPARENT_BLUE
  | typeof VIVID_TRANSPARENT_TO_GREEN
  | typeof VIVID_TRANSPARENT_TO_ORANGE
  | typeof VIVID_TRANSPARENT_TO_RED
  | typeof VIVID_TRANSPARENT_TO_BLUE
  | typeof VIVID_RED_TRANSPARENT_GREEN
  | typeof VIVID_RED_TRANSPARENT_BLUE
  | UnparsedObject;
export const TRANSPARENT_TO_GREEN = "transparent_to_green";
export const TRANSPARENT_TO_ORANGE = "transparent_to_orange";
export const TRANSPARENT_TO_RED = "transparent_to_red";
export const TRANSPARENT_TO_BLUE = "transparent_to_blue";
export const RED_TRANSPARENT_GREEN = "red_transparent_green";
export const RED_TRANSPARENT_BLUE = "red_transparent_blue";
export const VIVID_TRANSPARENT_TO_GREEN = "vivid_transparent_to_green";
export const VIVID_TRANSPARENT_TO_ORANGE = "vivid_transparent_to_orange";
export const VIVID_TRANSPARENT_TO_RED = "vivid_transparent_to_red";
export const VIVID_TRANSPARENT_TO_BLUE = "vivid_transparent_to_blue";
export const VIVID_RED_TRANSPARENT_GREEN = "vivid_red_transparent_green";
export const VIVID_RED_TRANSPARENT_BLUE = "vivid_red_transparent_blue";
