/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A status other than `deleted`. To save: a new entry must be `enabled` or `disabled`, and `pending_approval`
 * is only accepted when updating an entry that is already pending.
 */

export type SecurityAgentSituationalKnowledgeNonDeletedStatus =
  | typeof PENDING_APPROVAL
  | typeof ENABLED
  | typeof DISABLED
  | UnparsedObject;
export const PENDING_APPROVAL = "pending_approval";
export const ENABLED = "enabled";
export const DISABLED = "disabled";
