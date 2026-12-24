/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScatterPlotLegendTypeAutomatic } from "./ScatterPlotLegendTypeAutomatic";
import { SunburstKnownLegendNone } from "./SunburstKnownLegendNone";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Scatter Plot Legend Type.
 */

export type ScatterPlotLegendType =
  | ScatterPlotLegendTypeAutomatic
  | SunburstKnownLegendNone
  | UnparsedObject;
