/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The current operational status of a content pack.
 */

export type SecurityMonitoringContentPackStatus =
  | typeof INSTALL
  | typeof ACTIVATE
  | typeof INITIALIZING
  | typeof ACTIVE
  | typeof WARNING
  | typeof BROKEN
  | typeof NOT_CONFIGURED
  | typeof UNRESOLVED
  | UnparsedObject;
export const INSTALL = "install";
export const ACTIVATE = "activate";
export const INITIALIZING = "initializing";
export const ACTIVE = "active";
export const WARNING = "warning";
export const BROKEN = "broken";
export const NOT_CONFIGURED = "not_configured";
export const UNRESOLVED = "unresolved";
