/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogsPatternsQueryAttributes } from "./LogsPatternsQueryAttributes";
import { LogsPatternsQueryType } from "./LogsPatternsQueryType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A logs patterns query.
 */
export class LogsPatternsQueryData {
  /**
   * Status and results of a logs patterns query.
   */
  "attributes": LogsPatternsQueryAttributes;
  /**
   * Identifier of the query, used to poll it or cancel it while it is running.
   */
  "id": string;
  /**
   * Type of the logs patterns query resource.
   */
  "type": LogsPatternsQueryType;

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
    attributes: {
      baseName: "attributes",
      type: "LogsPatternsQueryAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "LogsPatternsQueryType",
      required: true,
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
    return LogsPatternsQueryData.attributeTypeMap;
  }

  public constructor() {}
}
