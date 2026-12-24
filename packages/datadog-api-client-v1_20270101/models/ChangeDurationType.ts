/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ChangeDurationTypeType } from "./ChangeDurationTypeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Change Duration Type.
 */
export class ChangeDurationType {
  /**
   * Type discriminator.
   */
  "type": ChangeDurationTypeType;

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
      type: "ChangeDurationTypeType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ChangeDurationType.attributeTypeMap;
  }

  public constructor() {}
}
