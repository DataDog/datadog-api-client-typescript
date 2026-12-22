/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The security signals that can join a group.
 */
export class SignalGroupingRelatedSignals {
  /**
   * The period, in seconds, used to search for related security signals. Must be between 3600 (1 hour) and 604800 (7 days). If it is omitted, the API stores 14400 (4 hours) and returns it in later responses.
   */
  "lookback"?: Int64;
  /**
   * The Event Platform query that a related security signal must match. Cannot contain `${` placeholders.
   */
  "query": string;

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
    lookback: {
      baseName: "lookback",
      type: "number",
      format: "int64",
    },
    query: {
      baseName: "query",
      type: "string",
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
    return SignalGroupingRelatedSignals.attributeTypeMap;
  }

  public constructor() {}
}
