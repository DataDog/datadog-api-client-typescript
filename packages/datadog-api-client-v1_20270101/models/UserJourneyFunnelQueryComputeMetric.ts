/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * User Journey Funnel Query Compute Metric.
 */

export type UserJourneyFunnelQueryComputeMetric =
  | typeof USR_ID
  | typeof SESSION_ID
  | typeof DD_CONVERSION_RATE
  | typeof DD_CONVERSION
  | UnparsedObject;
export const USR_ID = "@usr.id";
export const SESSION_ID = "@session.id";
export const DD_CONVERSION_RATE = "__dd.conversion_rate";
export const DD_CONVERSION = "__dd.conversion";
