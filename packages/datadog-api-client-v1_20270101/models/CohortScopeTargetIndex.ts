/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CohortScopeTargetIndexType } from "./CohortScopeTargetIndexType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Cohort Scope Target Index.
 */
export class CohortScopeTargetIndex {
  /**
   * Index target discriminator for a cohort scope target.
   */
  "type": CohortScopeTargetIndexType;
  /**
   * Value.
   */
  "value": number;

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
      type: "CohortScopeTargetIndexType",
      required: true,
    },
    value: {
      baseName: "value",
      type: "number",
      required: true,
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CohortScopeTargetIndex.attributeTypeMap;
  }

  public constructor() {}
}
