/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The stored SLO burn-rate snapshot, if available. This detail is returned when you get a single journey and can be omitted from search results. An omitted numeric field doesn't mean the value is zero.
 */
export class DemJourneyBurnRateSnapshot {
  /**
   * The percentage of the error budget consumed over the snapshot window. For example, `12.5` means 12.5% of the budget is consumed. Values above 100 indicate that the budget is exceeded.
   */
  "errorBudgetConsumed"?: number;
  /**
   * The time this snapshot was computed or stored, if available. Use this value to assess the freshness of the snapshot, independent of the requested analysis window.
   */
  "indexedAt"?: Date;
  /**
   * Window over which this burn rate and budget-consumed value were computed.
   */
  "timeframe"?: string;
  /**
   * The burn rate as a multiple of the sustainable error rate. A value of 1 means the error budget is being consumed at exactly the sustainable rate. This value isn't a percentage of budget consumed.
   */
  "value"?: number;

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
    errorBudgetConsumed: {
      baseName: "error_budget_consumed",
      type: "number",
      format: "double",
    },
    indexedAt: {
      baseName: "indexed_at",
      type: "Date",
      format: "date-time",
    },
    timeframe: {
      baseName: "timeframe",
      type: "string",
    },
    value: {
      baseName: "value",
      type: "number",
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
    return DemJourneyBurnRateSnapshot.attributeTypeMap;
  }

  public constructor() {}
}
