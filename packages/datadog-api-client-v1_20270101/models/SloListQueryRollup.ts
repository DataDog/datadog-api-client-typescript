/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SloListQueryRollupType } from "./SloListQueryRollupType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Slo List Query Rollup.
 */
export class SloListQueryRollup {
  /**
   * Type discriminator.
   */
  "type": SloListQueryRollupType;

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
      type: "SloListQueryRollupType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SloListQueryRollup.attributeTypeMap;
  }

  public constructor() {}
}
