/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BudgetAttributesCosts } from "./BudgetAttributesCosts";
import { BudgetAttributesCostsUnit } from "./BudgetAttributesCostsUnit";
import { BudgetWithEntriesDataAttributesEntriesItems } from "./BudgetWithEntriesDataAttributesEntriesItems";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of a budget.
 */
export class BudgetAttributes {
  /**
   * Aggregated cost data for the budget over the requested period.
   */
  "costs"?: BudgetAttributesCosts;
  /**
   * The end of the period used to compute cost data, in milliseconds since epoch.
   */
  "costsPeriodEnd"?: Int64;
  /**
   * The start of the period used to compute cost data, in milliseconds since epoch.
   */
  "costsPeriodStart"?: Int64;
  /**
   * The unit used for all cost values in the response.
   */
  "costsUnit"?: BudgetAttributesCostsUnit;
  /**
   * The timestamp when the budget was created.
   */
  "createdAt"?: Int64;
  /**
   * The id of the user that created the budget.
   */
  "createdBy"?: string;
  /**
   * The month when the budget ends.
   */
  "endMonth"?: Int64;
  /**
   * The list of monthly budget entries.
   */
  "entries"?: Array<BudgetWithEntriesDataAttributesEntriesItems>;
  /**
   * The identifier of the budget to update, as an alternative to `data.id`.
   * Omit both identifiers to create a new budget.
   * Only used in requests; the response returns the identifier in `data.id`.
   * If both are provided, `data.attributes.id` takes precedence.
   */
  "id"?: string;
  /**
   * The cost query used to track against the budget.
   */
  "metricsQuery"?: string;
  /**
   * The name of the budget.
   */
  "name"?: string;
  /**
   * The id of the org the budget belongs to.
   */
  "orgId"?: Int64;
  /**
   * The month when the budget starts.
   */
  "startMonth"?: Int64;
  /**
   * The tag keys used to group costs for the budget.
   */
  "tags"?: Array<string>;
  /**
   * The sum of all budget entries' amounts.
   */
  "totalAmount"?: number;
  /**
   * The timestamp when the budget was last updated.
   */
  "updatedAt"?: Int64;
  /**
   * The id of the user that created the budget.
   */
  "updatedBy"?: string;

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
    costs: {
      baseName: "costs",
      type: "BudgetAttributesCosts",
    },
    costsPeriodEnd: {
      baseName: "costs_period_end",
      type: "number",
      format: "int64",
    },
    costsPeriodStart: {
      baseName: "costs_period_start",
      type: "number",
      format: "int64",
    },
    costsUnit: {
      baseName: "costs_unit",
      type: "BudgetAttributesCostsUnit",
    },
    createdAt: {
      baseName: "created_at",
      type: "number",
      format: "int64",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
    },
    endMonth: {
      baseName: "end_month",
      type: "number",
      format: "int64",
    },
    entries: {
      baseName: "entries",
      type: "Array<BudgetWithEntriesDataAttributesEntriesItems>",
    },
    id: {
      baseName: "id",
      type: "string",
    },
    metricsQuery: {
      baseName: "metrics_query",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    orgId: {
      baseName: "org_id",
      type: "number",
      format: "int64",
    },
    startMonth: {
      baseName: "start_month",
      type: "number",
      format: "int64",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    totalAmount: {
      baseName: "total_amount",
      type: "number",
      format: "double",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "number",
      format: "int64",
    },
    updatedBy: {
      baseName: "updated_by",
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
    return BudgetAttributes.attributeTypeMap;
  }

  public constructor() {}
}
