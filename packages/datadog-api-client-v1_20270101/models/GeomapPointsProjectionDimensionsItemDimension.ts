/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Geomap Points Projection Dimensions Item Dimension.
 */

export type GeomapPointsProjectionDimensionsItemDimension =
  | typeof COLOR
  | typeof LATITUDE
  | typeof LONGITUDE
  | UnparsedObject;
export const COLOR = "color";
export const LATITUDE = "latitude";
export const LONGITUDE = "longitude";
