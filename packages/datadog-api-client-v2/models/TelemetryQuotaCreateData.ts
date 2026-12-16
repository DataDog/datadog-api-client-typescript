/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TelemetryQuotaCreateAttributes } from "./TelemetryQuotaCreateAttributes";
import { TelemetryQuotaType } from "./TelemetryQuotaType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The data of a telemetry quota creation request.
 */
export class TelemetryQuotaCreateData {
  /**
   * The attributes of a new telemetry quota. To sample events, set both `sampling_rate` and
   * `sampling_threshold`; sampling isn't supported for `metrics` quotas.
   */
  "attributes": TelemetryQuotaCreateAttributes;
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
      type: "TelemetryQuotaCreateAttributes",
      required: true,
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
    return TelemetryQuotaCreateData.attributeTypeMap;
  }

  public constructor() {}
}
