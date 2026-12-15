import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { AggregatedLongTasksByInvokerType } from "./AggregatedLongTasksByInvokerType";
import { AggregatedLongTasksRequest } from "./AggregatedLongTasksRequest";
import { AggregatedLongTasksRequestAttributes } from "./AggregatedLongTasksRequestAttributes";
import { AggregatedLongTasksRequestData } from "./AggregatedLongTasksRequestData";
import { AggregatedLongTasksResponse } from "./AggregatedLongTasksResponse";
import { AggregatedLongTasksResponseAttributes } from "./AggregatedLongTasksResponseAttributes";
import { AggregatedLongTasksResponseAttributesCriteria } from "./AggregatedLongTasksResponseAttributesCriteria";
import { AggregatedLongTasksResponseData } from "./AggregatedLongTasksResponseData";
import { AggregatedResource } from "./AggregatedResource";
import { AggregatedResourceTimingBreakdown } from "./AggregatedResourceTimingBreakdown";
import { AggregatedWaterfallPerformanceCriteria } from "./AggregatedWaterfallPerformanceCriteria";
import { AggregatedWaterfallRequest } from "./AggregatedWaterfallRequest";
import { AggregatedWaterfallRequestAttributes } from "./AggregatedWaterfallRequestAttributes";
import { AggregatedWaterfallRequestData } from "./AggregatedWaterfallRequestData";
import { AggregatedWaterfallResponse } from "./AggregatedWaterfallResponse";
import { AggregatedWaterfallResponseAttributes } from "./AggregatedWaterfallResponseAttributes";
import { AggregatedWaterfallResponseAttributesCriteria } from "./AggregatedWaterfallResponseAttributesCriteria";
import { AggregatedWaterfallResponseData } from "./AggregatedWaterfallResponseData";
import { ELFSourcemapAttributes } from "./ELFSourcemapAttributes";
import { ELFSourcemapData } from "./ELFSourcemapData";
import { FlutterSourcemapAttributes } from "./FlutterSourcemapAttributes";
import { FlutterSourcemapData } from "./FlutterSourcemapData";
import { IL2CPPSourcemapAttributes } from "./IL2CPPSourcemapAttributes";
import { IL2CPPSourcemapData } from "./IL2CPPSourcemapData";
import { IOSSourcemapAttributes } from "./IOSSourcemapAttributes";
import { IOSSourcemapData } from "./IOSSourcemapData";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { JSSourcemapAttributes } from "./JSSourcemapAttributes";
import { JSSourcemapData } from "./JSSourcemapData";
import { JVMSourcemapAttributes } from "./JVMSourcemapAttributes";
import { JVMSourcemapData } from "./JVMSourcemapData";
import { ListSourcemapsResponse } from "./ListSourcemapsResponse";
import { LongTaskMetricStats } from "./LongTaskMetricStats";
import { LongTaskStatsPerView } from "./LongTaskStatsPerView";
import { NDKSourcemapAttributes } from "./NDKSourcemapAttributes";
import { NDKSourcemapData } from "./NDKSourcemapData";
import { PortablePdbSourcemapAttributes } from "./PortablePdbSourcemapAttributes";
import { PortablePdbSourcemapData } from "./PortablePdbSourcemapData";
import { RUMAggregateBucketValueTimeseriesPoint } from "./RUMAggregateBucketValueTimeseriesPoint";
import { RUMAggregateRequest } from "./RUMAggregateRequest";
import { RUMAggregateSort } from "./RUMAggregateSort";
import { RUMAggregationBucketsResponse } from "./RUMAggregationBucketsResponse";
import { RUMAnalyticsAggregateResponse } from "./RUMAnalyticsAggregateResponse";
import { RUMApplication } from "./RUMApplication";
import { RUMApplicationAttributes } from "./RUMApplicationAttributes";
import { RUMApplicationCreate } from "./RUMApplicationCreate";
import { RUMApplicationCreateAttributes } from "./RUMApplicationCreateAttributes";
import { RUMApplicationCreateRequest } from "./RUMApplicationCreateRequest";
import { RUMApplicationList } from "./RUMApplicationList";
import { RUMApplicationListAttributes } from "./RUMApplicationListAttributes";
import { RUMApplicationResponse } from "./RUMApplicationResponse";
import { RUMApplicationUpdate } from "./RUMApplicationUpdate";
import { RUMApplicationUpdateAttributes } from "./RUMApplicationUpdateAttributes";
import { RUMApplicationUpdateRequest } from "./RUMApplicationUpdateRequest";
import { RUMApplicationsResponse } from "./RUMApplicationsResponse";
import { RUMArchiveConfig } from "./RUMArchiveConfig";
import { RUMArchiveConfigAttributes } from "./RUMArchiveConfigAttributes";
import { RUMArchiveConfigListResponse } from "./RUMArchiveConfigListResponse";
import { RUMArchiveConfigMeta } from "./RUMArchiveConfigMeta";
import { RUMArchiveConfigPage } from "./RUMArchiveConfigPage";
import { RUMArchiveConfigResponse } from "./RUMArchiveConfigResponse";
import { RUMArchiveConfigUpsertAttributes } from "./RUMArchiveConfigUpsertAttributes";
import { RUMArchiveConfigUpsertData } from "./RUMArchiveConfigUpsertData";
import { RUMArchiveConfigUpsertRequest } from "./RUMArchiveConfigUpsertRequest";
import { RUMArchiveSession } from "./RUMArchiveSession";
import { RUMArchiveSessionAttributes } from "./RUMArchiveSessionAttributes";
import { RUMArchiveSessionRecoveryStatus } from "./RUMArchiveSessionRecoveryStatus";
import { RUMArchiveSessionsMeta } from "./RUMArchiveSessionsMeta";
import { RUMArchiveSessionsPage } from "./RUMArchiveSessionsPage";
import { RUMArchiveSessionsResponse } from "./RUMArchiveSessionsResponse";
import { RUMArchiveSessionsSearchAttributes } from "./RUMArchiveSessionsSearchAttributes";
import { RUMArchiveSessionsSearchData } from "./RUMArchiveSessionsSearchData";
import { RUMArchiveSessionsSearchRequest } from "./RUMArchiveSessionsSearchRequest";
import { RUMBucketResponse } from "./RUMBucketResponse";
import { RUMCompute } from "./RUMCompute";
import { RUMConfigAttributes } from "./RUMConfigAttributes";
import { RUMConfigCreateAttributes } from "./RUMConfigCreateAttributes";
import { RUMConfigCreateData } from "./RUMConfigCreateData";
import { RUMConfigCreateRequest } from "./RUMConfigCreateRequest";
import { RUMConfigData } from "./RUMConfigData";
import { RUMConfigResponse } from "./RUMConfigResponse";
import { RUMConfigUpdateAttributes } from "./RUMConfigUpdateAttributes";
import { RUMConfigUpdateData } from "./RUMConfigUpdateData";
import { RUMConfigUpdateRequest } from "./RUMConfigUpdateRequest";
import { RUMCrossProductSampling } from "./RUMCrossProductSampling";
import { RUMCrossProductSamplingCreate } from "./RUMCrossProductSamplingCreate";
import { RUMCrossProductSamplingUpdate } from "./RUMCrossProductSamplingUpdate";
import { RUMEvent } from "./RUMEvent";
import { RUMEventAttributes } from "./RUMEventAttributes";
import { RUMEventProcessingScale } from "./RUMEventProcessingScale";
import { RUMEventsResponse } from "./RUMEventsResponse";
import { RUMExclusionFilterAttributes } from "./RUMExclusionFilterAttributes";
import { RUMExclusionFilterCreateAttributes } from "./RUMExclusionFilterCreateAttributes";
import { RUMExclusionFilterCreateData } from "./RUMExclusionFilterCreateData";
import { RUMExclusionFilterCreateRequest } from "./RUMExclusionFilterCreateRequest";
import { RUMExclusionFilterData } from "./RUMExclusionFilterData";
import { RUMExclusionFilterMeta } from "./RUMExclusionFilterMeta";
import { RUMExclusionFilterResponse } from "./RUMExclusionFilterResponse";
import { RUMExclusionFilterUpdateAttributes } from "./RUMExclusionFilterUpdateAttributes";
import { RUMExclusionFilterUpdateData } from "./RUMExclusionFilterUpdateData";
import { RUMExclusionFilterUpdateRequest } from "./RUMExclusionFilterUpdateRequest";
import { RUMExclusionFiltersResponse } from "./RUMExclusionFiltersResponse";
import { RUMGeoIPProcessingAttributes } from "./RUMGeoIPProcessingAttributes";
import { RUMGeoIPProcessingData } from "./RUMGeoIPProcessingData";
import { RUMGeoIPProcessingResponse } from "./RUMGeoIPProcessingResponse";
import { RUMGeoIPProcessingUpdateAttributes } from "./RUMGeoIPProcessingUpdateAttributes";
import { RUMGeoIPProcessingUpdateData } from "./RUMGeoIPProcessingUpdateData";
import { RUMGeoIPProcessingUpdateRequest } from "./RUMGeoIPProcessingUpdateRequest";
import { RUMGroupBy } from "./RUMGroupBy";
import { RUMGroupByHistogram } from "./RUMGroupByHistogram";
import { RUMManagedArchiveErrorResponse } from "./RUMManagedArchiveErrorResponse";
import { RUMMetricCompute } from "./RUMMetricCompute";
import { RUMMetricCreateAttributes } from "./RUMMetricCreateAttributes";
import { RUMMetricCreateData } from "./RUMMetricCreateData";
import { RUMMetricCreateRequest } from "./RUMMetricCreateRequest";
import { RUMMetricFilter } from "./RUMMetricFilter";
import { RUMMetricGroupBy } from "./RUMMetricGroupBy";
import { RUMMetricResponse } from "./RUMMetricResponse";
import { RUMMetricResponseAttributes } from "./RUMMetricResponseAttributes";
import { RUMMetricResponseCompute } from "./RUMMetricResponseCompute";
import { RUMMetricResponseData } from "./RUMMetricResponseData";
import { RUMMetricResponseFilter } from "./RUMMetricResponseFilter";
import { RUMMetricResponseGroupBy } from "./RUMMetricResponseGroupBy";
import { RUMMetricResponseUniqueness } from "./RUMMetricResponseUniqueness";
import { RUMMetricUniqueness } from "./RUMMetricUniqueness";
import { RUMMetricUpdateAttributes } from "./RUMMetricUpdateAttributes";
import { RUMMetricUpdateCompute } from "./RUMMetricUpdateCompute";
import { RUMMetricUpdateData } from "./RUMMetricUpdateData";
import { RUMMetricUpdateRequest } from "./RUMMetricUpdateRequest";
import { RUMMetricsResponse } from "./RUMMetricsResponse";
import { RUMOperationCreateRequest } from "./RUMOperationCreateRequest";
import { RUMOperationCreateRequestData } from "./RUMOperationCreateRequestData";
import { RUMOperationJourneyCompositeRule } from "./RUMOperationJourneyCompositeRule";
import { RUMOperationJourneyNode } from "./RUMOperationJourneyNode";
import { RUMOperationJourneyPredicate } from "./RUMOperationJourneyPredicate";
import { RUMOperationJourneyRUM } from "./RUMOperationJourneyRUM";
import { RUMOperationJourneyStep } from "./RUMOperationJourneyStep";
import { RUMOperationRequestAttributes } from "./RUMOperationRequestAttributes";
import { RUMOperationResponse } from "./RUMOperationResponse";
import { RUMOperationResponseAttributes } from "./RUMOperationResponseAttributes";
import { RUMOperationResponseData } from "./RUMOperationResponseData";
import { RUMOperationStrongLinkCreateRequest } from "./RUMOperationStrongLinkCreateRequest";
import { RUMOperationStrongLinkCreateRequestAttributes } from "./RUMOperationStrongLinkCreateRequestAttributes";
import { RUMOperationStrongLinkCreateRequestData } from "./RUMOperationStrongLinkCreateRequestData";
import { RUMOperationStrongLinkResponse } from "./RUMOperationStrongLinkResponse";
import { RUMOperationStrongLinkResponseAttributes } from "./RUMOperationStrongLinkResponseAttributes";
import { RUMOperationStrongLinkResponseData } from "./RUMOperationStrongLinkResponseData";
import { RUMOperationStrongLinkUpdateRequest } from "./RUMOperationStrongLinkUpdateRequest";
import { RUMOperationStrongLinkUpdateRequestAttributes } from "./RUMOperationStrongLinkUpdateRequestAttributes";
import { RUMOperationStrongLinkUpdateRequestData } from "./RUMOperationStrongLinkUpdateRequestData";
import { RUMOperationStrongLinksListResponse } from "./RUMOperationStrongLinksListResponse";
import { RUMOperationStrongLinksListResponseMeta } from "./RUMOperationStrongLinksListResponseMeta";
import { RUMOperationUpdateRequest } from "./RUMOperationUpdateRequest";
import { RUMOperationUpdateRequestData } from "./RUMOperationUpdateRequestData";
import { RUMOperationUser } from "./RUMOperationUser";
import { RUMOperationsListResponse } from "./RUMOperationsListResponse";
import { RUMOperationsListResponseLinks } from "./RUMOperationsListResponseLinks";
import { RUMOperationsListResponseMeta } from "./RUMOperationsListResponseMeta";
import { RUMOperationsListResponseMetaPage } from "./RUMOperationsListResponseMetaPage";
import { RUMPermanentRetentionFilterAttributes } from "./RUMPermanentRetentionFilterAttributes";
import { RUMPermanentRetentionFilterData } from "./RUMPermanentRetentionFilterData";
import { RUMPermanentRetentionFilterEditability } from "./RUMPermanentRetentionFilterEditability";
import { RUMPermanentRetentionFilterResponse } from "./RUMPermanentRetentionFilterResponse";
import { RUMPermanentRetentionFilterUpdateAttributes } from "./RUMPermanentRetentionFilterUpdateAttributes";
import { RUMPermanentRetentionFilterUpdateData } from "./RUMPermanentRetentionFilterUpdateData";
import { RUMPermanentRetentionFilterUpdateRequest } from "./RUMPermanentRetentionFilterUpdateRequest";
import { RUMPermanentRetentionFiltersResponse } from "./RUMPermanentRetentionFiltersResponse";
import { RUMProductAnalyticsRetentionScale } from "./RUMProductAnalyticsRetentionScale";
import { RUMProductScales } from "./RUMProductScales";
import { RUMQueryFilter } from "./RUMQueryFilter";
import { RUMQueryOptions } from "./RUMQueryOptions";
import { RUMQueryPageOptions } from "./RUMQueryPageOptions";
import { RUMRecoveredSession } from "./RUMRecoveredSession";
import { RUMRecoveryBatchCreateAttributes } from "./RUMRecoveryBatchCreateAttributes";
import { RUMRecoveryBatchListAttributes } from "./RUMRecoveryBatchListAttributes";
import { RUMRecoveryBatchListData } from "./RUMRecoveryBatchListData";
import { RUMRecoveryBatchListMeta } from "./RUMRecoveryBatchListMeta";
import { RUMRecoveryBatchListResponse } from "./RUMRecoveryBatchListResponse";
import { RUMRecoveryCancelAttributes } from "./RUMRecoveryCancelAttributes";
import { RUMRecoveryCancelData } from "./RUMRecoveryCancelData";
import { RUMRecoveryCancelRequest } from "./RUMRecoveryCancelRequest";
import { RUMRecoveryCancelResponse } from "./RUMRecoveryCancelResponse";
import { RUMRecoveryCancelResponseAttributes } from "./RUMRecoveryCancelResponseAttributes";
import { RUMRecoveryCancelResponseData } from "./RUMRecoveryCancelResponseData";
import { RUMRecoveryCountAttributes } from "./RUMRecoveryCountAttributes";
import { RUMRecoveryCountRequest } from "./RUMRecoveryCountRequest";
import { RUMRecoveryCountRequestData } from "./RUMRecoveryCountRequestData";
import { RUMRecoveryCountResponse } from "./RUMRecoveryCountResponse";
import { RUMRecoveryCountResponseAttributes } from "./RUMRecoveryCountResponseAttributes";
import { RUMRecoveryCountResponseData } from "./RUMRecoveryCountResponseData";
import { RUMRecoveryCreateData } from "./RUMRecoveryCreateData";
import { RUMRecoveryCreateRequest } from "./RUMRecoveryCreateRequest";
import { RUMRecoveryCreateResponse } from "./RUMRecoveryCreateResponse";
import { RUMRecoveryCreateResponseAttributes } from "./RUMRecoveryCreateResponseAttributes";
import { RUMRecoveryCreateResponseData } from "./RUMRecoveryCreateResponseData";
import { RUMRecoveryRequestAttributes } from "./RUMRecoveryRequestAttributes";
import { RUMRecoveryRequestData } from "./RUMRecoveryRequestData";
import { RUMRecoveryRequestResponse } from "./RUMRecoveryRequestResponse";
import { RUMRecoverySessionInput } from "./RUMRecoverySessionInput";
import { RUMRecoverySessionsCreateAttributes } from "./RUMRecoverySessionsCreateAttributes";
import { RUMResponseLinks } from "./RUMResponseLinks";
import { RUMResponseMetadata } from "./RUMResponseMetadata";
import { RUMResponsePage } from "./RUMResponsePage";
import { RUMRetentionFilterAttributes } from "./RUMRetentionFilterAttributes";
import { RUMRetentionFilterCreateAttributes } from "./RUMRetentionFilterCreateAttributes";
import { RUMRetentionFilterCreateData } from "./RUMRetentionFilterCreateData";
import { RUMRetentionFilterCreateRequest } from "./RUMRetentionFilterCreateRequest";
import { RUMRetentionFilterData } from "./RUMRetentionFilterData";
import { RUMRetentionFilterMeta } from "./RUMRetentionFilterMeta";
import { RUMRetentionFilterResponse } from "./RUMRetentionFilterResponse";
import { RUMRetentionFilterUpdateAttributes } from "./RUMRetentionFilterUpdateAttributes";
import { RUMRetentionFilterUpdateData } from "./RUMRetentionFilterUpdateData";
import { RUMRetentionFilterUpdateRequest } from "./RUMRetentionFilterUpdateRequest";
import { RUMRetentionFiltersOrderData } from "./RUMRetentionFiltersOrderData";
import { RUMRetentionFiltersOrderRequest } from "./RUMRetentionFiltersOrderRequest";
import { RUMRetentionFiltersOrderResponse } from "./RUMRetentionFiltersOrderResponse";
import { RUMRetentionFiltersResponse } from "./RUMRetentionFiltersResponse";
import { RUMRetentionQuotaConfigAttributes } from "./RUMRetentionQuotaConfigAttributes";
import { RUMRetentionQuotaConfigData } from "./RUMRetentionQuotaConfigData";
import { RUMRetentionQuotaConfigResponse } from "./RUMRetentionQuotaConfigResponse";
import { RUMRetentionQuotaConfigUpdateAttributes } from "./RUMRetentionQuotaConfigUpdateAttributes";
import { RUMRetentionQuotaConfigUpdateData } from "./RUMRetentionQuotaConfigUpdateData";
import { RUMRetentionQuotaConfigUpdateRequest } from "./RUMRetentionQuotaConfigUpdateRequest";
import { RUMRetentionQuotaCustomConfig } from "./RUMRetentionQuotaCustomConfig";
import { RUMSdkConfigAttributes } from "./RUMSdkConfigAttributes";
import { RUMSdkConfigData } from "./RUMSdkConfigData";
import { RUMSdkConfigDynamicOption } from "./RUMSdkConfigDynamicOption";
import { RUMSdkConfigDynamicOptionPair } from "./RUMSdkConfigDynamicOptionPair";
import { RUMSdkConfigMatchOption } from "./RUMSdkConfigMatchOption";
import { RUMSdkConfigMeta } from "./RUMSdkConfigMeta";
import { RUMSdkConfigRUMAttributes } from "./RUMSdkConfigRUMAttributes";
import { RUMSdkConfigRUMUpdateAttributes } from "./RUMSdkConfigRUMUpdateAttributes";
import { RUMSdkConfigResponse } from "./RUMSdkConfigResponse";
import { RUMSdkConfigSerializedRegex } from "./RUMSdkConfigSerializedRegex";
import { RUMSdkConfigTracingUrlConfig } from "./RUMSdkConfigTracingUrlConfig";
import { RUMSdkConfigUpdateAttributes } from "./RUMSdkConfigUpdateAttributes";
import { RUMSdkConfigUpdateData } from "./RUMSdkConfigUpdateData";
import { RUMSdkConfigUpdateRequest } from "./RUMSdkConfigUpdateRequest";
import { RUMSearchEventsRequest } from "./RUMSearchEventsRequest";
import { RUMTimeseriesAggregateAttributes } from "./RUMTimeseriesAggregateAttributes";
import { RUMTimeseriesAggregateResource } from "./RUMTimeseriesAggregateResource";
import { RUMTimeseriesAggregateResponse } from "./RUMTimeseriesAggregateResponse";
import { RUMTimeseriesAttributes } from "./RUMTimeseriesAttributes";
import { RUMTimeseriesColumns } from "./RUMTimeseriesColumns";
import { RUMTimeseriesResource } from "./RUMTimeseriesResource";
import { RUMTimeseriesResponse } from "./RUMTimeseriesResponse";
import { RUMWarning } from "./RUMWarning";
import { ReactNativeSourcemapAttributes } from "./ReactNativeSourcemapAttributes";
import { ReactNativeSourcemapData } from "./ReactNativeSourcemapData";
import { ServiceRepositoryInfoRequest } from "./ServiceRepositoryInfoRequest";
import { ServiceRepositoryInfoRequestAttributes } from "./ServiceRepositoryInfoRequestAttributes";
import { ServiceRepositoryInfoRequestData } from "./ServiceRepositoryInfoRequestData";
import { ServiceRepositoryInfoResponse } from "./ServiceRepositoryInfoResponse";
import { ServiceRepositoryInfoResponseAttributes } from "./ServiceRepositoryInfoResponseAttributes";
import { ServiceRepositoryInfoResponseData } from "./ServiceRepositoryInfoResponseData";
import { SourcemapFileAttributes } from "./SourcemapFileAttributes";
import { SourcemapFileData } from "./SourcemapFileData";
import { SourcemapFileResponse } from "./SourcemapFileResponse";
import { SourcemapsListMeta } from "./SourcemapsListMeta";
import { SourcemapsListMetaPage } from "./SourcemapsListMetaPage";
import { SourcemapsResponse } from "./SourcemapsResponse";
import { TeamsOwnershipMappingBatchError } from "./TeamsOwnershipMappingBatchError";
import { TeamsOwnershipMappingBatchOperation } from "./TeamsOwnershipMappingBatchOperation";
import { TeamsOwnershipMappingBatchOperationData } from "./TeamsOwnershipMappingBatchOperationData";
import { TeamsOwnershipMappingBatchOperationDataAttributes } from "./TeamsOwnershipMappingBatchOperationDataAttributes";
import { TeamsOwnershipMappingBatchOperationRef } from "./TeamsOwnershipMappingBatchOperationRef";
import { TeamsOwnershipMappingBatchRequest } from "./TeamsOwnershipMappingBatchRequest";
import { TeamsOwnershipMappingBatchResponse } from "./TeamsOwnershipMappingBatchResponse";
import { TeamsOwnershipMappingBatchResult } from "./TeamsOwnershipMappingBatchResult";
import { TeamsOwnershipMappingBatchResultData } from "./TeamsOwnershipMappingBatchResultData";
import { TeamsOwnershipMappingBatchResultDataAttributes } from "./TeamsOwnershipMappingBatchResultDataAttributes";
import { TeamsOwnershipMappingCreateData } from "./TeamsOwnershipMappingCreateData";
import { TeamsOwnershipMappingCreateDataAttributes } from "./TeamsOwnershipMappingCreateDataAttributes";
import { TeamsOwnershipMappingCreateRequest } from "./TeamsOwnershipMappingCreateRequest";
import { TeamsOwnershipMappingResponse } from "./TeamsOwnershipMappingResponse";
import { TeamsOwnershipMappingResponseAttributes } from "./TeamsOwnershipMappingResponseAttributes";
import { TeamsOwnershipMappingResponseData } from "./TeamsOwnershipMappingResponseData";
import { TeamsOwnershipMappingsResponse } from "./TeamsOwnershipMappingsResponse";
import { TeamsOwnershipRuleResponseAttributes } from "./TeamsOwnershipRuleResponseAttributes";
import { TeamsOwnershipRuleResponseData } from "./TeamsOwnershipRuleResponseData";
import { TeamsOwnershipRuleTeamMapping } from "./TeamsOwnershipRuleTeamMapping";
import { TeamsOwnershipRulesResponse } from "./TeamsOwnershipRulesResponse";
import { TopLongTaskInvoker } from "./TopLongTaskInvoker";
import { WASMSourcemapAttributes } from "./WASMSourcemapAttributes";
import { WASMSourcemapData } from "./WASMSourcemapData";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    AggregatedLongTasksRequestType: ["aggregated_long_tasks"],
    AggregatedWaterfallPerformanceCriteriaMetric: [
      "loading_time",
      "largest_contentful_paint",
      "first_contentful_paint",
      "interaction_to_next_paint",
    ],
    AggregatedWaterfallRequestType: ["aggregated_waterfall"],
    ELFSourcemapMapKind: ["elf"],
    FlutterSourcemapMapKind: ["flutter"],
    IL2CPPSourcemapMapKind: ["il2cpp"],
    IOSSourcemapMapKind: ["ios"],
    JSSourcemapMapKind: ["js"],
    JVMSourcemapMapKind: ["jvm"],
    NDKSourcemapMapKind: ["ndk"],
    PortablePdbSourcemapMapKind: ["portable_pdb"],
    RUMAggregateSortType: ["alphabetical", "measure"],
    RUMAggregationFunction: [
      "count",
      "cardinality",
      "pc75",
      "pc90",
      "pc95",
      "pc98",
      "pc99",
      "sum",
      "min",
      "max",
      "avg",
      "median",
    ],
    RUMApplicationCreateType: ["rum_application_create"],
    RUMApplicationListType: ["rum_application"],
    RUMApplicationPlatformType: [
      "browser",
      "ios",
      "android",
      "react-native",
      "flutter",
      "roku",
      "electron",
      "unity",
      "kotlin-multiplatform",
      "react",
      "nextjs",
      "angular",
      "vuejs",
      "nuxt",
      "tanstack",
      "maui",
      "salesforce-lwc",
      "shopify",
      "cpp",
      "unreal",
    ],
    RUMApplicationType: ["rum_application"],
    RUMApplicationUpdateType: ["rum_application_update"],
    RUMArchiveConfigType: ["rum_archive_config"],
    RUMArchiveSessionType: ["rum_archive_session"],
    RUMComputeType: ["timeseries", "total"],
    RUMConfigType: ["rum_config"],
    RUMEventProcessingState: ["ALL", "ERROR_FOCUSED_MODE", "NONE"],
    RUMEventType: ["rum"],
    RUMExclusionFilterEventType: [
      "session",
      "view",
      "action",
      "error",
      "resource",
      "long_task",
      "vital",
    ],
    RUMExclusionFilterType: ["exclusion_filters"],
    RUMGeoIPProcessingType: ["rum_geoip_processing"],
    RUMMetricComputeAggregationType: ["count", "distribution"],
    RUMMetricEventType: [
      "session",
      "view",
      "action",
      "error",
      "resource",
      "long_task",
      "vital",
    ],
    RUMMetricType: ["rum_metrics"],
    RUMMetricUniquenessWhen: ["match", "end"],
    RUMOperationJourneyCompositeRuleKind: ["all_of", "in_order"],
    RUMOperationJourneyStepType: [
      "start",
      "update",
      "stop",
      "error",
      "abandoned",
    ],
    RUMOperationStrongLinkStatus: ["DRAFT", "CONFIRMED", "REJECTED"],
    RUMOperationStrongLinkType: ["strong_links"],
    RUMOperationStrongLinkUpdateStatus: ["CONFIRMED", "REJECTED"],
    RUMOperationType: ["operations"],
    RUMPermanentRetentionFilterID: [
      "rum_apm_flat_sampling",
      "synthetics_sessions",
      "forced_replay_sessions",
    ],
    RUMPermanentRetentionFilterType: ["permanent_retention_filters"],
    RUMProductAnalyticsRetentionState: ["MAX", "NONE"],
    RUMProductAnalyticsRetentionStateRequest: ["MAX", "NONE", "PREVIEW"],
    RUMRecoveryBatchListDataType: ["rum_batch_recovery_request"],
    RUMRecoveryBatchRequestType: ["batch"],
    RUMRecoveryCancelStatus: ["cancelled"],
    RUMRecoveryCountResponseDataType: ["rum_recovery_count"],
    RUMRecoveryDiscoveryStatus: [
      "QUEUED",
      "PENDING",
      "SLICING",
      "DISCOVERED",
      "PROCESSING",
      "COMPLETED",
      "FAILED",
      "CANCELLED",
    ],
    RUMRecoveryRequestStatus: [
      "PENDING",
      "PROCESSING",
      "COMPLETED",
      "FAILED",
      "CANCELLED",
      "EXPIRED",
    ],
    RUMRecoveryRequestType: ["rum_recovery_request"],
    RUMRecoverySessionStatus: [
      "AVAILABLE",
      "PENDING",
      "PROCESSING",
      "RECOVERED",
      "FAILED",
      "RETAINED",
      "EXPIRED",
      "CANCELLED",
    ],
    RUMRecoverySessionsRequestType: ["sessions"],
    RUMResponseStatus: ["done", "timeout"],
    RUMRetentionFilterEditionMode: ["unknown", "complete", "limited"],
    RUMRetentionFilterEventType: [
      "session",
      "view",
      "action",
      "error",
      "resource",
      "long_task",
      "vital",
      "operation",
      "execution_context",
    ],
    RUMRetentionFilterMetaSource: ["default", "ui", "terraform", "unknown"],
    RUMRetentionFilterTrack: ["rum", "product_analytics"],
    RUMRetentionFilterType: ["retention_filters"],
    RUMRetentionQuotaConfigType: ["rum_quota_config"],
    RUMRetentionQuotaMode: ["custom"],
    RUMRetentionQuotaReachedAction: ["stop", "slowdown"],
    RUMRetentionQuotaScopeType: ["application"],
    RUMRetentionQuotaWindowType: ["daily"],
    RUMSdkConfigDynamicOptionSerializedType: ["dynamic"],
    RUMSdkConfigDynamicOptionStrategy: ["js", "cookie", "dom", "localStorage"],
    RUMSdkConfigMatchOptionSerializedType: ["string", "regex"],
    RUMSdkConfigSerializedRegexType: ["regex"],
    RUMSdkConfigTracingUrlPropagatorType: [
      "datadog",
      "b3",
      "b3multi",
      "tracecontext",
    ],
    RUMSdkConfigType: ["rum_sdk_config"],
    RUMSort: ["timestamp", "-timestamp"],
    RUMSortOrder: ["asc", "desc"],
    RUMTimeseriesAggregateType: ["timeseries_aggregate"],
    RUMTimeseriesAggregation: ["min", "max", "avg", "sum"],
    RUMTimeseriesName: ["cpu", "memory"],
    RUMTimeseriesType: ["timeseries"],
    ReactNativeSourcemapMapKind: ["react"],
    ServiceRepositoryInfoDataType: ["service_repository_info"],
    ServiceRepositoryInfoStatus: [
      "success",
      "not_found",
      "no_repository",
      "internal_error",
      "unknown",
    ],
    SourcemapDataType: ["sourcemaps"],
    SourcemapFileDataType: ["sourcemap_files"],
    SourcemapMapKind: [
      "js",
      "jvm",
      "ios",
      "react",
      "flutter",
      "elf",
      "ndk",
      "il2cpp",
      "wasm",
      "portable_pdb",
    ],
    SourcemapSearchBy: ["debug_id"],
    SourcemapSymbolType: ["dwarf", "sourcemap"],
    TeamsOwnershipMappingBatchOperationOp: ["add", "remove"],
    TeamsOwnershipMappingType: ["teams_ownership_mappings"],
    TeamsOwnershipMatchType: ["exact", "prefix"],
    TeamsOwnershipRuleType: ["teams_ownership_grouped_mappings"],
    WASMSourcemapMapKind: ["wasm"],
  },
  oneOfMap: {
    RUMAggregateBucketValue: [
      "string",
      "number",
      "Array<RUMAggregateBucketValueTimeseriesPoint>",
    ],
    RUMBucketGroupByValue: ["string", "number"],
    RUMGroupByMissing: ["string", "number"],
    RUMGroupByTotal: ["boolean", "string", "number"],
    RUMRecoveryCreateAttributes: [
      "RUMRecoverySessionsCreateAttributes",
      "RUMRecoveryBatchCreateAttributes",
    ],
    SourcemapItem: [
      "JSSourcemapData",
      "ReactNativeSourcemapData",
      "IOSSourcemapData",
      "JVMSourcemapData",
      "FlutterSourcemapData",
      "ELFSourcemapData",
      "NDKSourcemapData",
      "IL2CPPSourcemapData",
      "WASMSourcemapData",
      "PortablePdbSourcemapData",
    ],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    AggregatedLongTasksByInvokerType: AggregatedLongTasksByInvokerType,
    AggregatedLongTasksRequest: AggregatedLongTasksRequest,
    AggregatedLongTasksRequestAttributes: AggregatedLongTasksRequestAttributes,
    AggregatedLongTasksRequestData: AggregatedLongTasksRequestData,
    AggregatedLongTasksResponse: AggregatedLongTasksResponse,
    AggregatedLongTasksResponseAttributes:
      AggregatedLongTasksResponseAttributes,
    AggregatedLongTasksResponseAttributesCriteria:
      AggregatedLongTasksResponseAttributesCriteria,
    AggregatedLongTasksResponseData: AggregatedLongTasksResponseData,
    AggregatedResource: AggregatedResource,
    AggregatedResourceTimingBreakdown: AggregatedResourceTimingBreakdown,
    AggregatedWaterfallPerformanceCriteria:
      AggregatedWaterfallPerformanceCriteria,
    AggregatedWaterfallRequest: AggregatedWaterfallRequest,
    AggregatedWaterfallRequestAttributes: AggregatedWaterfallRequestAttributes,
    AggregatedWaterfallRequestData: AggregatedWaterfallRequestData,
    AggregatedWaterfallResponse: AggregatedWaterfallResponse,
    AggregatedWaterfallResponseAttributes:
      AggregatedWaterfallResponseAttributes,
    AggregatedWaterfallResponseAttributesCriteria:
      AggregatedWaterfallResponseAttributesCriteria,
    AggregatedWaterfallResponseData: AggregatedWaterfallResponseData,
    ELFSourcemapAttributes: ELFSourcemapAttributes,
    ELFSourcemapData: ELFSourcemapData,
    FlutterSourcemapAttributes: FlutterSourcemapAttributes,
    FlutterSourcemapData: FlutterSourcemapData,
    IL2CPPSourcemapAttributes: IL2CPPSourcemapAttributes,
    IL2CPPSourcemapData: IL2CPPSourcemapData,
    IOSSourcemapAttributes: IOSSourcemapAttributes,
    IOSSourcemapData: IOSSourcemapData,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    JSSourcemapAttributes: JSSourcemapAttributes,
    JSSourcemapData: JSSourcemapData,
    JVMSourcemapAttributes: JVMSourcemapAttributes,
    JVMSourcemapData: JVMSourcemapData,
    ListSourcemapsResponse: ListSourcemapsResponse,
    LongTaskMetricStats: LongTaskMetricStats,
    LongTaskStatsPerView: LongTaskStatsPerView,
    NDKSourcemapAttributes: NDKSourcemapAttributes,
    NDKSourcemapData: NDKSourcemapData,
    PortablePdbSourcemapAttributes: PortablePdbSourcemapAttributes,
    PortablePdbSourcemapData: PortablePdbSourcemapData,
    RUMAggregateBucketValueTimeseriesPoint:
      RUMAggregateBucketValueTimeseriesPoint,
    RUMAggregateRequest: RUMAggregateRequest,
    RUMAggregateSort: RUMAggregateSort,
    RUMAggregationBucketsResponse: RUMAggregationBucketsResponse,
    RUMAnalyticsAggregateResponse: RUMAnalyticsAggregateResponse,
    RUMApplication: RUMApplication,
    RUMApplicationAttributes: RUMApplicationAttributes,
    RUMApplicationCreate: RUMApplicationCreate,
    RUMApplicationCreateAttributes: RUMApplicationCreateAttributes,
    RUMApplicationCreateRequest: RUMApplicationCreateRequest,
    RUMApplicationList: RUMApplicationList,
    RUMApplicationListAttributes: RUMApplicationListAttributes,
    RUMApplicationResponse: RUMApplicationResponse,
    RUMApplicationUpdate: RUMApplicationUpdate,
    RUMApplicationUpdateAttributes: RUMApplicationUpdateAttributes,
    RUMApplicationUpdateRequest: RUMApplicationUpdateRequest,
    RUMApplicationsResponse: RUMApplicationsResponse,
    RUMArchiveConfig: RUMArchiveConfig,
    RUMArchiveConfigAttributes: RUMArchiveConfigAttributes,
    RUMArchiveConfigListResponse: RUMArchiveConfigListResponse,
    RUMArchiveConfigMeta: RUMArchiveConfigMeta,
    RUMArchiveConfigPage: RUMArchiveConfigPage,
    RUMArchiveConfigResponse: RUMArchiveConfigResponse,
    RUMArchiveConfigUpsertAttributes: RUMArchiveConfigUpsertAttributes,
    RUMArchiveConfigUpsertData: RUMArchiveConfigUpsertData,
    RUMArchiveConfigUpsertRequest: RUMArchiveConfigUpsertRequest,
    RUMArchiveSession: RUMArchiveSession,
    RUMArchiveSessionAttributes: RUMArchiveSessionAttributes,
    RUMArchiveSessionRecoveryStatus: RUMArchiveSessionRecoveryStatus,
    RUMArchiveSessionsMeta: RUMArchiveSessionsMeta,
    RUMArchiveSessionsPage: RUMArchiveSessionsPage,
    RUMArchiveSessionsResponse: RUMArchiveSessionsResponse,
    RUMArchiveSessionsSearchAttributes: RUMArchiveSessionsSearchAttributes,
    RUMArchiveSessionsSearchData: RUMArchiveSessionsSearchData,
    RUMArchiveSessionsSearchRequest: RUMArchiveSessionsSearchRequest,
    RUMBucketResponse: RUMBucketResponse,
    RUMCompute: RUMCompute,
    RUMConfigAttributes: RUMConfigAttributes,
    RUMConfigCreateAttributes: RUMConfigCreateAttributes,
    RUMConfigCreateData: RUMConfigCreateData,
    RUMConfigCreateRequest: RUMConfigCreateRequest,
    RUMConfigData: RUMConfigData,
    RUMConfigResponse: RUMConfigResponse,
    RUMConfigUpdateAttributes: RUMConfigUpdateAttributes,
    RUMConfigUpdateData: RUMConfigUpdateData,
    RUMConfigUpdateRequest: RUMConfigUpdateRequest,
    RUMCrossProductSampling: RUMCrossProductSampling,
    RUMCrossProductSamplingCreate: RUMCrossProductSamplingCreate,
    RUMCrossProductSamplingUpdate: RUMCrossProductSamplingUpdate,
    RUMEvent: RUMEvent,
    RUMEventAttributes: RUMEventAttributes,
    RUMEventProcessingScale: RUMEventProcessingScale,
    RUMEventsResponse: RUMEventsResponse,
    RUMExclusionFilterAttributes: RUMExclusionFilterAttributes,
    RUMExclusionFilterCreateAttributes: RUMExclusionFilterCreateAttributes,
    RUMExclusionFilterCreateData: RUMExclusionFilterCreateData,
    RUMExclusionFilterCreateRequest: RUMExclusionFilterCreateRequest,
    RUMExclusionFilterData: RUMExclusionFilterData,
    RUMExclusionFilterMeta: RUMExclusionFilterMeta,
    RUMExclusionFilterResponse: RUMExclusionFilterResponse,
    RUMExclusionFilterUpdateAttributes: RUMExclusionFilterUpdateAttributes,
    RUMExclusionFilterUpdateData: RUMExclusionFilterUpdateData,
    RUMExclusionFilterUpdateRequest: RUMExclusionFilterUpdateRequest,
    RUMExclusionFiltersResponse: RUMExclusionFiltersResponse,
    RUMGeoIPProcessingAttributes: RUMGeoIPProcessingAttributes,
    RUMGeoIPProcessingData: RUMGeoIPProcessingData,
    RUMGeoIPProcessingResponse: RUMGeoIPProcessingResponse,
    RUMGeoIPProcessingUpdateAttributes: RUMGeoIPProcessingUpdateAttributes,
    RUMGeoIPProcessingUpdateData: RUMGeoIPProcessingUpdateData,
    RUMGeoIPProcessingUpdateRequest: RUMGeoIPProcessingUpdateRequest,
    RUMGroupBy: RUMGroupBy,
    RUMGroupByHistogram: RUMGroupByHistogram,
    RUMManagedArchiveErrorResponse: RUMManagedArchiveErrorResponse,
    RUMMetricCompute: RUMMetricCompute,
    RUMMetricCreateAttributes: RUMMetricCreateAttributes,
    RUMMetricCreateData: RUMMetricCreateData,
    RUMMetricCreateRequest: RUMMetricCreateRequest,
    RUMMetricFilter: RUMMetricFilter,
    RUMMetricGroupBy: RUMMetricGroupBy,
    RUMMetricResponse: RUMMetricResponse,
    RUMMetricResponseAttributes: RUMMetricResponseAttributes,
    RUMMetricResponseCompute: RUMMetricResponseCompute,
    RUMMetricResponseData: RUMMetricResponseData,
    RUMMetricResponseFilter: RUMMetricResponseFilter,
    RUMMetricResponseGroupBy: RUMMetricResponseGroupBy,
    RUMMetricResponseUniqueness: RUMMetricResponseUniqueness,
    RUMMetricUniqueness: RUMMetricUniqueness,
    RUMMetricUpdateAttributes: RUMMetricUpdateAttributes,
    RUMMetricUpdateCompute: RUMMetricUpdateCompute,
    RUMMetricUpdateData: RUMMetricUpdateData,
    RUMMetricUpdateRequest: RUMMetricUpdateRequest,
    RUMMetricsResponse: RUMMetricsResponse,
    RUMOperationCreateRequest: RUMOperationCreateRequest,
    RUMOperationCreateRequestData: RUMOperationCreateRequestData,
    RUMOperationJourneyCompositeRule: RUMOperationJourneyCompositeRule,
    RUMOperationJourneyNode: RUMOperationJourneyNode,
    RUMOperationJourneyPredicate: RUMOperationJourneyPredicate,
    RUMOperationJourneyRUM: RUMOperationJourneyRUM,
    RUMOperationJourneyStep: RUMOperationJourneyStep,
    RUMOperationRequestAttributes: RUMOperationRequestAttributes,
    RUMOperationResponse: RUMOperationResponse,
    RUMOperationResponseAttributes: RUMOperationResponseAttributes,
    RUMOperationResponseData: RUMOperationResponseData,
    RUMOperationStrongLinkCreateRequest: RUMOperationStrongLinkCreateRequest,
    RUMOperationStrongLinkCreateRequestAttributes:
      RUMOperationStrongLinkCreateRequestAttributes,
    RUMOperationStrongLinkCreateRequestData:
      RUMOperationStrongLinkCreateRequestData,
    RUMOperationStrongLinkResponse: RUMOperationStrongLinkResponse,
    RUMOperationStrongLinkResponseAttributes:
      RUMOperationStrongLinkResponseAttributes,
    RUMOperationStrongLinkResponseData: RUMOperationStrongLinkResponseData,
    RUMOperationStrongLinkUpdateRequest: RUMOperationStrongLinkUpdateRequest,
    RUMOperationStrongLinkUpdateRequestAttributes:
      RUMOperationStrongLinkUpdateRequestAttributes,
    RUMOperationStrongLinkUpdateRequestData:
      RUMOperationStrongLinkUpdateRequestData,
    RUMOperationStrongLinksListResponse: RUMOperationStrongLinksListResponse,
    RUMOperationStrongLinksListResponseMeta:
      RUMOperationStrongLinksListResponseMeta,
    RUMOperationUpdateRequest: RUMOperationUpdateRequest,
    RUMOperationUpdateRequestData: RUMOperationUpdateRequestData,
    RUMOperationUser: RUMOperationUser,
    RUMOperationsListResponse: RUMOperationsListResponse,
    RUMOperationsListResponseLinks: RUMOperationsListResponseLinks,
    RUMOperationsListResponseMeta: RUMOperationsListResponseMeta,
    RUMOperationsListResponseMetaPage: RUMOperationsListResponseMetaPage,
    RUMPermanentRetentionFilterAttributes:
      RUMPermanentRetentionFilterAttributes,
    RUMPermanentRetentionFilterData: RUMPermanentRetentionFilterData,
    RUMPermanentRetentionFilterEditability:
      RUMPermanentRetentionFilterEditability,
    RUMPermanentRetentionFilterResponse: RUMPermanentRetentionFilterResponse,
    RUMPermanentRetentionFilterUpdateAttributes:
      RUMPermanentRetentionFilterUpdateAttributes,
    RUMPermanentRetentionFilterUpdateData:
      RUMPermanentRetentionFilterUpdateData,
    RUMPermanentRetentionFilterUpdateRequest:
      RUMPermanentRetentionFilterUpdateRequest,
    RUMPermanentRetentionFiltersResponse: RUMPermanentRetentionFiltersResponse,
    RUMProductAnalyticsRetentionScale: RUMProductAnalyticsRetentionScale,
    RUMProductScales: RUMProductScales,
    RUMQueryFilter: RUMQueryFilter,
    RUMQueryOptions: RUMQueryOptions,
    RUMQueryPageOptions: RUMQueryPageOptions,
    RUMRecoveredSession: RUMRecoveredSession,
    RUMRecoveryBatchCreateAttributes: RUMRecoveryBatchCreateAttributes,
    RUMRecoveryBatchListAttributes: RUMRecoveryBatchListAttributes,
    RUMRecoveryBatchListData: RUMRecoveryBatchListData,
    RUMRecoveryBatchListMeta: RUMRecoveryBatchListMeta,
    RUMRecoveryBatchListResponse: RUMRecoveryBatchListResponse,
    RUMRecoveryCancelAttributes: RUMRecoveryCancelAttributes,
    RUMRecoveryCancelData: RUMRecoveryCancelData,
    RUMRecoveryCancelRequest: RUMRecoveryCancelRequest,
    RUMRecoveryCancelResponse: RUMRecoveryCancelResponse,
    RUMRecoveryCancelResponseAttributes: RUMRecoveryCancelResponseAttributes,
    RUMRecoveryCancelResponseData: RUMRecoveryCancelResponseData,
    RUMRecoveryCountAttributes: RUMRecoveryCountAttributes,
    RUMRecoveryCountRequest: RUMRecoveryCountRequest,
    RUMRecoveryCountRequestData: RUMRecoveryCountRequestData,
    RUMRecoveryCountResponse: RUMRecoveryCountResponse,
    RUMRecoveryCountResponseAttributes: RUMRecoveryCountResponseAttributes,
    RUMRecoveryCountResponseData: RUMRecoveryCountResponseData,
    RUMRecoveryCreateData: RUMRecoveryCreateData,
    RUMRecoveryCreateRequest: RUMRecoveryCreateRequest,
    RUMRecoveryCreateResponse: RUMRecoveryCreateResponse,
    RUMRecoveryCreateResponseAttributes: RUMRecoveryCreateResponseAttributes,
    RUMRecoveryCreateResponseData: RUMRecoveryCreateResponseData,
    RUMRecoveryRequestAttributes: RUMRecoveryRequestAttributes,
    RUMRecoveryRequestData: RUMRecoveryRequestData,
    RUMRecoveryRequestResponse: RUMRecoveryRequestResponse,
    RUMRecoverySessionInput: RUMRecoverySessionInput,
    RUMRecoverySessionsCreateAttributes: RUMRecoverySessionsCreateAttributes,
    RUMResponseLinks: RUMResponseLinks,
    RUMResponseMetadata: RUMResponseMetadata,
    RUMResponsePage: RUMResponsePage,
    RUMRetentionFilterAttributes: RUMRetentionFilterAttributes,
    RUMRetentionFilterCreateAttributes: RUMRetentionFilterCreateAttributes,
    RUMRetentionFilterCreateData: RUMRetentionFilterCreateData,
    RUMRetentionFilterCreateRequest: RUMRetentionFilterCreateRequest,
    RUMRetentionFilterData: RUMRetentionFilterData,
    RUMRetentionFilterMeta: RUMRetentionFilterMeta,
    RUMRetentionFilterResponse: RUMRetentionFilterResponse,
    RUMRetentionFilterUpdateAttributes: RUMRetentionFilterUpdateAttributes,
    RUMRetentionFilterUpdateData: RUMRetentionFilterUpdateData,
    RUMRetentionFilterUpdateRequest: RUMRetentionFilterUpdateRequest,
    RUMRetentionFiltersOrderData: RUMRetentionFiltersOrderData,
    RUMRetentionFiltersOrderRequest: RUMRetentionFiltersOrderRequest,
    RUMRetentionFiltersOrderResponse: RUMRetentionFiltersOrderResponse,
    RUMRetentionFiltersResponse: RUMRetentionFiltersResponse,
    RUMRetentionQuotaConfigAttributes: RUMRetentionQuotaConfigAttributes,
    RUMRetentionQuotaConfigData: RUMRetentionQuotaConfigData,
    RUMRetentionQuotaConfigResponse: RUMRetentionQuotaConfigResponse,
    RUMRetentionQuotaConfigUpdateAttributes:
      RUMRetentionQuotaConfigUpdateAttributes,
    RUMRetentionQuotaConfigUpdateData: RUMRetentionQuotaConfigUpdateData,
    RUMRetentionQuotaConfigUpdateRequest: RUMRetentionQuotaConfigUpdateRequest,
    RUMRetentionQuotaCustomConfig: RUMRetentionQuotaCustomConfig,
    RUMSdkConfigAttributes: RUMSdkConfigAttributes,
    RUMSdkConfigData: RUMSdkConfigData,
    RUMSdkConfigDynamicOption: RUMSdkConfigDynamicOption,
    RUMSdkConfigDynamicOptionPair: RUMSdkConfigDynamicOptionPair,
    RUMSdkConfigMatchOption: RUMSdkConfigMatchOption,
    RUMSdkConfigMeta: RUMSdkConfigMeta,
    RUMSdkConfigRUMAttributes: RUMSdkConfigRUMAttributes,
    RUMSdkConfigRUMUpdateAttributes: RUMSdkConfigRUMUpdateAttributes,
    RUMSdkConfigResponse: RUMSdkConfigResponse,
    RUMSdkConfigSerializedRegex: RUMSdkConfigSerializedRegex,
    RUMSdkConfigTracingUrlConfig: RUMSdkConfigTracingUrlConfig,
    RUMSdkConfigUpdateAttributes: RUMSdkConfigUpdateAttributes,
    RUMSdkConfigUpdateData: RUMSdkConfigUpdateData,
    RUMSdkConfigUpdateRequest: RUMSdkConfigUpdateRequest,
    RUMSearchEventsRequest: RUMSearchEventsRequest,
    RUMTimeseriesAggregateAttributes: RUMTimeseriesAggregateAttributes,
    RUMTimeseriesAggregateResource: RUMTimeseriesAggregateResource,
    RUMTimeseriesAggregateResponse: RUMTimeseriesAggregateResponse,
    RUMTimeseriesAttributes: RUMTimeseriesAttributes,
    RUMTimeseriesColumns: RUMTimeseriesColumns,
    RUMTimeseriesResource: RUMTimeseriesResource,
    RUMTimeseriesResponse: RUMTimeseriesResponse,
    RUMWarning: RUMWarning,
    ReactNativeSourcemapAttributes: ReactNativeSourcemapAttributes,
    ReactNativeSourcemapData: ReactNativeSourcemapData,
    ServiceRepositoryInfoRequest: ServiceRepositoryInfoRequest,
    ServiceRepositoryInfoRequestAttributes:
      ServiceRepositoryInfoRequestAttributes,
    ServiceRepositoryInfoRequestData: ServiceRepositoryInfoRequestData,
    ServiceRepositoryInfoResponse: ServiceRepositoryInfoResponse,
    ServiceRepositoryInfoResponseAttributes:
      ServiceRepositoryInfoResponseAttributes,
    ServiceRepositoryInfoResponseData: ServiceRepositoryInfoResponseData,
    SourcemapFileAttributes: SourcemapFileAttributes,
    SourcemapFileData: SourcemapFileData,
    SourcemapFileResponse: SourcemapFileResponse,
    SourcemapsListMeta: SourcemapsListMeta,
    SourcemapsListMetaPage: SourcemapsListMetaPage,
    SourcemapsResponse: SourcemapsResponse,
    TeamsOwnershipMappingBatchError: TeamsOwnershipMappingBatchError,
    TeamsOwnershipMappingBatchOperation: TeamsOwnershipMappingBatchOperation,
    TeamsOwnershipMappingBatchOperationData:
      TeamsOwnershipMappingBatchOperationData,
    TeamsOwnershipMappingBatchOperationDataAttributes:
      TeamsOwnershipMappingBatchOperationDataAttributes,
    TeamsOwnershipMappingBatchOperationRef:
      TeamsOwnershipMappingBatchOperationRef,
    TeamsOwnershipMappingBatchRequest: TeamsOwnershipMappingBatchRequest,
    TeamsOwnershipMappingBatchResponse: TeamsOwnershipMappingBatchResponse,
    TeamsOwnershipMappingBatchResult: TeamsOwnershipMappingBatchResult,
    TeamsOwnershipMappingBatchResultData: TeamsOwnershipMappingBatchResultData,
    TeamsOwnershipMappingBatchResultDataAttributes:
      TeamsOwnershipMappingBatchResultDataAttributes,
    TeamsOwnershipMappingCreateData: TeamsOwnershipMappingCreateData,
    TeamsOwnershipMappingCreateDataAttributes:
      TeamsOwnershipMappingCreateDataAttributes,
    TeamsOwnershipMappingCreateRequest: TeamsOwnershipMappingCreateRequest,
    TeamsOwnershipMappingResponse: TeamsOwnershipMappingResponse,
    TeamsOwnershipMappingResponseAttributes:
      TeamsOwnershipMappingResponseAttributes,
    TeamsOwnershipMappingResponseData: TeamsOwnershipMappingResponseData,
    TeamsOwnershipMappingsResponse: TeamsOwnershipMappingsResponse,
    TeamsOwnershipRuleResponseAttributes: TeamsOwnershipRuleResponseAttributes,
    TeamsOwnershipRuleResponseData: TeamsOwnershipRuleResponseData,
    TeamsOwnershipRuleTeamMapping: TeamsOwnershipRuleTeamMapping,
    TeamsOwnershipRulesResponse: TeamsOwnershipRulesResponse,
    TopLongTaskInvoker: TopLongTaskInvoker,
    WASMSourcemapAttributes: WASMSourcemapAttributes,
    WASMSourcemapData: WASMSourcemapData,
  },
};
