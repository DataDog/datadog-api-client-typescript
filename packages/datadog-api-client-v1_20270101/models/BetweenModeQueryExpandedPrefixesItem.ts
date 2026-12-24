/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Between Mode Query Expanded Prefixes Item.
 */
export class BetweenModeQueryExpandedPrefixesItem {
  /**
   * Events.
   */
  "events": Array<string>;
  /**
   * Path limit.
   */
  "pathLimit"?: number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    events: {
      baseName: "events",
      type: "Array<string>",
      required: true,
    },
    pathLimit: {
      baseName: "path_limit",
      type: "number",
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return BetweenModeQueryExpandedPrefixesItem.attributeTypeMap;
  }

  public constructor() {}
}
