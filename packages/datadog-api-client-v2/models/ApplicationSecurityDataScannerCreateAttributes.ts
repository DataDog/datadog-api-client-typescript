/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityDataScannerCondition } from "./ApplicationSecurityDataScannerCondition";
import { ApplicationSecurityDataScannerTags } from "./ApplicationSecurityDataScannerTags";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The attributes of a new custom API data scanner. At least one of `key` or `value` is required.
 * New scanners start enabled.
 */
export class ApplicationSecurityDataScannerCreateAttributes {
  /**
   * The description of the API data scanner.
   */
  "description"?: string;
  /**
   * A condition matched by an API data scanner.
   */
  "key"?: ApplicationSecurityDataScannerCondition;
  /**
   * The name of the API data scanner.
   */
  "name": string;
  /**
   * The tags of the API data scanner. `category` and `type` are required; other tags are kept as given.
   */
  "tags": ApplicationSecurityDataScannerTags;
  /**
   * A condition matched by an API data scanner.
   */
  "value"?: ApplicationSecurityDataScannerCondition;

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
    description: {
      baseName: "description",
      type: "string",
    },
    key: {
      baseName: "key",
      type: "ApplicationSecurityDataScannerCondition",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "ApplicationSecurityDataScannerTags",
      required: true,
    },
    value: {
      baseName: "value",
      type: "ApplicationSecurityDataScannerCondition",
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
    return ApplicationSecurityDataScannerCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
