/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Group by column definition for entity grouping.
 * Specifies how to extract grouping values from entity tables.
 */
export class HostmapGroupBy {
  /**
   * Column name (e.g., 'cloud_provider', 'tags', 'labels')
   */
  "column": string;
  /**
   * Key within the column. Relevant for nested columns like hstore (e.g., 'service' within 'tags')
   */
  "key"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    column: {
      baseName: "column",
      type: "string",
      required: true,
    },
    key: {
      baseName: "key",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HostmapGroupBy.attributeTypeMap;
  }

  public constructor() {}
}
