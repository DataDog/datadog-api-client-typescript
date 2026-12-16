/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TelemetryQuotaGranularity } from "./TelemetryQuotaGranularity";
import { TelemetryQuotaNotificationThreshold } from "./TelemetryQuotaNotificationThreshold";
import { TelemetryQuotaOrigin } from "./TelemetryQuotaOrigin";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of a new telemetry quota. To sample events, set both `sampling_rate` and
 * `sampling_threshold`; sampling isn't supported for `metrics` quotas.
 */
export class TelemetryQuotaCreateAttributes {
  /**
   * The percentage of the limit above which all events are dropped, from 1 to 150. Must be
   * greater than `sampling_threshold` when both are set.
   */
  "droppingThreshold"?: number;
  /**
   * Whether the quota is enforced. Defaults to `true`.
   */
  "enabled"?: boolean;
  /**
   * The length of the quota window: `daily` or `monthly`. Set when the quota is created; it
   * can't be changed.
   */
  "granularity": TelemetryQuotaGranularity;
  /**
   * The maximum number of events allowed in each quota window, from 1 to 1,000,000,000,000.
   */
  "limit": Int64;
  /**
   * The name of the quota. At most 200 characters.
   */
  "name": string;
  /**
   * The notification thresholds of the quota. At most 10.
   */
  "notificationThresholds"?: Array<TelemetryQuotaNotificationThreshold>;
  /**
   * The telemetry source the quota applies to. Set when the quota is created; it can't be changed.
   */
  "origin": TelemetryQuotaOrigin;
  /**
   * The percentage of events to keep while the quota is sampling, from 1 to 99. Requires
   * `sampling_threshold`. Not supported for `metrics` quotas.
   */
  "samplingRate"?: number;
  /**
   * The percentage of the limit above which events are sampled, from 1 to 149. Requires
   * `sampling_rate`. Not supported for `metrics` quotas.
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
    granularity: {
      baseName: "granularity",
      type: "TelemetryQuotaGranularity",
      required: true,
    },
    limit: {
      baseName: "limit",
      type: "number",
      required: true,
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    notificationThresholds: {
      baseName: "notification_thresholds",
      type: "Array<TelemetryQuotaNotificationThreshold>",
    },
    origin: {
      baseName: "origin",
      type: "TelemetryQuotaOrigin",
      required: true,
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
    return TelemetryQuotaCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
