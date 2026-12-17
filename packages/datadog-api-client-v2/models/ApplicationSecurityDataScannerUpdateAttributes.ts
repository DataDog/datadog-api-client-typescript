/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityDataScannerCondition } from "./ApplicationSecurityDataScannerCondition";
import { ApplicationSecurityDataScannerTags } from "./ApplicationSecurityDataScannerTags";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The attributes of the API data scanner, replacing the current ones. For a custom scanner, every attribute is
 * replaced: `name`, `tags` and at least one of `key` or `value` are required. For a Datadog default scanner, only
 * `is_enabled` is applied and the other attributes are ignored.
 */
export class ApplicationSecurityDataScannerUpdateAttributes {
  /**
   * The description of the API data scanner.
   */
  "description"?: string;
  /**
   * Whether the scanner runs. `true` means the scanner runs, `false` means it does not.
   */
  "isEnabled": boolean;
  /**
   * A condition matched by an API data scanner.
   */
  "key"?: ApplicationSecurityDataScannerCondition;
  /**
   * The name of the API data scanner. Required for a custom scanner.
   */
  "name"?: string;
  /**
   * The tags of the API data scanner. `category` and `type` are required; other tags are kept as given.
   */
  "tags"?: ApplicationSecurityDataScannerTags;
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
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
      required: true,
    },
    key: {
      baseName: "key",
      type: "ApplicationSecurityDataScannerCondition",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    tags: {
      baseName: "tags",
      type: "ApplicationSecurityDataScannerTags",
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
    return ApplicationSecurityDataScannerUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
