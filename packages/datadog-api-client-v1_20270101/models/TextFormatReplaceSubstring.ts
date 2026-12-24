/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextFormatReplaceSubstringType } from "./TextFormatReplaceSubstringType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Text Format Replace Substring.
 */
export class TextFormatReplaceSubstring {
  /**
   * Substring.
   */
  "substring": string;
  /**
   * Type discriminator.
   */
  "type": TextFormatReplaceSubstringType;
  /**
   * With.
   */
  "_with": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    substring: {
      baseName: "substring",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "TextFormatReplaceSubstringType",
      required: true,
    },
    _with: {
      baseName: "with",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TextFormatReplaceSubstring.attributeTypeMap;
  }

  public constructor() {}
}
