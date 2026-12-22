/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A value extracted from security signals to group them.
 */
export class SignalGroupingStrategySpecKeyPart {
  /**
   * The key part name used in `condition`. Use up to 32 letters, digits, and underscores, starting with a letter or an underscore. Names are case-insensitive and cannot be `and`, `or`, or `not`.
   */
  "name": string;
  /**
   * Security signal attributes checked, in order, to resolve the value. Each one is an attribute path you can query, such as `@usr.id` or `host`.
   */
  "sourceAttributes": Array<string>;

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
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    sourceAttributes: {
      baseName: "source_attributes",
      type: "Array<string>",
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
    return SignalGroupingStrategySpecKeyPart.attributeTypeMap;
  }

  public constructor() {}
}
