/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextMatchStartsWithType } from "./TextMatchStartsWithType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Text Match Starts With.
 */
export class TextMatchStartsWith {
  /**
   * Type discriminator.
   */
  "type": TextMatchStartsWithType;
  /**
   * Value.
   */
  "value": string;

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
      type: "TextMatchStartsWithType",
      required: true,
    },
    value: {
      baseName: "value",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TextMatchStartsWith.attributeTypeMap;
  }

  public constructor() {}
}
