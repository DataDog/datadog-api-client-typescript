/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextMatchDoesNotContainType } from "./TextMatchDoesNotContainType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Text Match Does Not Contain.
 */
export class TextMatchDoesNotContain {
  /**
   * Type discriminator.
   */
  "type": TextMatchDoesNotContainType;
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
      type: "TextMatchDoesNotContainType",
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
    return TextMatchDoesNotContain.attributeTypeMap;
  }

  public constructor() {}
}
