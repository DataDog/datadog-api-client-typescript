/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CommitmentsAzurePrePurchasePlanStatus } from "./CommitmentsAzurePrePurchasePlanStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Azure pre-purchase plan details. Costs are in the unit given by `meta.cost_unit`.
 */
export class CommitmentsAzurePrePurchasePlanCommitment {
  /**
   * The product order ID of the plan.
   */
  "commitmentId": string;
  /**
   * The purchase cost of the plan. `null` when unknown.
   */
  "cost": number | null;
  /**
   * The discount on the list value of the purchased units, from 0 to 100. `null` when it cannot be derived.
   */
  "discount": number | null;
  /**
   * The last day of the plan. Omitted when unknown.
   */
  "expirationDate"?: string;
  /**
   * The display name of the plan.
   */
  "name": string;
  /**
   * The number of units purchased. `null` when unknown.
   */
  "purchasedUnits": number | null;
  /**
   * The savings realized during the requested time range. `null` when unknown.
   */
  "realizedSavingsInPeriod": number | null;
  /**
   * The cost left to use at the end of the requested time range. `null` when unknown.
   */
  "remaining": number | null;
  /**
   * The percentage of the cost left to use, from 0 to 100. `null` when unknown.
   */
  "remainingPercent": number | null;
  /**
   * The start date of the plan. Omitted when unknown.
   */
  "startDate"?: string;
  /**
   * Status of an Azure pre-purchase plan. `null` when the expiration date is unknown.
   */
  "status": CommitmentsAzurePrePurchasePlanStatus | null;
  /**
   * The plan term in whole months. Omitted when the term is unknown.
   */
  "termLengthMonths"?: Int64;
  /**
   * The Azure meter category of the plan.
   */
  "type": string;
  /**
   * The label of the purchased units. `null` when unknown.
   */
  "unitLabel": string | null;
  /**
   * The cost used from the purchase to the end of the requested time range. `null` when unknown.
   */
  "used": number | null;
  /**
   * The cost used during the requested time range. `null` when unknown.
   */
  "usedInPeriod": number | null;
  /**
   * The cost an expired plan left unused. `0` for an active plan, and `null` when unknown.
   */
  "wasted": number | null;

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
    commitmentId: {
      baseName: "commitment_id",
      type: "string",
      required: true,
    },
    cost: {
      baseName: "cost",
      type: "number",
      required: true,
      format: "double",
    },
    discount: {
      baseName: "discount",
      type: "number",
      required: true,
      format: "double",
    },
    expirationDate: {
      baseName: "expiration_date",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    purchasedUnits: {
      baseName: "purchased_units",
      type: "number",
      required: true,
      format: "double",
    },
    realizedSavingsInPeriod: {
      baseName: "realized_savings_in_period",
      type: "number",
      required: true,
      format: "double",
    },
    remaining: {
      baseName: "remaining",
      type: "number",
      required: true,
      format: "double",
    },
    remainingPercent: {
      baseName: "remaining_percent",
      type: "number",
      required: true,
      format: "double",
    },
    startDate: {
      baseName: "start_date",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "CommitmentsAzurePrePurchasePlanStatus",
      required: true,
    },
    termLengthMonths: {
      baseName: "term_length_months",
      type: "number",
      format: "int64",
    },
    type: {
      baseName: "type",
      type: "string",
      required: true,
    },
    unitLabel: {
      baseName: "unit_label",
      type: "string",
      required: true,
    },
    used: {
      baseName: "used",
      type: "number",
      required: true,
      format: "double",
    },
    usedInPeriod: {
      baseName: "used_in_period",
      type: "number",
      required: true,
      format: "double",
    },
    wasted: {
      baseName: "wasted",
      type: "number",
      required: true,
      format: "double",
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
    return CommitmentsAzurePrePurchasePlanCommitment.attributeTypeMap;
  }

  public constructor() {}
}
