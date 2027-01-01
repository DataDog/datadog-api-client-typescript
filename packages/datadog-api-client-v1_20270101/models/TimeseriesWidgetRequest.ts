/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TimeseriesWidgetApmRequest } from "./TimeseriesWidgetApmRequest";
import { TimeseriesWidgetAuditRequest } from "./TimeseriesWidgetAuditRequest";
import { TimeseriesWidgetEventRequest } from "./TimeseriesWidgetEventRequest";
import { TimeseriesWidgetFormulaRequest } from "./TimeseriesWidgetFormulaRequest";
import { TimeseriesWidgetLogRequest } from "./TimeseriesWidgetLogRequest";
import { TimeseriesWidgetMetricRequest } from "./TimeseriesWidgetMetricRequest";
import { TimeseriesWidgetNetworkRequest } from "./TimeseriesWidgetNetworkRequest";
import { TimeseriesWidgetProcessRequest } from "./TimeseriesWidgetProcessRequest";
import { TimeseriesWidgetProfilingMetricsRequest } from "./TimeseriesWidgetProfilingMetricsRequest";
import { TimeseriesWidgetRumRequest } from "./TimeseriesWidgetRumRequest";
import { TimeseriesWidgetSecurityRequest } from "./TimeseriesWidgetSecurityRequest";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Timeseries Widget Request.
 */

export type TimeseriesWidgetRequest =
  | TimeseriesWidgetMetricRequest
  | TimeseriesWidgetFormulaRequest
  | TimeseriesWidgetLogRequest
  | TimeseriesWidgetApmRequest
  | TimeseriesWidgetNetworkRequest
  | TimeseriesWidgetRumRequest
  | TimeseriesWidgetSecurityRequest
  | TimeseriesWidgetEventRequest
  | TimeseriesWidgetProfilingMetricsRequest
  | TimeseriesWidgetAuditRequest
  | TimeseriesWidgetProcessRequest
  | UnparsedObject;
