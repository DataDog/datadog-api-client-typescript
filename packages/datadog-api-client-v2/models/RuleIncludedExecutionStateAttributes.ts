/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleExecutionLifecycle } from "./RuleExecutionLifecycle";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a rule execution state.
 */
export class RuleIncludedExecutionStateAttributes {
  /**
   * The latest run of one step of a rule execution. `evaluation` computes the outcomes of the rule; `indexing` makes them visible in scores and campaigns.
   */
  "evaluation"?: RuleExecutionLifecycle;
  /**
   * The latest run of one step of a rule execution. `evaluation` computes the outcomes of the rule; `indexing` makes them visible in scores and campaigns.
   */
  "indexing"?: RuleExecutionLifecycle;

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
    evaluation: {
      baseName: "evaluation",
      type: "RuleExecutionLifecycle",
    },
    indexing: {
      baseName: "indexing",
      type: "RuleExecutionLifecycle",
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
    return RuleIncludedExecutionStateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
