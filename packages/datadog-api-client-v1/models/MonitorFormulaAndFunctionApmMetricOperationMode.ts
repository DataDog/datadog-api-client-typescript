/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Operation mode used for aggregate operation values.
 */

export type MonitorFormulaAndFunctionApmMetricOperationMode =
  | typeof UNION
  | typeof PRIMARY
  | UnparsedObject;
export const UNION = "union";
export const PRIMARY = "primary";
