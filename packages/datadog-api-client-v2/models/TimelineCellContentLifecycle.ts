/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The content of a `CASE_LIFECYCLE` timeline cell. A `field` of `status_name` is a status change.
 */
export class TimelineCellContentLifecycle {
  /**
   * The lifecycle field that changed, for example `status_name`.
   */
  "field": string;
  /**
   * The name of the maintenance window that caused the change, if any.
   */
  "maintenanceWindowName"?: string;
  /**
   * The new value of the field.
   */
  "value": any;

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
    maintenanceWindowName: {
      baseName: "maintenance_window_name",
      type: "string",
    },
    value: {
      baseName: "value",
      type: "any",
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
    return TimelineCellContentLifecycle.attributeTypeMap;
  }

  public constructor() {}
}
