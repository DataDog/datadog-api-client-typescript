/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ChangeDirectionality } from "./ChangeDirectionality";
import { ChangeDuration } from "./ChangeDuration";
import { ChangeLayout } from "./ChangeLayout";
import { ChangeType } from "./ChangeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Comparison Request.
 */
export class ComparisonRequest {
  /**
   * Change Directionality.
   */
  "directionality"?: ChangeDirectionality;
  /**
   * Specifies the duration of the comparison period used to retrieve past data.
   * This defines how far back in time the comparison should look.
   *
   * If the `type` is set to `'custom_timeframe'`, then the `custom_timeframe` field
   * must also be provided to define the specific comparison range.
   */
  "duration": ChangeDuration;
  /**
   * Change Layout.
   */
  "layout"?: ChangeLayout;
  /**
   * Change Type.
   */
  "type"?: ChangeType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    directionality: {
      baseName: "directionality",
      type: "ChangeDirectionality",
    },
    duration: {
      baseName: "duration",
      type: "ChangeDuration",
      required: true,
    },
    layout: {
      baseName: "layout",
      type: "ChangeLayout",
    },
    type: {
      baseName: "type",
      type: "ChangeType",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ComparisonRequest.attributeTypeMap;
  }

  public constructor() {}
}
