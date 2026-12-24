/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapRequestStyle } from "./GeomapRequestStyle";
import { LogQueryDefinition } from "./LogQueryDefinition";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Geomap Backend Regions Request Security Query.
 */
export class GeomapBackendRegionsRequestSecurityQuery {
  /**
   * Conditional formatting rules.
   */
  "conditionalFormats"?: Array<ThresholdFormattingRule>;
  /**
   * Log Query Definition.
   */
  "securityQuery": LogQueryDefinition;
  /**
   * Geomap Request Style.
   */
  "style"?: GeomapRequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "Array<ThresholdFormattingRule>",
    },
    securityQuery: {
      baseName: "security_query",
      type: "LogQueryDefinition",
      required: true,
    },
    style: {
      baseName: "style",
      type: "GeomapRequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GeomapBackendRegionsRequestSecurityQuery.attributeTypeMap;
  }

  public constructor() {}
}
