/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Specification format for a Wildcard widget (`vega` or `vega-lite`).
 * - `vega-lite` is concise and recommended for most visualizations.
 * - `vega` provides lower-level grammar control.
 */

export type WildcardSpecificationType =
  | typeof VEGA
  | typeof VEGA_LITE
  | UnparsedObject;
export const VEGA = "vega";
export const VEGA_LITE = "vega-lite";
