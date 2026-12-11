import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { CancelDowntimesByScopeRequest } from "./CancelDowntimesByScopeRequest";
import { CanceledDowntimesIds } from "./CanceledDowntimesIds";
import { CheckCanDeleteMonitorResponse } from "./CheckCanDeleteMonitorResponse";
import { CheckCanDeleteMonitorResponseData } from "./CheckCanDeleteMonitorResponseData";
import { Creator } from "./Creator";
import { DeletedMonitor } from "./DeletedMonitor";
import { Downtime } from "./Downtime";
import { DowntimeChild } from "./DowntimeChild";
import { DowntimeRecurrence } from "./DowntimeRecurrence";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { MatchingDowntime } from "./MatchingDowntime";
import { Monitor } from "./Monitor";
import { MonitorAsset } from "./MonitorAsset";
import { MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition } from "./MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition";
import { MonitorFormulaAndFunctionAggregateFilteredQueryDefinition } from "./MonitorFormulaAndFunctionAggregateFilteredQueryDefinition";
import { MonitorFormulaAndFunctionAggregateQueryFilter } from "./MonitorFormulaAndFunctionAggregateQueryFilter";
import { MonitorFormulaAndFunctionAggregateQueryJoinCondition } from "./MonitorFormulaAndFunctionAggregateQueryJoinCondition";
import { MonitorFormulaAndFunctionCostQueryDefinition } from "./MonitorFormulaAndFunctionCostQueryDefinition";
import { MonitorFormulaAndFunctionDataJobsMonitorOptions } from "./MonitorFormulaAndFunctionDataJobsMonitorOptions";
import { MonitorFormulaAndFunctionDataJobsQueryDefinition } from "./MonitorFormulaAndFunctionDataJobsQueryDefinition";
import { MonitorFormulaAndFunctionDataQualityEntityMetricConfig } from "./MonitorFormulaAndFunctionDataQualityEntityMetricConfig";
import { MonitorFormulaAndFunctionDataQualityModelConfiguration } from "./MonitorFormulaAndFunctionDataQualityModelConfiguration";
import { MonitorFormulaAndFunctionDataQualityMonitorOptions } from "./MonitorFormulaAndFunctionDataQualityMonitorOptions";
import { MonitorFormulaAndFunctionDataQualityPlatformSettings } from "./MonitorFormulaAndFunctionDataQualityPlatformSettings";
import { MonitorFormulaAndFunctionDataQualityQueryDefinition } from "./MonitorFormulaAndFunctionDataQualityQueryDefinition";
import { MonitorFormulaAndFunctionDataQualitySnowflakeSettings } from "./MonitorFormulaAndFunctionDataQualitySnowflakeSettings";
import { MonitorFormulaAndFunctionDataQualitySourceToTargetConfig } from "./MonitorFormulaAndFunctionDataQualitySourceToTargetConfig";
import { MonitorFormulaAndFunctionEventQueryDefinition } from "./MonitorFormulaAndFunctionEventQueryDefinition";
import { MonitorFormulaAndFunctionEventQueryDefinitionCompute } from "./MonitorFormulaAndFunctionEventQueryDefinitionCompute";
import { MonitorFormulaAndFunctionEventQueryDefinitionSearch } from "./MonitorFormulaAndFunctionEventQueryDefinitionSearch";
import { MonitorFormulaAndFunctionEventQueryGroupBy } from "./MonitorFormulaAndFunctionEventQueryGroupBy";
import { MonitorFormulaAndFunctionEventQueryGroupBySort } from "./MonitorFormulaAndFunctionEventQueryGroupBySort";
import { MonitorFormulaAndFunctionMetricQueryDefinition } from "./MonitorFormulaAndFunctionMetricQueryDefinition";
import { MonitorFormulaAndFunctionMetricsQueryDefinition } from "./MonitorFormulaAndFunctionMetricsQueryDefinition";
import { MonitorFormulaAndFunctionReferenceTableColumn } from "./MonitorFormulaAndFunctionReferenceTableColumn";
import { MonitorFormulaAndFunctionReferenceTableQueryDefinition } from "./MonitorFormulaAndFunctionReferenceTableQueryDefinition";
import { MonitorGroupSearchResponse } from "./MonitorGroupSearchResponse";
import { MonitorGroupSearchResponseCounts } from "./MonitorGroupSearchResponseCounts";
import { MonitorGroupSearchResult } from "./MonitorGroupSearchResult";
import { MonitorOptions } from "./MonitorOptions";
import { MonitorOptionsAggregation } from "./MonitorOptionsAggregation";
import { MonitorOptionsCustomSchedule } from "./MonitorOptionsCustomSchedule";
import { MonitorOptionsCustomScheduleRecurrence } from "./MonitorOptionsCustomScheduleRecurrence";
import { MonitorOptionsSchedulingOptions } from "./MonitorOptionsSchedulingOptions";
import { MonitorOptionsSchedulingOptionsEvaluationWindow } from "./MonitorOptionsSchedulingOptionsEvaluationWindow";
import { MonitorSearchCountItem } from "./MonitorSearchCountItem";
import { MonitorSearchResponse } from "./MonitorSearchResponse";
import { MonitorSearchResponseCounts } from "./MonitorSearchResponseCounts";
import { MonitorSearchResponseMetadata } from "./MonitorSearchResponseMetadata";
import { MonitorSearchResult } from "./MonitorSearchResult";
import { MonitorSearchResultNotification } from "./MonitorSearchResultNotification";
import { MonitorState } from "./MonitorState";
import { MonitorStateGroup } from "./MonitorStateGroup";
import { MonitorThresholdWindowOptions } from "./MonitorThresholdWindowOptions";
import { MonitorThresholds } from "./MonitorThresholds";
import { MonitorUpdateRequest } from "./MonitorUpdateRequest";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    MonitorAssetCategory: ["runbook"],
    MonitorAssetResourceType: ["notebook"],
    MonitorDeviceID: [
      "laptop_large",
      "tablet",
      "mobile_small",
      "chrome.laptop_large",
      "chrome.tablet",
      "chrome.mobile_small",
      "firefox.laptop_large",
      "firefox.tablet",
      "firefox.mobile_small",
    ],
    MonitorDraftStatus: ["draft", "published"],
    MonitorFormulaAndFunctionAggregateAugmentedDataSource: [
      "aggregate_augmented_query",
    ],
    MonitorFormulaAndFunctionAggregateFilteredDataSource: [
      "aggregate_filtered_query",
    ],
    MonitorFormulaAndFunctionAggregateQueryJoinType: ["inner", "left"],
    MonitorFormulaAndFunctionCostAggregator: [
      "avg",
      "sum",
      "max",
      "min",
      "last",
      "area",
      "l2norm",
      "percentile",
      "stddev",
    ],
    MonitorFormulaAndFunctionCostDataSource: ["cloud_cost", "datadog_usage"],
    MonitorFormulaAndFunctionDataQualityDataSource: ["data_quality_metrics"],
    MonitorFormulaAndFunctionDataQualityDetectionType: ["static", "anomaly"],
    MonitorFormulaAndFunctionDataQualityDiffFunction: ["DIFF", "DIFF_PERCENT"],
    MonitorFormulaAndFunctionDataQualityDiffType: ["absolute", "diff_percent"],
    MonitorFormulaAndFunctionDataQualityModelBoundsOverride: [
      "UPPER_ONLY",
      "LOWER_ONLY",
    ],
    MonitorFormulaAndFunctionDataQualityModelTypeOverride: [
      "freshness",
      "percentage",
      "any",
    ],
    MonitorFormulaAndFunctionEventAggregation: [
      "count",
      "cardinality",
      "median",
      "pc75",
      "pc90",
      "pc95",
      "pc98",
      "pc99",
      "sum",
      "min",
      "max",
      "avg",
    ],
    MonitorFormulaAndFunctionEventsDataSource: [
      "rum",
      "ci_pipelines",
      "ci_tests",
      "audit",
      "events",
      "logs",
      "spans",
      "database_queries",
      "network",
      "network_path",
      "llm_observability",
    ],
    MonitorFormulaAndFunctionMetricQueryDataSource: ["metrics"],
    MonitorFormulaAndFunctionMetricsAggregator: [
      "avg",
      "min",
      "max",
      "sum",
      "last",
      "mean",
      "area",
      "l2norm",
      "percentile",
      "stddev",
      "count_unique",
    ],
    MonitorFormulaAndFunctionMetricsDataSource: [
      "metrics",
      "cloud_cost",
      "datadog_usage",
    ],
    MonitorFormulaAndFunctionReferenceTableDataSource: ["reference_table"],
    MonitorOptionsNotificationPresets: [
      "show_all",
      "hide_query",
      "hide_handles",
      "hide_all",
      "hide_query_and_handles",
      "show_only_snapshot",
      "hide_handles_and_footer",
    ],
    MonitorOverallStates: [
      "Alert",
      "Ignored",
      "No Data",
      "OK",
      "Skipped",
      "Unknown",
      "Warn",
    ],
    MonitorRenotifyStatusType: ["alert", "warn", "no data"],
    MonitorType: [
      "composite",
      "event alert",
      "log alert",
      "metric alert",
      "process alert",
      "query alert",
      "rum alert",
      "service check",
      "synthetics alert",
      "trace-analytics alert",
      "slo alert",
      "event-v2 alert",
      "audit alert",
      "ci-pipelines alert",
      "ci-tests alert",
      "error-tracking alert",
      "database-monitoring alert",
      "network-performance alert",
      "cost alert",
      "data-quality alert",
      "network-path alert",
      "data-jobs alert",
      "llm-observability alert",
    ],
    NotifyEndState: ["alert", "no data", "warn"],
    NotifyEndType: ["canceled", "expired"],
    OnMissingDataOption: [
      "default",
      "show_no_data",
      "show_and_notify_no_data",
      "resolve",
    ],
    QuerySortOrder: ["asc", "desc"],
  },
  oneOfMap: {
    MonitorFormulaAndFunctionAggregateAugmentQuery: [
      "MonitorFormulaAndFunctionEventQueryDefinition",
      "MonitorFormulaAndFunctionReferenceTableQueryDefinition",
    ],
    MonitorFormulaAndFunctionAggregateBaseQuery: [
      "MonitorFormulaAndFunctionEventQueryDefinition",
      "MonitorFormulaAndFunctionMetricsQueryDefinition",
    ],
    MonitorFormulaAndFunctionAggregateFilterQuery: [
      "MonitorFormulaAndFunctionEventQueryDefinition",
      "MonitorFormulaAndFunctionReferenceTableQueryDefinition",
    ],
    MonitorFormulaAndFunctionQueryDefinition: [
      "MonitorFormulaAndFunctionEventQueryDefinition",
      "MonitorFormulaAndFunctionCostQueryDefinition",
      "MonitorFormulaAndFunctionDataQualityQueryDefinition",
      "MonitorFormulaAndFunctionDataJobsQueryDefinition",
      "MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition",
      "MonitorFormulaAndFunctionAggregateFilteredQueryDefinition",
      "MonitorFormulaAndFunctionMetricQueryDefinition",
    ],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    CancelDowntimesByScopeRequest: CancelDowntimesByScopeRequest,
    CanceledDowntimesIds: CanceledDowntimesIds,
    CheckCanDeleteMonitorResponse: CheckCanDeleteMonitorResponse,
    CheckCanDeleteMonitorResponseData: CheckCanDeleteMonitorResponseData,
    Creator: Creator,
    DeletedMonitor: DeletedMonitor,
    Downtime: Downtime,
    DowntimeChild: DowntimeChild,
    DowntimeRecurrence: DowntimeRecurrence,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    MatchingDowntime: MatchingDowntime,
    Monitor: Monitor,
    MonitorAsset: MonitorAsset,
    MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition:
      MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition,
    MonitorFormulaAndFunctionAggregateFilteredQueryDefinition:
      MonitorFormulaAndFunctionAggregateFilteredQueryDefinition,
    MonitorFormulaAndFunctionAggregateQueryFilter:
      MonitorFormulaAndFunctionAggregateQueryFilter,
    MonitorFormulaAndFunctionAggregateQueryJoinCondition:
      MonitorFormulaAndFunctionAggregateQueryJoinCondition,
    MonitorFormulaAndFunctionCostQueryDefinition:
      MonitorFormulaAndFunctionCostQueryDefinition,
    MonitorFormulaAndFunctionDataJobsMonitorOptions:
      MonitorFormulaAndFunctionDataJobsMonitorOptions,
    MonitorFormulaAndFunctionDataJobsQueryDefinition:
      MonitorFormulaAndFunctionDataJobsQueryDefinition,
    MonitorFormulaAndFunctionDataQualityEntityMetricConfig:
      MonitorFormulaAndFunctionDataQualityEntityMetricConfig,
    MonitorFormulaAndFunctionDataQualityModelConfiguration:
      MonitorFormulaAndFunctionDataQualityModelConfiguration,
    MonitorFormulaAndFunctionDataQualityMonitorOptions:
      MonitorFormulaAndFunctionDataQualityMonitorOptions,
    MonitorFormulaAndFunctionDataQualityPlatformSettings:
      MonitorFormulaAndFunctionDataQualityPlatformSettings,
    MonitorFormulaAndFunctionDataQualityQueryDefinition:
      MonitorFormulaAndFunctionDataQualityQueryDefinition,
    MonitorFormulaAndFunctionDataQualitySnowflakeSettings:
      MonitorFormulaAndFunctionDataQualitySnowflakeSettings,
    MonitorFormulaAndFunctionDataQualitySourceToTargetConfig:
      MonitorFormulaAndFunctionDataQualitySourceToTargetConfig,
    MonitorFormulaAndFunctionEventQueryDefinition:
      MonitorFormulaAndFunctionEventQueryDefinition,
    MonitorFormulaAndFunctionEventQueryDefinitionCompute:
      MonitorFormulaAndFunctionEventQueryDefinitionCompute,
    MonitorFormulaAndFunctionEventQueryDefinitionSearch:
      MonitorFormulaAndFunctionEventQueryDefinitionSearch,
    MonitorFormulaAndFunctionEventQueryGroupBy:
      MonitorFormulaAndFunctionEventQueryGroupBy,
    MonitorFormulaAndFunctionEventQueryGroupBySort:
      MonitorFormulaAndFunctionEventQueryGroupBySort,
    MonitorFormulaAndFunctionMetricQueryDefinition:
      MonitorFormulaAndFunctionMetricQueryDefinition,
    MonitorFormulaAndFunctionMetricsQueryDefinition:
      MonitorFormulaAndFunctionMetricsQueryDefinition,
    MonitorFormulaAndFunctionReferenceTableColumn:
      MonitorFormulaAndFunctionReferenceTableColumn,
    MonitorFormulaAndFunctionReferenceTableQueryDefinition:
      MonitorFormulaAndFunctionReferenceTableQueryDefinition,
    MonitorGroupSearchResponse: MonitorGroupSearchResponse,
    MonitorGroupSearchResponseCounts: MonitorGroupSearchResponseCounts,
    MonitorGroupSearchResult: MonitorGroupSearchResult,
    MonitorOptions: MonitorOptions,
    MonitorOptionsAggregation: MonitorOptionsAggregation,
    MonitorOptionsCustomSchedule: MonitorOptionsCustomSchedule,
    MonitorOptionsCustomScheduleRecurrence:
      MonitorOptionsCustomScheduleRecurrence,
    MonitorOptionsSchedulingOptions: MonitorOptionsSchedulingOptions,
    MonitorOptionsSchedulingOptionsEvaluationWindow:
      MonitorOptionsSchedulingOptionsEvaluationWindow,
    MonitorSearchCountItem: MonitorSearchCountItem,
    MonitorSearchResponse: MonitorSearchResponse,
    MonitorSearchResponseCounts: MonitorSearchResponseCounts,
    MonitorSearchResponseMetadata: MonitorSearchResponseMetadata,
    MonitorSearchResult: MonitorSearchResult,
    MonitorSearchResultNotification: MonitorSearchResultNotification,
    MonitorState: MonitorState,
    MonitorStateGroup: MonitorStateGroup,
    MonitorThresholdWindowOptions: MonitorThresholdWindowOptions,
    MonitorThresholds: MonitorThresholds,
    MonitorUpdateRequest: MonitorUpdateRequest,
  },
};
