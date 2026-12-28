/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingRuleType } from "./LLMObsCustomPricingRuleType";
import { LLMObsCustomPricingRuleUpdateAttributes } from "./LLMObsCustomPricingRuleUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data object of an update custom pricing rule request.
 */
export class LLMObsCustomPricingRuleUpdateData {
  /**
   * Fields to change on a custom pricing rule, applied as a JSON merge patch: a field left out
   * keeps its value, and `null` clears it. `rule_type`, `provider_id`, `model_id`, and
   * `service_tier` can't change; if sent, they must match the stored rule. A provider-wide rule
   * has no `model_id`, so only an omitted `model_id` or `null` matches it.
   */
  "attributes": LLMObsCustomPricingRuleUpdateAttributes;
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
      type: "LLMObsCustomPricingRuleUpdateAttributes",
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
    return LLMObsCustomPricingRuleUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
