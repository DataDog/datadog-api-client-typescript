/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityDataScannerCondition } from "./ApplicationSecurityDataScannerCondition";
import { ApplicationSecurityDataScannerMetadata } from "./ApplicationSecurityDataScannerMetadata";
import { ApplicationSecurityDataScannerTags } from "./ApplicationSecurityDataScannerTags";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The attributes of an API data scanner.
 */
export class ApplicationSecurityDataScannerAttributes {
  /**
   * The description of the API data scanner.
   */
  "description"?: string;
  /**
   * Whether the scanner is a Datadog default scanner. `true` means a Datadog default scanner,
   * `false` means a custom scanner created by the organization. Read-only.
   */
  "isDefault": boolean;
  /**
   * Whether the scanner runs. `true` means the scanner runs, `false` means it does not.
   */
  "isEnabled": boolean;
  /**
   * A condition matched by an API data scanner.
   */
  "key"?: ApplicationSecurityDataScannerCondition;
  /**
   * Who added and last modified the API data scanner, and when. Read-only.
   */
  "metadata"?: ApplicationSecurityDataScannerMetadata;
  /**
   * The name of the API data scanner.
   */
  "name": string;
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
    isDefault: {
      baseName: "is_default",
      type: "boolean",
      required: true,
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
    metadata: {
      baseName: "metadata",
      type: "ApplicationSecurityDataScannerMetadata",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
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
    return ApplicationSecurityDataScannerAttributes.attributeTypeMap;
  }

  public constructor() {}
}
