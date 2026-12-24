/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogsPatternsQueryData } from "./LogsPatternsQueryData";
import { LogsPatternsQueryMeta } from "./LogsPatternsQueryMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * State of a logs patterns query and, once available, its patterns.
 */
export class LogsPatternsQueryResponse {
  /**
   * A logs patterns query.
   */
  "data": LogsPatternsQueryData;
  /**
   * Metadata about the query execution.
   */
  "meta"?: LogsPatternsQueryMeta;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    data: {
      baseName: "data",
      type: "LogsPatternsQueryData",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "LogsPatternsQueryMeta",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LogsPatternsQueryResponse.attributeTypeMap;
  }

  public constructor() {}
}
