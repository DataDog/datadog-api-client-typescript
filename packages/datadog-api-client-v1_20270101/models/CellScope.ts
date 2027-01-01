/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CellScopeCohortTarget } from "./CellScopeCohortTarget";
import { CellScopeReturnPeriodTarget } from "./CellScopeReturnPeriodTarget";
import { CellScopeType } from "./CellScopeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Specifies a computation scope targeting a specific retention cell (cohort/return-period combination).
 */
export class CellScope {
  /**
   * Cell Scope Cohort Target.
   */
  "cohortTarget": CellScopeCohortTarget;
  /**
   * Cell Scope Return Period Target.
   */
  "returnPeriodTarget": CellScopeReturnPeriodTarget;
  /**
   * Type discriminator.
   */
  "type": CellScopeType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    cohortTarget: {
      baseName: "cohort_target",
      type: "CellScopeCohortTarget",
      required: true,
    },
    returnPeriodTarget: {
      baseName: "return_period_target",
      type: "CellScopeReturnPeriodTarget",
      required: true,
    },
    type: {
      baseName: "type",
      type: "CellScopeType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CellScope.attributeTypeMap;
  }

  public constructor() {}
}
