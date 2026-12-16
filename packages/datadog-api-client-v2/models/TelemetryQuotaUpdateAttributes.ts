/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TelemetryQuotaNotificationThreshold } from "./TelemetryQuotaNotificationThreshold";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of a telemetry quota to update. Omitted attributes keep their current values.
 * `origin` and `granularity` can't be changed.
 */
export class TelemetryQuotaUpdateAttributes {
  /**
   * The percentage of the limit above which all events are dropped, from 1 to 150. Must be
   * greater than `sampling_threshold` when both are set. Send `0` to turn off dropping.
   */
  "droppingThreshold"?: number;
  /**
   * Whether the quota is enforced.
   */
  "enabled"?: boolean;
  /**
   * The maximum number of events allowed in each quota window, from 1 to 1,000,000,000,000.
   */
  "limit"?: Int64;
  /**
   * The name of the quota. At most 200 characters.
   */
  "name"?: string;
  /**
   * The notification thresholds of the quota. At most 10.
   */
  "notificationThresholds"?: Array<TelemetryQuotaNotificationThreshold>;
  /**
   * The percentage of events to keep while the quota is sampling, from 1 to 99. Send `0`
   * with `sampling_threshold` set to `0` to turn off sampling. Not supported for `metrics`
   * quotas.
   */
  "samplingRate"?: number;
  /**
   * The percentage of the limit above which events are sampled, from 1 to 149. Send `0` with
   * `sampling_rate` set to `0` to turn off sampling. Not supported for `metrics` quotas.
   */
  "samplingThreshold"?: number;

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
    droppingThreshold: {
      baseName: "dropping_threshold",
      type: "number",
      format: "int32",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    notificationThresholds: {
      baseName: "notification_thresholds",
      type: "Array<TelemetryQuotaNotificationThreshold>",
    },
    samplingRate: {
      baseName: "sampling_rate",
      type: "number",
      format: "int32",
    },
    samplingThreshold: {
      baseName: "sampling_threshold",
      type: "number",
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
    return TelemetryQuotaUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
