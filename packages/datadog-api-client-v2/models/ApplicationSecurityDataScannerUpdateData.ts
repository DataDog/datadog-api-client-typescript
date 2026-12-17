/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityDataScannerType } from "./ApplicationSecurityDataScannerType";
import { ApplicationSecurityDataScannerUpdateAttributes } from "./ApplicationSecurityDataScannerUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Object for updating an API data scanner.
 */
export class ApplicationSecurityDataScannerUpdateData {
  /**
   * The attributes of the API data scanner, replacing the current ones. For a custom scanner, every attribute is
   * replaced: `name`, `tags` and at least one of `key` or `value` are required. For a Datadog default scanner, only
   * `is_enabled` is applied and the other attributes are ignored.
   */
  "attributes": ApplicationSecurityDataScannerUpdateAttributes;
  /**
   * The identifier of the API data scanner. Must match the `scanner_id` path parameter.
   */
  "id": string;
  /**
   * The type of the resource. The value should always be `application_security_data_scanner`.
   */
  "type": ApplicationSecurityDataScannerType;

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
      type: "ApplicationSecurityDataScannerUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ApplicationSecurityDataScannerType",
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
    return ApplicationSecurityDataScannerUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
