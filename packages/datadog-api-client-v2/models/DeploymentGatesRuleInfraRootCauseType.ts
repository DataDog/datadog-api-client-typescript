/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The type identifier for an infrastructure root cause.
 */

export type DeploymentGatesRuleInfraRootCauseType =
  | typeof INFRA
  | UnparsedObject;
export const INFRA = "infra";
