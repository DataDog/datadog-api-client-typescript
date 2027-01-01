/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Heatgrid Label Column Width.
 */

export type HeatgridLabelColumnWidth =
  | typeof S
  | typeof L
  | typeof XS
  | typeof M
  | typeof XL
  | UnparsedObject;
export const S = "s";
export const L = "l";
export const XS = "xs";
export const M = "m";
export const XL = "xl";
