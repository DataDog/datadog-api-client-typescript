/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The contributor type these statistics describe.
 */

export type EntityRiskContributorStatsElementType =
  | typeof SIGNALS
  | typeof MISCONFIGURATIONS
  | typeof IDENTITY_RISKS
  | UnparsedObject;
export const SIGNALS = "signals";
export const MISCONFIGURATIONS = "misconfigurations";
export const IDENTITY_RISKS = "identity_risks";
