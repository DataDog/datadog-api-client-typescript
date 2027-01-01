/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OutcomeIncludedEntity } from "./OutcomeIncludedEntity";
import { OutcomesResponseIncludedItem } from "./OutcomesResponseIncludedItem";
import { RuleIncludedEntityScope } from "./RuleIncludedEntityScope";
import { RuleIncludedExecutionState } from "./RuleIncludedExecutionState";
import { RuleIncludedScorecard } from "./RuleIncludedScorecard";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A resource related to an outcome.
 */

export type OutcomesResponseIncludedResource =
  | OutcomesResponseIncludedItem
  | OutcomeIncludedEntity
  | RuleIncludedScorecard
  | RuleIncludedExecutionState
  | RuleIncludedEntityScope
  | UnparsedObject;
