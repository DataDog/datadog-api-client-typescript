/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RetentionSearchCohortCriteria } from "./RetentionSearchCohortCriteria";
import { RetentionSearchFilters } from "./RetentionSearchFilters";
import { RetentionSearchRetentionEntity } from "./RetentionSearchRetentionEntity";
import { RetentionSearchReturnCondition } from "./RetentionSearchReturnCondition";
import { RetentionSearchReturnCriteria } from "./RetentionSearchReturnCriteria";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Retention Search.
 */
export class RetentionSearch {
  /**
   * Retention Search Cohort Criteria.
   */
  "cohortCriteria": RetentionSearchCohortCriteria;
  /**
   * Retention Search Filters.
   */
  "filters"?: RetentionSearchFilters;
  /**
   * The entity type used to track retention, either users (`@usr.id`) or accounts (`@account.id`).
   * This determines how unique visitors are counted.
   */
  "retentionEntity": RetentionSearchRetentionEntity;
  /**
   * Defines the condition for a successful return:
   * - conversion_on: The entity returned exactly within the return period
   * - conversion_on_or_after: The entity returned on or after the specified return period
   */
  "returnCondition": RetentionSearchReturnCondition;
  /**
   * Retention Search Return Criteria.
   */
  "returnCriteria"?: RetentionSearchReturnCriteria;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    cohortCriteria: {
      baseName: "cohort_criteria",
      type: "RetentionSearchCohortCriteria",
      required: true,
    },
    filters: {
      baseName: "filters",
      type: "RetentionSearchFilters",
    },
    retentionEntity: {
      baseName: "retention_entity",
      type: "RetentionSearchRetentionEntity",
      required: true,
    },
    returnCondition: {
      baseName: "return_condition",
      type: "RetentionSearchReturnCondition",
      required: true,
    },
    returnCriteria: {
      baseName: "return_criteria",
      type: "RetentionSearchReturnCriteria",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RetentionSearch.attributeTypeMap;
  }

  public constructor() {}
}
