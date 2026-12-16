/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RoutingRuleAddTagsTransformation } from "./RoutingRuleAddTagsTransformation";
import { RoutingRuleAppendTransformation } from "./RoutingRuleAppendTransformation";
import { RoutingRuleLowercaseTransformation } from "./RoutingRuleLowercaseTransformation";
import { RoutingRulePrependTransformation } from "./RoutingRulePrependTransformation";
import { RoutingRuleReplaceTransformation } from "./RoutingRuleReplaceTransformation";
import { RoutingRuleUppercaseTransformation } from "./RoutingRuleUppercaseTransformation";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Defines a transformation applied to a Page by a routing rule.
 */

export type RoutingRuleTransformation =
  | RoutingRuleAddTagsTransformation
  | RoutingRuleLowercaseTransformation
  | RoutingRuleUppercaseTransformation
  | RoutingRulePrependTransformation
  | RoutingRuleReplaceTransformation
  | RoutingRuleAppendTransformation
  | UnparsedObject;
