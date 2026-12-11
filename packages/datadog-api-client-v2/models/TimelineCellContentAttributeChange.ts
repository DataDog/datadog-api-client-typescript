/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A change to one field of a work item.
 */
export class TimelineCellContentAttributeChange {
  /**
   * The value of the field after the change.
   */
  "current"?: any;
  /**
   * The name of the field that changed.
   */
  "field"?: string;
  /**
   * The value of the field before the change.
   */
  "previous"?: any;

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
    current: {
      baseName: "current",
      type: "any",
    },
    field: {
      baseName: "field",
      type: "string",
    },
    previous: {
      baseName: "previous",
      type: "any",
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
    return TimelineCellContentAttributeChange.attributeTypeMap;
  }

  public constructor() {}
}
