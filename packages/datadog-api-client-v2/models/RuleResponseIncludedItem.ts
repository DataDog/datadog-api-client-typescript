/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleIncludedEntityScope } from "./RuleIncludedEntityScope";
import { RuleIncludedExecutionState } from "./RuleIncludedExecutionState";
import { RuleIncludedPolicyScopeDiagnostics } from "./RuleIncludedPolicyScopeDiagnostics";
import { RuleIncludedScorecard } from "./RuleIncludedScorecard";
import { RuleIncludedTemplate } from "./RuleIncludedTemplate";
import { ScorecardIncludedPolicyScope } from "./ScorecardIncludedPolicyScope";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A resource related to a rule.
 */

export type RuleResponseIncludedItem =
  | RuleIncludedScorecard
  | ScorecardIncludedPolicyScope
  | RuleIncludedPolicyScopeDiagnostics
  | RuleIncludedEntityScope
  | RuleIncludedTemplate
  | RuleIncludedExecutionState
  | UnparsedObject;
