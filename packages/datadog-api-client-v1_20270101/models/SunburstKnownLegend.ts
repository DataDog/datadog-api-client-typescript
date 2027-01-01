/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SunburstKnownLegendInline } from "./SunburstKnownLegendInline";
import { SunburstKnownLegendNone } from "./SunburstKnownLegendNone";
import { SunburstKnownLegendTable } from "./SunburstKnownLegendTable";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Sunburst Known Legend.
 */

export type SunburstKnownLegend =
  | SunburstKnownLegendTable
  | SunburstKnownLegendInline
  | SunburstKnownLegendNone
  | UnparsedObject;
