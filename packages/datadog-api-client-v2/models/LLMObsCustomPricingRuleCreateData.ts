/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingRuleCreateAttributes } from "./LLMObsCustomPricingRuleCreateAttributes";
import { LLMObsCustomPricingRuleType } from "./LLMObsCustomPricingRuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data object of a create custom pricing rule request.
 */
export class LLMObsCustomPricingRuleCreateData {
  /**
   * Attributes of a new custom pricing rule. Rate fields are in USD per 1M tokens (`*_mtok`)
   * or USD per 1,000 calls (`*_kcall`), between 0 and 5000. A rate left out isn't set by the rule,
   * so spans fall back to the next matching rule or the public rate.
   */
  "attributes": LLMObsCustomPricingRuleCreateAttributes;
  /**
   * Resource type of a custom pricing rule.
   */
  "type": LLMObsCustomPricingRuleType;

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
      type: "LLMObsCustomPricingRuleCreateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "LLMObsCustomPricingRuleType",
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
    return LLMObsCustomPricingRuleCreateData.attributeTypeMap;
  }

  public constructor() {}
}
