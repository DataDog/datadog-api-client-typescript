/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RetentionSearchCohortCriteriaTimeIntervalType } from "./RetentionSearchCohortCriteriaTimeIntervalType";
import { RetentionSearchCohortCriteriaTimeIntervalValue } from "./RetentionSearchCohortCriteriaTimeIntervalValue";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Retention Search Cohort Criteria Time Interval.
 */
export class RetentionSearchCohortCriteriaTimeInterval {
  /**
   * Type discriminator.
   */
  "type": RetentionSearchCohortCriteriaTimeIntervalType;
  /**
   * Retention Search Cohort Criteria Time Interval Value.
   */
  "value": RetentionSearchCohortCriteriaTimeIntervalValue;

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
      type: "RetentionSearchCohortCriteriaTimeIntervalType",
      required: true,
    },
    value: {
      baseName: "value",
      type: "RetentionSearchCohortCriteriaTimeIntervalValue",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RetentionSearchCohortCriteriaTimeInterval.attributeTypeMap;
  }

  public constructor() {}
}
