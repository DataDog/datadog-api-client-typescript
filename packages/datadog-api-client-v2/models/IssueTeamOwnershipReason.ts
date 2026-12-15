/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Why the team owns the issue: `manual` when a user added it, `codeowners` from the repository's CODEOWNERS file,
 * or `attribute` from the `team` attribute of the issue's errors.
 */

export type IssueTeamOwnershipReason =
  | typeof MANUAL
  | typeof CODEOWNERS
  | typeof ATTRIBUTE
  | UnparsedObject;
export const MANUAL = "manual";
export const CODEOWNERS = "codeowners";
export const ATTRIBUTE = "attribute";
