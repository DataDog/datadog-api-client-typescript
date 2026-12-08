/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Status of the remediation group: `triage` when the group has no case, or `open`, `in_progress`, or `closed`,
 * following the status of its case.
 */

export type RemediationGroupStatus =
  | typeof TRIAGE
  | typeof OPEN
  | typeof IN_PROGRESS
  | typeof CLOSED
  | UnparsedObject;
export const TRIAGE = "triage";
export const OPEN = "open";
export const IN_PROGRESS = "in_progress";
export const CLOSED = "closed";
