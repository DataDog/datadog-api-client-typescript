/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Resource type for bulk updating Bits Security Analyst detection rule activations.
 */

export type SecurityAgentRuleActivationsBulkUpdateType =
  | typeof RULE_ACTIVATIONS_BULK_UPDATE
  | UnparsedObject;
export const RULE_ACTIVATIONS_BULK_UPDATE = "rule_activations_bulk_update";
