/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FlatSortByLabel } from "./FlatSortByLabel";
import { FlatSortByValue } from "./FlatSortByValue";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Sort spec for the "flat" heatgrid nesting display.
 *
 * Flat mode means every series — regardless of which query or group-by
 * produced it — is treated as a separate row. Sort is therefore defined by
 * a single property:
 *   - `value`: reduce each series' timeseries values to a scalar using
 *     `aggregation`, then sort by that scalar.
 *   - `label`: sort alphabetically by the series' display label.
 */

export type FlatSortBy = FlatSortByValue | FlatSortByLabel | UnparsedObject;
