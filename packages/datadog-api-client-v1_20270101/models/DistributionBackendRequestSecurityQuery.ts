/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogQueryDefinition } from "./LogQueryDefinition";
import { RequestStyle } from "./RequestStyle";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Distribution Backend Request Security Query.
 */
export class DistributionBackendRequestSecurityQuery {
  /**
   * Log Query Definition.
   */
  "securityQuery": LogQueryDefinition;
  /**
   * Request Style.
   */
  "style"?: RequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    securityQuery: {
      baseName: "security_query",
      type: "LogQueryDefinition",
      required: true,
    },
    style: {
      baseName: "style",
      type: "RequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DistributionBackendRequestSecurityQuery.attributeTypeMap;
  }

  public constructor() {}
}
