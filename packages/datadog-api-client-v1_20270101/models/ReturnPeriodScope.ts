/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ReturnPeriodScopeTarget } from "./ReturnPeriodScopeTarget";
import { ReturnPeriodScopeType } from "./ReturnPeriodScopeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Specifies a computation scope targeting a return period (column-level computation).
 * This can only be a specific return period index.
 */
export class ReturnPeriodScope {
  /**
   * Return Period Scope Target.
   */
  "target": ReturnPeriodScopeTarget;
  /**
   * Type discriminator.
   */
  "type": ReturnPeriodScopeType;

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
      type: "ReturnPeriodScopeTarget",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ReturnPeriodScopeType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ReturnPeriodScope.attributeTypeMap;
  }

  public constructor() {}
}
