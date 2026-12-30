/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OutcomeIncludedRuleExecutionState } from "./OutcomeIncludedRuleExecutionState";
import { RelationshipToRuleData } from "./RelationshipToRuleData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Resources related to the included rule.
 */
export class OutcomeIncludedRuleRelationships {
  /**
   * The execution state of the rule, returned with `include=rule,execution_state`. The resource is in `included`.
   */
  "executionState"?: OutcomeIncludedRuleExecutionState;
  /**
   * Relationship data for a rule.
   */
  "scorecard"?: RelationshipToRuleData;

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
    executionState: {
      baseName: "execution_state",
      type: "OutcomeIncludedRuleExecutionState",
    },
    scorecard: {
      baseName: "scorecard",
      type: "RelationshipToRuleData",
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
    return OutcomeIncludedRuleRelationships.attributeTypeMap;
  }

  public constructor() {}
}
