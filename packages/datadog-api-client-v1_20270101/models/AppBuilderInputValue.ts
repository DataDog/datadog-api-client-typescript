/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AppBuilderInputValueValue } from "./AppBuilderInputValueValue";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * App Builder Input Value.
 */
export class AppBuilderInputValue {
  /**
   * Name.
   */
  "name": string;
  /**
   * Static value passed to the App Builder input (string, number, or boolean).
   */
  "value": AppBuilderInputValueValue;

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
    value: {
      baseName: "value",
      type: "AppBuilderInputValueValue",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return AppBuilderInputValue.attributeTypeMap;
  }

  public constructor() {}
}
