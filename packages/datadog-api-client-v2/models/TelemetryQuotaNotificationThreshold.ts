/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A usage percentage at which notifications are sent, and the targets that receive them.
 */
export class TelemetryQuotaNotificationThreshold {
  /**
   * The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10
   * targets, each at most 200 characters.
   */
  "targets": Array<string>;
  /**
   * The percentage of the quota limit at which notifications are sent, from 0 to 150. Each
   * threshold of a quota must be unique.
   */
  "threshold": number;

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
    targets: {
      baseName: "targets",
      type: "Array<string>",
      required: true,
    },
    threshold: {
      baseName: "threshold",
      type: "number",
      required: true,
      format: "int32",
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
    return TelemetryQuotaNotificationThreshold.attributeTypeMap;
  }

  public constructor() {}
}
