/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricAgentFilteringRuleType } from "./MetricAgentFilteringRuleType";
import { MetricFilteringRuleMutationAttributes } from "./MetricFilteringRuleMutationAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Agent filtering rule mutation result.
 */
export class MetricAgentFilteringRuleMutationResult {
  /**
   * Result of a create, replace, or update of a filtering rule.
   */
  "attributes": MetricFilteringRuleMutationAttributes;
  /**
   * Rule ID.
   */
  "id": string;
  /**
   * Agent filtering rule resource type.
   */
  "type": MetricAgentFilteringRuleType;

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
      type: "MetricFilteringRuleMutationAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MetricAgentFilteringRuleType",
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
    return MetricAgentFilteringRuleMutationResult.attributeTypeMap;
  }

  public constructor() {}
}
