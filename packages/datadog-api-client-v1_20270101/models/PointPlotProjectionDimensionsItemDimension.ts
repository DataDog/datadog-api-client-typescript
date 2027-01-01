/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Point Plot Projection Dimensions Item Dimension.
 */

export type PointPlotProjectionDimensionsItemDimension =
  | typeof GROUP
  | typeof TIME
  | typeof Y
  | typeof RADIUS
  | UnparsedObject;
export const GROUP = "group";
export const TIME = "time";
export const Y = "y";
export const RADIUS = "radius";
