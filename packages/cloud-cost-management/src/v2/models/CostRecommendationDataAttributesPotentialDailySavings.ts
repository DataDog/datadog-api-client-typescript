import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Estimated daily savings if the recommendation is applied, the same amount as the
 * `@potential_daily_savings` attribute. Multiply by 30 for a monthly amount or by 365 for a yearly
 * amount. For the amount in the currency of the cloud bill, add
 * `@potential_daily_savings_details.bill.*` to the search `projection`.
 */
export class CostRecommendationDataAttributesPotentialDailySavings {
  /**
   * Numeric amount of the potential daily savings.
   */
  "amount"?: number;
  /**
   * ISO 4217 currency code for the amount, the organization's Cloud Cost Management display currency
   * (the `@potential_daily_savings_currency` attribute). It is the same currency as `daily_cost` and
   * the monetary computes of `AggregateCostRecommendations`.
   */
  "currency"?: string;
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
      format: "double",
    },
    currency: {
      baseName: "currency",
      type: "string",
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
    return CostRecommendationDataAttributesPotentialDailySavings.attributeTypeMap;
  }

  public constructor() {}
}
