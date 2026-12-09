/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Current daily cost of the resource, the same amount as the `@daily_cost` attribute. Multiply by 30
 * for a monthly amount or by 365 for a yearly amount.
 */
export class CostRecommendationDataAttributesDailyCost {
  /**
   * Numeric amount of the daily cost.
   */
  "amount": number;
  /**
   * ISO 4217 currency code for the amount, the organization's Cloud Cost Management display currency
   * (the `@daily_cost_currency` attribute).
   */
  "currency": string;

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
    amount: {
      baseName: "amount",
      type: "number",
      required: true,
      format: "double",
    },
    currency: {
      baseName: "currency",
      type: "string",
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
    return CostRecommendationDataAttributesDailyCost.attributeTypeMap;
  }

  public constructor() {}
}
