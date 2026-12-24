/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ChangeDurationCustomTimeframeType } from "./ChangeDurationCustomTimeframeType";
import { FixedSpan2 } from "./FixedSpan2";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Change Duration Custom Timeframe.
 */
export class ChangeDurationCustomTimeframe {
  /**
   * Fixed Span2.
   */
  "customTimeframe": FixedSpan2;
  /**
   * Type discriminator.
   */
  "type": ChangeDurationCustomTimeframeType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    customTimeframe: {
      baseName: "custom_timeframe",
      type: "FixedSpan2",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ChangeDurationCustomTimeframeType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ChangeDurationCustomTimeframe.attributeTypeMap;
  }

  public constructor() {}
}
