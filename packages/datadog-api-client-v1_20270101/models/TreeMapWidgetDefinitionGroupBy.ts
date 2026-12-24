/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Grouping for process-memory treemaps: `process`, `user`, or `family`.
 */

export type TreeMapWidgetDefinitionGroupBy =
  | typeof PROCESS
  | typeof USER
  | typeof FAMILY
  | UnparsedObject;
export const PROCESS = "process";
export const USER = "user";
export const FAMILY = "family";
