/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RoutingRuleAction } from "./RoutingRuleAction";
import { RoutingRuleTransformation } from "./RoutingRuleTransformation";
import { TimeRestrictions } from "./TimeRestrictions";
import { Urgency } from "./Urgency";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Defines the configurable attributes of a routing rule, such as actions, query, time restriction, and urgency.
 */
export class RoutingRuleAttributes {
  /**
   * Specifies the list of actions to perform when the routing rule matches.
   */
  "actions"?: Array<RoutingRuleAction>;
  /**
   * Defines the query or condition that triggers this routing rule.
   */
  "query"?: string;
  /**
   * Time windows during which the routing rule can match, expressed as local days and times in `time_zone`. Outside these windows, the rule does not match and routing continues to subsequent rules; the Page is not held by this restriction. This is mutually exclusive with the action-level `support_hours` field.
   */
  "timeRestriction"?: TimeRestrictions;
  /**
   * Transformations to apply when this routing rule matches. A rule can include up to five transformations.
   */
  "transformations"?: Array<RoutingRuleTransformation>;
  /**
   * Specifies the level of urgency for a routing rule (low, high, or dynamic).
   */
  "urgency"?: Urgency;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    actions: {
      baseName: "actions",
      type: "Array<RoutingRuleAction>",
    },
    query: {
      baseName: "query",
      type: "string",
    },
    timeRestriction: {
      baseName: "time_restriction",
      type: "TimeRestrictions",
    },
    transformations: {
      baseName: "transformations",
      type: "Array<RoutingRuleTransformation>",
    },
    urgency: {
      baseName: "urgency",
      type: "Urgency",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RoutingRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
