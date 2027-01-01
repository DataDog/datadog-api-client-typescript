/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OutcomeIncludedRuleRelationships } from "./OutcomeIncludedRuleRelationships";
import { OutcomesResponseIncludedRuleAttributes } from "./OutcomesResponseIncludedRuleAttributes";
import { RuleType } from "./RuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The rule of an outcome, returned with `include=rule`.
 */
export class OutcomesResponseIncludedItem {
  /**
   * Details of a rule.
   */
  "attributes"?: OutcomesResponseIncludedRuleAttributes;
  /**
   * The unique ID for a scorecard rule.
   */
  "id": string;
  /**
   * Resources related to the included rule.
   */
  "relationships"?: OutcomeIncludedRuleRelationships;
  /**
   * The JSON:API type for scorecard rules.
   */
  "type": RuleType;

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
    attributes: {
      baseName: "attributes",
      type: "OutcomesResponseIncludedRuleAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "OutcomeIncludedRuleRelationships",
    },
    type: {
      baseName: "type",
      type: "RuleType",
      required: true,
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
    return OutcomesResponseIncludedItem.attributeTypeMap;
  }

  public constructor() {}
}
