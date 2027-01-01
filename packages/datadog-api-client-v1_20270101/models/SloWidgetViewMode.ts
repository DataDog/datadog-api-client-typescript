/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Slo Widget View Mode.
 */

export type SloWidgetViewMode =
  | typeof OVERALL
  | typeof BOTH
  | typeof COMPONENT
  | UnparsedObject;
export const OVERALL = "overall";
export const BOTH = "both";
export const COMPONENT = "component";
