/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Coverage type for a `MANAGED` holdout.
 */

export type ExperimentsHoldoutFilterType =
  | typeof GLOBAL
  | typeof SELECTIVE
  | UnparsedObject;
export const GLOBAL = "GLOBAL";
export const SELECTIVE = "SELECTIVE";
