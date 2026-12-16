/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TelemetryQuotaAttributes } from "./TelemetryQuotaAttributes";
import { TelemetryQuotaType } from "./TelemetryQuotaType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A telemetry quota resource.
 */
export class TelemetryQuotaData {
  /**
   * The attributes of a telemetry quota.
   */
  "attributes": TelemetryQuotaAttributes;
  /**
   * The unique identifier of the telemetry quota.
   */
  "id": string;
  /**
   * JSON:API resource type for a telemetry quota.
   */
  "type": TelemetryQuotaType;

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
      type: "TelemetryQuotaAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "TelemetryQuotaType",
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
    return TelemetryQuotaData.attributeTypeMap;
  }

  public constructor() {}
}
