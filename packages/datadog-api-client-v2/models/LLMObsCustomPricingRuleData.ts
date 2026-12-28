/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingRuleAttributes } from "./LLMObsCustomPricingRuleAttributes";
import { LLMObsCustomPricingRuleType } from "./LLMObsCustomPricingRuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A custom pricing rule.
 */
export class LLMObsCustomPricingRuleData {
  /**
   * Attributes of a stored custom pricing rule. A rate that is `null` isn't set by the rule,
   * so spans fall back to the next matching rule or the public rate.
   */
  "attributes": LLMObsCustomPricingRuleAttributes;
  /**
   * The rule ID.
   */
  "id": string;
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
      type: "LLMObsCustomPricingRuleAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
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
    return LLMObsCustomPricingRuleData.attributeTypeMap;
  }

  public constructor() {}
}
