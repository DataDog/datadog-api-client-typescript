/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CohortScopeTargetAggregationType } from "./CohortScopeTargetAggregationType";
import { CohortScopeTargetAggregationValue } from "./CohortScopeTargetAggregationValue";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Cohort Scope Target Aggregation.
 */
export class CohortScopeTargetAggregation {
  /**
   * Aggregation target discriminator for a cohort scope target.
   */
  "type": CohortScopeTargetAggregationType;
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
      type: "CohortScopeTargetAggregationType",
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
    return CohortScopeTargetAggregation.attributeTypeMap;
  }

  public constructor() {}
}
