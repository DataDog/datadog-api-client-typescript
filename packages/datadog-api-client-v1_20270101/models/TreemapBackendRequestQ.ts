/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TreemapRequestStyle } from "./TreemapRequestStyle";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Treemap Backend Request Q.
 */
export class TreemapBackendRequestQ {
  /**
   * Process query string (not a metrics query string).
   */
  "q": string;
  /**
   * Treemap Request Style.
   */
  "style"?: TreemapRequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    q: {
      baseName: "q",
      type: "string",
      required: true,
    },
    style: {
      baseName: "style",
      type: "TreemapRequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TreemapBackendRequestQ.attributeTypeMap;
  }

  public constructor() {}
}
