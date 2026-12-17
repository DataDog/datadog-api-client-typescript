/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityDataScannerAttributes } from "./ApplicationSecurityDataScannerAttributes";
import { ApplicationSecurityDataScannerType } from "./ApplicationSecurityDataScannerType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * An API data scanner.
 */
export class ApplicationSecurityDataScannerData {
  /**
   * The attributes of an API data scanner.
   */
  "attributes": ApplicationSecurityDataScannerAttributes;
  /**
   * The identifier of the API data scanner.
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
      type: "ApplicationSecurityDataScannerAttributes",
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
    return ApplicationSecurityDataScannerData.attributeTypeMap;
  }

  public constructor() {}
}
