/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TelemetryQuotaGranularity } from "./TelemetryQuotaGranularity";
import { TelemetryQuotaNotificationThreshold } from "./TelemetryQuotaNotificationThreshold";
import { TelemetryQuotaOrigin } from "./TelemetryQuotaOrigin";
import { TelemetryQuotaStatus } from "./TelemetryQuotaStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of a telemetry quota.
 */
export class TelemetryQuotaAttributes {
  /**
   * The time the quota was created.
   */
  "createdAt": Date;
  /**
   * The UUID of the user who created the quota.
   */
  "createdBy"?: string;
  /**
   * The percentage of the limit above which all events are dropped. Omitted when dropping is
   * turned off.
   */
  "droppingThreshold"?: number;
  /**
   * Whether the quota is enforced.
   */
  "enabled": boolean;
  /**
   * The length of the quota window: `daily` or `monthly`. Set when the quota is created; it
   * can't be changed.
   */
  "granularity": TelemetryQuotaGranularity;
  /**
   * The maximum number of events allowed in each quota window.
   */
  "limit": Int64;
  /**
   * The name of the quota.
   */
  "name": string;
  /**
   * The notification thresholds of the quota. At most 10.
   */
  "notificationThresholds": Array<TelemetryQuotaNotificationThreshold>;
  /**
   * The telemetry source the quota applies to. Set when the quota is created; it can't be changed.
   */
  "origin": TelemetryQuotaOrigin;
  /**
   * The percentage of events kept while the quota is sampling. Omitted when sampling is
   * turned off.
   */
  "samplingRate"?: number;
  /**
   * The percentage of the limit above which events are sampled. Omitted when sampling is
   * turned off.
   */
  "samplingThreshold"?: number;
  /**
   * The current enforcement status of the quota.
   * - `ok`: no notification threshold has been crossed.
   * - `notified`: a notification threshold has been crossed, but events aren't being limited.
   * - `quota_met`: usage has reached the limit, but no sampling or dropping applies yet.
   * - `sampling`: the quota is sampling events.
   * - `dropping`: the quota is dropping events.
   * - `disabled`: the quota isn't enabled.
   */
  "status"?: TelemetryQuotaStatus;
  /**
   * The time the quota was last updated.
   */
  "updatedAt": Date;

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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
      format: "uuid",
    },
    droppingThreshold: {
      baseName: "dropping_threshold",
      type: "number",
      format: "int32",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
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
      required: true,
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
    status: {
      baseName: "status",
      type: "TelemetryQuotaStatus",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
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
    return TelemetryQuotaAttributes.attributeTypeMap;
  }

  public constructor() {}
}
