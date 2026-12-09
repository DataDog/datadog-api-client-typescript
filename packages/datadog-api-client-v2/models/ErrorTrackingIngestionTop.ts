/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ErrorTrackingIngestionTopValue } from "./ErrorTrackingIngestionTopValue";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Top breakdown of where errors come from.
 */
export class ErrorTrackingIngestionTop {
  /**
   * Event field used for the breakdown.
   */
  "field": string;
  /**
   * Top values for the breakdown field.
   */
  "values": Array<ErrorTrackingIngestionTopValue>;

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
    field: {
      baseName: "field",
      type: "string",
      required: true,
    },
    values: {
      baseName: "values",
      type: "Array<ErrorTrackingIngestionTopValue>",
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
    return ErrorTrackingIngestionTop.attributeTypeMap;
  }

  public constructor() {}
}
