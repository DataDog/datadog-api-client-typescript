/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextFormatReplace } from "./TextFormatReplace";
import { TextMatch } from "./TextMatch";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Text Replacement Rule.
 */
export class TextReplacementRule {
  /**
   * Text Match.
   */
  "match": TextMatch;
  /**
   * Text replacement rule for widget labels.
   */
  "replace"?: TextFormatReplace;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    match: {
      baseName: "match",
      type: "TextMatch",
      required: true,
    },
    replace: {
      baseName: "replace",
      type: "TextFormatReplace",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TextReplacementRule.attributeTypeMap;
  }

  public constructor() {}
}
