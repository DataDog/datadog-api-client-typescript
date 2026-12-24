/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextFormatReplaceAllType } from "./TextFormatReplaceAllType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Text Format Replace All.
 */
export class TextFormatReplaceAll {
  /**
   * Type discriminator.
   */
  "type": TextFormatReplaceAllType;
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
    type: {
      baseName: "type",
      type: "TextFormatReplaceAllType",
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
    return TextFormatReplaceAll.attributeTypeMap;
  }

  public constructor() {}
}
