/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CohortScopeTarget } from "./CohortScopeTarget";
import { CohortScopeType } from "./CohortScopeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Specifies a computation scope targeting an entire cohort (row-level computation).
 * This can be either a specific cohort index or a weighted average of all cohorts.
 */
export class CohortScope {
  /**
   * Cohort Scope Target.
   */
  "target": CohortScopeTarget;
  /**
   * Type discriminator.
   */
  "type": CohortScopeType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    target: {
      baseName: "target",
      type: "CohortScopeTarget",
      required: true,
    },
    type: {
      baseName: "type",
      type: "CohortScopeType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CohortScope.attributeTypeMap;
  }

  public constructor() {}
}
