/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The contributor type.
 */

export type EntityRiskContributorType =
  | typeof DETECTION_RULE
  | typeof MISCONFIGURATION
  | typeof IDENTITY_RISK
  | UnparsedObject;
export const DETECTION_RULE = "detection_rule";
export const MISCONFIGURATION = "misconfiguration";
export const IDENTITY_RISK = "identity_risk";
