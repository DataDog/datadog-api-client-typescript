/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleIncludedExecutionStateAttributes } from "./RuleIncludedExecutionStateAttributes";
import { RuleIncludedExecutionStateType } from "./RuleIncludedExecutionStateType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The latest evaluation and indexing of a rule, returned with `include=execution_state`.
 * After a change to a rule, its outcomes are up to date once `indexing` has a `completed_at` later than the change, and `evaluation` too for a `ddsql` rule.
 * Returned only for rules that have run at least once. Its ID is the ID of the rule.
 */
export class RuleIncludedExecutionState {
  /**
   * Attributes of a rule execution state.
   */
  "attributes"?: RuleIncludedExecutionStateAttributes;
  /**
   * The unique ID for a scorecard rule.
   */
  "id": string;
  /**
   * The JSON:API type for a rule execution state.
   */
  "type": RuleIncludedExecutionStateType;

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
      type: "RuleIncludedExecutionStateAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RuleIncludedExecutionStateType",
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
    return RuleIncludedExecutionState.attributeTypeMap;
  }

  public constructor() {}
}
