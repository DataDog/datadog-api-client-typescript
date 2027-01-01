/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WildcardSpecificationType } from "./WildcardSpecificationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Wildcard Widget Definition Specification.
 */
export class WildcardWidgetDefinitionSpecification {
  /**
   * Vega or Vega-Lite specification JSON object.
   */
  "contents": { [key: string]: any };
  /**
   * Specification format for a Wildcard widget (`vega` or `vega-lite`).
   * - `vega-lite` is concise and recommended for most visualizations.
   * - `vega` provides lower-level grammar control.
   */
  "type": WildcardSpecificationType;
  /**
   * Version.
   */
  "version"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    contents: {
      baseName: "contents",
      type: "{ [key: string]: any; }",
      required: true,
    },
    type: {
      baseName: "type",
      type: "WildcardSpecificationType",
      required: true,
    },
    version: {
      baseName: "version",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WildcardWidgetDefinitionSpecification.attributeTypeMap;
  }

  public constructor() {}
}
