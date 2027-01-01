/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CellScopeCohortTargetAggregationType } from "./CellScopeCohortTargetAggregationType";
import { CohortScopeTargetAggregationValue } from "./CohortScopeTargetAggregationValue";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Cell Scope Cohort Target Aggregation.
 */
export class CellScopeCohortTargetAggregation {
  /**
   * Aggregation target discriminator for a cell-scope cohort target.
   */
  "type": CellScopeCohortTargetAggregationType;
  /**
   * Cohort Scope Target Aggregation Value.
   */
  "value": CohortScopeTargetAggregationValue;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    type: {
      baseName: "type",
      type: "CellScopeCohortTargetAggregationType",
      required: true,
    },
    value: {
      baseName: "value",
      type: "CohortScopeTargetAggregationValue",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CellScopeCohortTargetAggregation.attributeTypeMap;
  }

  public constructor() {}
}
