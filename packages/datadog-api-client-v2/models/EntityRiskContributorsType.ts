/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Resource type.
 */

export type EntityRiskContributorsType =
  | typeof ENTITY_RISK_CONTRIBUTORS
  | UnparsedObject;
export const ENTITY_RISK_CONTRIBUTORS = "entity_risk_contributors";
