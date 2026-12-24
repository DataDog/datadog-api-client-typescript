/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Monitor Summary Widget Definition Last Triggered Format.
 */

export type MonitorSummaryWidgetDefinitionLastTriggeredFormat =
  | typeof BOTH
  | typeof RELATIVE
  | typeof ABSOLUTE
  | UnparsedObject;
export const BOTH = "both";
export const RELATIVE = "relative";
export const ABSOLUTE = "absolute";
