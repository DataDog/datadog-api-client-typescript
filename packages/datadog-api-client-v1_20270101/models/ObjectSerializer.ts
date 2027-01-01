import { APIErrorResponse } from "../../datadog-api-client-v1/models/APIErrorResponse";
import { AggregateAugmentedQuery } from "./AggregateAugmentedQuery";
import { AggregateCompute } from "./AggregateCompute";
import { AggregateFilteredQuery } from "./AggregateFilteredQuery";
import { AggregateSegmentQuery } from "./AggregateSegmentQuery";
import { AlertGraphWidgetDefinition } from "./AlertGraphWidgetDefinition";
import { AlertValueWidgetDefinition } from "./AlertValueWidgetDefinition";
import { AnomalyDetectionConfig } from "./AnomalyDetectionConfig";
import { ApmMetricsHistogramRequest } from "./ApmMetricsHistogramRequest";
import { ApmRecommendationsStreamGroupBy } from "./ApmRecommendationsStreamGroupBy";
import { ApmRecommendationsStreamQuery } from "./ApmRecommendationsStreamQuery";
import { ApmStatsHistogramRequest } from "./ApmStatsHistogramRequest";
import { ApmStatsQuery } from "./ApmStatsQuery";
import { ApmStatsQueryColumnType } from "../../datadog-api-client-v1/models/ApmStatsQueryColumnType";
import { ApmStatsQueryDefinition } from "../../datadog-api-client-v1/models/ApmStatsQueryDefinition";
import { AppBuilderInputValue } from "./AppBuilderInputValue";
import { AudienceFilterItem } from "./AudienceFilterItem";
import { AudienceFilters } from "./AudienceFilters";
import { AudienceSegmentItem } from "./AudienceSegmentItem";
import { AuditStreamQuery } from "./AuditStreamQuery";
import { AugmentedQueryJoinCondition } from "./AugmentedQueryJoinCondition";
import { Axis } from "./Axis";
import { BackendDistributionYAxis } from "./BackendDistributionYAxis";
import { BackendRetentionGridQuery } from "./BackendRetentionGridQuery";
import { BackendRetentionGridQuerySampling } from "./BackendRetentionGridQuerySampling";
import { BackendRetentionGridRequest } from "./BackendRetentionGridRequest";
import { BackendTimeseriesAxisDefinition } from "./BackendTimeseriesAxisDefinition";
import { BarChartWidgetDefinition } from "./BarChartWidgetDefinition";
import { BarChartWidgetFlat } from "../../datadog-api-client-v1/models/BarChartWidgetFlat";
import { BarChartWidgetRequest } from "../../datadog-api-client-v1/models/BarChartWidgetRequest";
import { BarChartWidgetStacked } from "../../datadog-api-client-v1/models/BarChartWidgetStacked";
import { BarChartWidgetStyle } from "../../datadog-api-client-v1/models/BarChartWidgetStyle";
import { BasicListStreamQuery } from "./BasicListStreamQuery";
import { BetweenModeQuery } from "./BetweenModeQuery";
import { BetweenModeQueryExpandedPrefixesItem } from "./BetweenModeQueryExpandedPrefixesItem";
import { BetweenModeQuerySampling } from "./BetweenModeQuerySampling";
import { BetweenModeQueryTarget } from "./BetweenModeQueryTarget";
import { CalendarIntervalDay } from "./CalendarIntervalDay";
import { CalendarIntervalMonth } from "./CalendarIntervalMonth";
import { CalendarIntervalWeek } from "./CalendarIntervalWeek";
import { CalendarIntervalYear } from "./CalendarIntervalYear";
import { CalendarShift } from "./CalendarShift";
import { CalendarShiftSplitConfig } from "./CalendarShiftSplitConfig";
import { CaseCompute } from "./CaseCompute";
import { CaseGroupBy } from "./CaseGroupBy";
import { CellScope } from "./CellScope";
import { CellScopeCohortTargetAggregation } from "./CellScopeCohortTargetAggregation";
import { CellScopeCohortTargetIndex } from "./CellScopeCohortTargetIndex";
import { CellScopeReturnPeriodTarget } from "./CellScopeReturnPeriodTarget";
import { ChangeBackendRequestFormula } from "./ChangeBackendRequestFormula";
import { ChangeBackendRequestQ } from "./ChangeBackendRequestQ";
import { ChangeDurationCustomTimeframe } from "./ChangeDurationCustomTimeframe";
import { ChangeDurationType } from "./ChangeDurationType";
import { ChangeWidgetDefinition } from "./ChangeWidgetDefinition";
import { ChangeWidgetRequest } from "../../datadog-api-client-v1/models/ChangeWidgetRequest";
import { CheckStatusWidgetDefinition } from "./CheckStatusWidgetDefinition";
import { CohortRequest } from "./CohortRequest";
import { CohortScope } from "./CohortScope";
import { CohortScopeTargetAggregation } from "./CohortScopeTargetAggregation";
import { CohortScopeTargetIndex } from "./CohortScopeTargetIndex";
import { CohortWidgetDefinition } from "./CohortWidgetDefinition";
import { ComparisonCustomTimeframe } from "../../datadog-api-client-v1/models/ComparisonCustomTimeframe";
import { ComparisonDuration } from "../../datadog-api-client-v1/models/ComparisonDuration";
import { ComparisonRequest } from "./ComparisonRequest";
import { CompositeAudienceFiltersQuery } from "./CompositeAudienceFiltersQuery";
import { CompositeCompute } from "./CompositeCompute";
import { CompositeEventsPlatformQuery } from "./CompositeEventsPlatformQuery";
import { CompositeEventsPlatformQueryDefinition } from "./CompositeEventsPlatformQueryDefinition";
import { CompositeEventsPlatformSubQueryDefinition } from "./CompositeEventsPlatformSubQueryDefinition";
import { CompositeReferentialDataQuery } from "./CompositeReferentialDataQuery";
import { CompositeReferentialDataQueryComputeItem } from "./CompositeReferentialDataQueryComputeItem";
import { CompositeStreamRequest } from "./CompositeStreamRequest";
import { CompositeStreamRequestColumn } from "./CompositeStreamRequestColumn";
import { ContextMenuLink } from "./ContextMenuLink";
import { CustomTopologyMapInlineData } from "./CustomTopologyMapInlineData";
import { CustomTopologyMapInlineEdgeColumn } from "./CustomTopologyMapInlineEdgeColumn";
import { CustomTopologyMapInlineEdgesData } from "./CustomTopologyMapInlineEdgesData";
import { CustomTopologyMapInlineNodeIdColumn } from "./CustomTopologyMapInlineNodeIdColumn";
import { CustomTopologyMapInlineNodeStringColumn } from "./CustomTopologyMapInlineNodeStringColumn";
import { CustomTopologyMapInlineNodeValueColumn } from "./CustomTopologyMapInlineNodeValueColumn";
import { CustomTopologyMapInlineNodeValueColumnMeta } from "./CustomTopologyMapInlineNodeValueColumnMeta";
import { CustomTopologyMapInlineNodesData } from "./CustomTopologyMapInlineNodesData";
import { CustomTopologyMapLayout } from "./CustomTopologyMapLayout";
import { CustomTopologyMapProjection } from "./CustomTopologyMapProjection";
import { CustomTopologyMapProjectionDimensionsItem } from "./CustomTopologyMapProjectionDimensionsItem";
import { CustomTopologyMapTileDefRequest } from "./CustomTopologyMapTileDefRequest";
import { Dashboard } from "./Dashboard";
import { DashboardFixedTimeframe } from "../../datadog-api-client-v1/models/DashboardFixedTimeframe";
import { DashboardLiveTimeframe } from "../../datadog-api-client-v1/models/DashboardLiveTimeframe";
import { DashboardTab } from "../../datadog-api-client-v1/models/DashboardTab";
import { DashboardTemplateVariable } from "../../datadog-api-client-v1/models/DashboardTemplateVariable";
import { DashboardTemplateVariablePreset } from "../../datadog-api-client-v1/models/DashboardTemplateVariablePreset";
import { DashboardTemplateVariablePresetValue } from "../../datadog-api-client-v1/models/DashboardTemplateVariablePresetValue";
import { DataObservabilityLineageTopologyRequest } from "./DataObservabilityLineageTopologyRequest";
import { DataStreamsTopologyQuery } from "./DataStreamsTopologyQuery";
import { DataStreamsTopologyRequest } from "./DataStreamsTopologyRequest";
import { DatasetCompute } from "./DatasetCompute";
import { DatasetGroupBy } from "./DatasetGroupBy";
import { DatasetListQuery } from "./DatasetListQuery";
import { DatasetListQuerySort } from "./DatasetListQuerySort";
import { DatasetListQuerySortField } from "../../datadog-api-client-v1/models/DatasetListQuerySortField";
import { DatasetListRequest } from "./DatasetListRequest";
import { DatasetSort } from "./DatasetSort";
import { DatasetSortField } from "./DatasetSortField";
import { DistributionBackendRequestApmQuery } from "./DistributionBackendRequestApmQuery";
import { DistributionBackendRequestApmStatsQuery } from "./DistributionBackendRequestApmStatsQuery";
import { DistributionBackendRequestAuditQuery } from "./DistributionBackendRequestAuditQuery";
import { DistributionBackendRequestEventQuery } from "./DistributionBackendRequestEventQuery";
import { DistributionBackendRequestFormula } from "./DistributionBackendRequestFormula";
import { DistributionBackendRequestHistogram } from "./DistributionBackendRequestHistogram";
import { DistributionBackendRequestHistogram2 } from "./DistributionBackendRequestHistogram2";
import { DistributionBackendRequestHistogram3 } from "./DistributionBackendRequestHistogram3";
import { DistributionBackendRequestLogQuery } from "./DistributionBackendRequestLogQuery";
import { DistributionBackendRequestNetworkQuery } from "./DistributionBackendRequestNetworkQuery";
import { DistributionBackendRequestProfileMetricsQuery } from "./DistributionBackendRequestProfileMetricsQuery";
import { DistributionBackendRequestRumQuery } from "./DistributionBackendRequestRumQuery";
import { DistributionBackendRequestSecurityQuery } from "./DistributionBackendRequestSecurityQuery";
import { DistributionWidgetDefinition } from "./DistributionWidgetDefinition";
import { DistributionWidgetRequest } from "../../datadog-api-client-v1/models/DistributionWidgetRequest";
import { DistributionWidgetXAxis } from "../../datadog-api-client-v1/models/DistributionWidgetXAxis";
import { DistributionWidgetYAxis } from "../../datadog-api-client-v1/models/DistributionWidgetYAxis";
import { DistributionXAxis } from "./DistributionXAxis";
import { DoraListStreamQuery } from "./DoraListStreamQuery";
import { EmbeddedAppWidgetDefinitionAppId } from "./EmbeddedAppWidgetDefinitionAppId";
import { EmbeddedAppWidgetDefinitionTemplateId } from "./EmbeddedAppWidgetDefinitionTemplateId";
import { EmbeddedAppWidgetInput } from "../../datadog-api-client-v1/models/EmbeddedAppWidgetInput";
import { EventPatternGroupBy } from "./EventPatternGroupBy";
import { EventQueryDefinition } from "../../datadog-api-client-v1/models/EventQueryDefinition";
import { EventStreamQuery } from "./EventStreamQuery";
import { EventStreamWidgetDefinition } from "./EventStreamWidgetDefinition";
import { EventTimelineWidgetDefinition } from "./EventTimelineWidgetDefinition";
import { EventsCalculatedField } from "./EventsCalculatedField";
import { EventsContext } from "./EventsContext";
import { EventsDataExtraction } from "./EventsDataExtraction";
import { EventsDataExtractionExtraction } from "./EventsDataExtractionExtraction";
import { EventsHistogramRequest } from "./EventsHistogramRequest";
import { EventsPlatformDataProjectionQuery } from "./EventsPlatformDataProjectionQuery";
import { EventsPlatformDataProjectionQueryDefinition } from "./EventsPlatformDataProjectionQueryDefinition";
import { EventsPlatformListStreamQuery } from "./EventsPlatformListStreamQuery";
import { FilteredQueryFilterItem } from "./FilteredQueryFilterItem";
import { FixedSpan2 } from "./FixedSpan2";
import { FlatSortByLabel } from "./FlatSortByLabel";
import { FlatSortByValue } from "./FlatSortByValue";
import { FormattedScalarFormulaRequest } from "./FormattedScalarFormulaRequest";
import { FormulaAndFunctionApmDependencyStatsQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionApmDependencyStatsQueryDefinition";
import { FormulaAndFunctionApmMetricsQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionApmMetricsQueryDefinition";
import { FormulaAndFunctionApmResourceStatsQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionApmResourceStatsQueryDefinition";
import { FormulaAndFunctionCloudCostQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionCloudCostQueryDefinition";
import { FormulaAndFunctionEventQueryDefinition } from "./FormulaAndFunctionEventQueryDefinition";
import { FormulaAndFunctionEventQueryDefinitionCompute } from "./FormulaAndFunctionEventQueryDefinitionCompute";
import { FormulaAndFunctionEventQueryDefinitionSearch } from "../../datadog-api-client-v1/models/FormulaAndFunctionEventQueryDefinitionSearch";
import { FormulaAndFunctionEventQueryGroupBy } from "./FormulaAndFunctionEventQueryGroupBy";
import { FormulaAndFunctionEventQueryGroupByFields } from "./FormulaAndFunctionEventQueryGroupByFields";
import { FormulaAndFunctionEventQueryGroupBySort } from "./FormulaAndFunctionEventQueryGroupBySort";
import { FormulaAndFunctionMetricQueryDefinition } from "./FormulaAndFunctionMetricQueryDefinition";
import { FormulaAndFunctionProcessQueryDefinition } from "./FormulaAndFunctionProcessQueryDefinition";
import { FormulaAndFunctionProductAnalyticsExtendedQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionProductAnalyticsExtendedQueryDefinition";
import { FormulaAndFunctionRetentionQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionRetentionQueryDefinition";
import { FormulaAndFunctionSLOQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionSLOQueryDefinition";
import { FormulaAndFunctionUserJourneyQueryDefinition } from "../../datadog-api-client-v1/models/FormulaAndFunctionUserJourneyQueryDefinition";
import { FormulaApmDependencyStatsQuery } from "./FormulaApmDependencyStatsQuery";
import { FormulaApmMetricsQuery } from "./FormulaApmMetricsQuery";
import { FormulaApmResourceStatsQuery } from "./FormulaApmResourceStatsQuery";
import { FormulaCaseQuery } from "./FormulaCaseQuery";
import { FormulaChangeTrackingQuery } from "./FormulaChangeTrackingQuery";
import { FormulaDataQualityMetricsQuery } from "./FormulaDataQualityMetricsQuery";
import { FormulaDataQualityMetricsQueryAnomalyOptions } from "./FormulaDataQualityMetricsQueryAnomalyOptions";
import { FormulaDatasetQuery } from "./FormulaDatasetQuery";
import { FormulaDetectionRulesQuery } from "./FormulaDetectionRulesQuery";
import { FormulaDoraQuery } from "./FormulaDoraQuery";
import { FormulaEventsQuery } from "./FormulaEventsQuery";
import { FormulaGraphQuery } from "./FormulaGraphQuery";
import { FormulaGraphQueryCompute } from "./FormulaGraphQueryCompute";
import { FormulaGraphQueryGroupByItem } from "./FormulaGraphQueryGroupByItem";
import { FormulaIncidentsQuery } from "./FormulaIncidentsQuery";
import { FormulaManagedResourceQuery } from "./FormulaManagedResourceQuery";
import { FormulaOrderByFormulaIndex } from "./FormulaOrderByFormulaIndex";
import { FormulaOrderByGroup } from "./FormulaOrderByGroup";
import { FormulaProductAnalyticsExtendedQuery } from "./FormulaProductAnalyticsExtendedQuery";
import { FormulaReferenceTableQuery } from "./FormulaReferenceTableQuery";
import { FormulaRetentionQuery } from "./FormulaRetentionQuery";
import { FormulaRetentionQuerySampling } from "./FormulaRetentionQuerySampling";
import { FormulaSloQuery } from "./FormulaSloQuery";
import { FormulaUserJourneyQuery } from "./FormulaUserJourneyQuery";
import { FormulaUserJourneyQueryCompute } from "./FormulaUserJourneyQueryCompute";
import { FreeTextWidgetDefinition } from "./FreeTextWidgetDefinition";
import { FunnelComparisonCustomTimeframe } from "../../datadog-api-client-v1/models/FunnelComparisonCustomTimeframe";
import { FunnelComparisonDuration } from "../../datadog-api-client-v1/models/FunnelComparisonDuration";
import { FunnelQuery } from "../../datadog-api-client-v1/models/FunnelQuery";
import { FunnelStep } from "../../datadog-api-client-v1/models/FunnelStep";
import { FunnelWidgetDefinition } from "./FunnelWidgetDefinition";
import { FunnelWidgetRequest } from "../../datadog-api-client-v1/models/FunnelWidgetRequest";
import { GeomapBackendPointsRequestDataProjection } from "./GeomapBackendPointsRequestDataProjection";
import { GeomapBackendPointsRequestNetworkDevicesGeomap } from "./GeomapBackendPointsRequestNetworkDevicesGeomap";
import { GeomapBackendPointsRequestNetworkDevicesGeomapQuery } from "./GeomapBackendPointsRequestNetworkDevicesGeomapQuery";
import { GeomapBackendPointsRequestVariant1 } from "./GeomapBackendPointsRequestVariant1";
import { GeomapBackendPointsRequestVariant2 } from "./GeomapBackendPointsRequestVariant2";
import { GeomapBackendPointsRequestVariant3 } from "./GeomapBackendPointsRequestVariant3";
import { GeomapBackendRegionsRequestApmQuery } from "./GeomapBackendRegionsRequestApmQuery";
import { GeomapBackendRegionsRequestAuditQuery } from "./GeomapBackendRegionsRequestAuditQuery";
import { GeomapBackendRegionsRequestEventQuery } from "./GeomapBackendRegionsRequestEventQuery";
import { GeomapBackendRegionsRequestFormula } from "./GeomapBackendRegionsRequestFormula";
import { GeomapBackendRegionsRequestLogQuery } from "./GeomapBackendRegionsRequestLogQuery";
import { GeomapBackendRegionsRequestNetworkQuery } from "./GeomapBackendRegionsRequestNetworkQuery";
import { GeomapBackendRegionsRequestProfileMetricsQuery } from "./GeomapBackendRegionsRequestProfileMetricsQuery";
import { GeomapBackendRegionsRequestQ } from "./GeomapBackendRegionsRequestQ";
import { GeomapBackendRegionsRequestRumQuery } from "./GeomapBackendRegionsRequestRumQuery";
import { GeomapBackendRegionsRequestSecurityQuery } from "./GeomapBackendRegionsRequestSecurityQuery";
import { GeomapPointsProjection } from "./GeomapPointsProjection";
import { GeomapPointsProjectionDimensionsItem } from "./GeomapPointsProjectionDimensionsItem";
import { GeomapRequestStyle } from "./GeomapRequestStyle";
import { GeomapStyle } from "./GeomapStyle";
import { GeomapViewCustomExtent } from "./GeomapViewCustomExtent";
import { GeomapViewFocus } from "./GeomapViewFocus";
import { GeomapWidgetDefinition } from "./GeomapWidgetDefinition";
import { GeomapWidgetDefinitionStyle } from "../../datadog-api-client-v1/models/GeomapWidgetDefinitionStyle";
import { GeomapWidgetDefinitionView } from "../../datadog-api-client-v1/models/GeomapWidgetDefinitionView";
import { GeomapWidgetRequest } from "../../datadog-api-client-v1/models/GeomapWidgetRequest";
import { GeomapWidgetRequestStyle } from "../../datadog-api-client-v1/models/GeomapWidgetRequestStyle";
import { GraphQuerySearch } from "./GraphQuerySearch";
import { GraphQuerySearchFilter } from "./GraphQuerySearchFilter";
import { GraphQuerySearchFilters } from "./GraphQuerySearchFilters";
import { GraphQuerySearchJoinKeys } from "./GraphQuerySearchJoinKeys";
import { GraphTargetNode } from "./GraphTargetNode";
import { GraphTargetPath } from "./GraphTargetPath";
import { GroupBySort } from "./GroupBySort";
import { GroupWidgetDefinition } from "./GroupWidgetDefinition";
import { HeatMapWidgetDefinition } from "./HeatMapWidgetDefinition";
import { HeatMapWidgetDefinitionYaxis } from "./HeatMapWidgetDefinitionYaxis";
import { HeatMapWidgetRequest } from "../../datadog-api-client-v1/models/HeatMapWidgetRequest";
import { HeatMapWidgetXAxis } from "../../datadog-api-client-v1/models/HeatMapWidgetXAxis";
import { HeatgridBin } from "./HeatgridBin";
import { HeatgridColorBin } from "../../datadog-api-client-v1/models/HeatgridColorBin";
import { HeatgridColorStop } from "../../datadog-api-client-v1/models/HeatgridColorStop";
import { HeatgridDiscreteConfigDiscrete } from "./HeatgridDiscreteConfigDiscrete";
import { HeatgridDiscreteConfigDiscrete2 } from "./HeatgridDiscreteConfigDiscrete2";
import { HeatgridDiscreteCustomColor } from "../../datadog-api-client-v1/models/HeatgridDiscreteCustomColor";
import { HeatgridDiscretePresetColor } from "../../datadog-api-client-v1/models/HeatgridDiscretePresetColor";
import { HeatgridGradientConfigGradient } from "./HeatgridGradientConfigGradient";
import { HeatgridGradientConfigGradient2 } from "./HeatgridGradientConfigGradient2";
import { HeatgridGradientCustomColor } from "../../datadog-api-client-v1/models/HeatgridGradientCustomColor";
import { HeatgridGradientPresetColor } from "../../datadog-api-client-v1/models/HeatgridGradientPresetColor";
import { HeatgridLabelColumn } from "../../datadog-api-client-v1/models/HeatgridLabelColumn";
import { HeatgridLabelColumnConfig } from "./HeatgridLabelColumnConfig";
import { HeatgridLegend } from "../../datadog-api-client-v1/models/HeatgridLegend";
import { HeatgridLegendConfig } from "./HeatgridLegendConfig";
import { HeatgridSort } from "../../datadog-api-client-v1/models/HeatgridSort";
import { HeatgridSortAndOrderBy } from "./HeatgridSortAndOrderBy";
import { HeatgridSortByLabel } from "../../datadog-api-client-v1/models/HeatgridSortByLabel";
import { HeatgridSortByValue } from "../../datadog-api-client-v1/models/HeatgridSortByValue";
import { HeatgridStop } from "./HeatgridStop";
import { HeatgridTextFormatMatch } from "../../datadog-api-client-v1/models/HeatgridTextFormatMatch";
import { HeatgridTextFormatReplaceAll } from "../../datadog-api-client-v1/models/HeatgridTextFormatReplaceAll";
import { HeatgridTextFormatReplaceSubstring } from "../../datadog-api-client-v1/models/HeatgridTextFormatReplaceSubstring";
import { HeatgridTextFormatRule } from "../../datadog-api-client-v1/models/HeatgridTextFormatRule";
import { HeatgridWidgetDefinition } from "./HeatgridWidgetDefinition";
import { HeatgridWidgetFormula } from "../../datadog-api-client-v1/models/HeatgridWidgetFormula";
import { HeatgridWidgetRequest } from "../../datadog-api-client-v1/models/HeatgridWidgetRequest";
import { HeatmapBackendRequestFormula } from "./HeatmapBackendRequestFormula";
import { HeatmapXAxis } from "./HeatmapXAxis";
import { HostMapRequest } from "../../datadog-api-client-v1/models/HostMapRequest";
import { HostMapWidgetDefinition } from "./HostMapWidgetDefinition";
import { HostMapWidgetDefinitionStyle } from "./HostMapWidgetDefinitionStyle";
import { HostMapWidgetFormula } from "../../datadog-api-client-v1/models/HostMapWidgetFormula";
import { HostMapWidgetGroupBy } from "../../datadog-api-client-v1/models/HostMapWidgetGroupBy";
import { HostMapWidgetInfrastructureRequest } from "../../datadog-api-client-v1/models/HostMapWidgetInfrastructureRequest";
import { HostMapWidgetInfrastructureRequestLeaf } from "../../datadog-api-client-v1/models/HostMapWidgetInfrastructureRequestLeaf";
import { HostMapWidgetInfrastructureStyle } from "../../datadog-api-client-v1/models/HostMapWidgetInfrastructureStyle";
import { HostMapWidgetProjection } from "../../datadog-api-client-v1/models/HostMapWidgetProjection";
import { HostMapWidgetProjectionDimensionMapping } from "../../datadog-api-client-v1/models/HostMapWidgetProjectionDimensionMapping";
import { HostMapWidgetScalarRequest } from "../../datadog-api-client-v1/models/HostMapWidgetScalarRequest";
import { HostmapDataProjectionRequest } from "./HostmapDataProjectionRequest";
import { HostmapFormula } from "./HostmapFormula";
import { HostmapGroupBy } from "./HostmapGroupBy";
import { HostmapInfrastructureRequest } from "./HostmapInfrastructureRequest";
import { HostmapProjection } from "./HostmapProjection";
import { HostmapProjectionDimensionsItem } from "./HostmapProjectionDimensionsItem";
import { HostmapScalarFormulaRequest } from "./HostmapScalarFormulaRequest";
import { HostmapStyle } from "./HostmapStyle";
import { HostmapTileDefFillRequest } from "./HostmapTileDefFillRequest";
import { IFrameWidgetDefinition } from "./IFrameWidgetDefinition";
import { ImageWidgetDefinition } from "./ImageWidgetDefinition";
import { IndexedListStreamQuery } from "./IndexedListStreamQuery";
import { InfrastructureListQuery } from "./InfrastructureListQuery";
import { InfrastructureListRequest } from "./InfrastructureListRequest";
import { IssueStreamColumn } from "./IssueStreamColumn";
import { IssueStreamQuery } from "./IssueStreamQuery";
import { IssueStreamRequest } from "./IssueStreamRequest";
import { IssueStreamSort } from "./IssueStreamSort";
import { JSONAPIErrorItem } from "../../datadog-api-client-v1/models/JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "../../datadog-api-client-v1/models/JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "../../datadog-api-client-v1/models/JSONAPIErrorResponse";
import { JourneyMapExpandedPrefix } from "../../datadog-api-client-v1/models/JourneyMapExpandedPrefix";
import { JourneyMapGroupBy } from "./JourneyMapGroupBy";
import { JourneyMapQuery } from "../../datadog-api-client-v1/models/JourneyMapQuery";
import { JourneyMapTarget } from "../../datadog-api-client-v1/models/JourneyMapTarget";
import { JourneyMapVizRequest } from "./JourneyMapVizRequest";
import { JourneyMapWidgetDefinition } from "./JourneyMapWidgetDefinition";
import { JourneyMapWidgetRequest } from "../../datadog-api-client-v1/models/JourneyMapWidgetRequest";
import { LegacyEventOverlayQuery } from "./LegacyEventOverlayQuery";
import { LegacyFunnelRequest } from "./LegacyFunnelRequest";
import { LegacyProductAnalyticsFunnelQuery } from "./LegacyProductAnalyticsFunnelQuery";
import { LegacyRumFunnelQuery } from "./LegacyRumFunnelQuery";
import { ListAugmentedQuery } from "./ListAugmentedQuery";
import { ListColumn } from "./ListColumn";
import { ListFilteredQuery } from "./ListFilteredQuery";
import { ListSegmentQuery } from "./ListSegmentQuery";
import { ListStreamColumn } from "./ListStreamColumn";
import { ListStreamComputeItems } from "../../datadog-api-client-v1/models/ListStreamComputeItems";
import { ListStreamGroupByItems } from "../../datadog-api-client-v1/models/ListStreamGroupByItems";
import { ListStreamSort } from "./ListStreamSort";
import { ListStreamWidgetDefinition } from "./ListStreamWidgetDefinition";
import { ListStreamWidgetRequest } from "./ListStreamWidgetRequest";
import { LogQueryDefinition } from "./LogQueryDefinition";
import { LogQueryDefinitionGroupBy } from "./LogQueryDefinitionGroupBy";
import { LogQueryDefinitionGroupBySort } from "./LogQueryDefinitionGroupBySort";
import { LogQueryDefinitionSearch } from "../../datadog-api-client-v1/models/LogQueryDefinitionSearch";
import { LogStreamWidgetDefinition } from "./LogStreamWidgetDefinition";
import { LogsPatternStreamQuery } from "./LogsPatternStreamQuery";
import { LogsQueryCompute } from "./LogsQueryCompute";
import { LogsStreamQuery } from "./LogsStreamQuery";
import { LogsTransactionCompute } from "./LogsTransactionCompute";
import { LogsTransactionGroupBy } from "./LogsTransactionGroupBy";
import { LogsTransactionStreamQuery } from "./LogsTransactionStreamQuery";
import { Marker } from "./Marker";
import { MetricHostmapRequests } from "./MetricHostmapRequests";
import { MetricRequest } from "./MetricRequest";
import { MetricsHistogramQuery } from "./MetricsHistogramQuery";
import { MetricsHistogramRequest } from "./MetricsHistogramRequest";
import { MonitorSummaryWidgetDefinition } from "./MonitorSummaryWidgetDefinition";
import { NetworkPathTopologyRequest } from "./NetworkPathTopologyRequest";
import { NetworkSankeyQuery } from "./NetworkSankeyQuery";
import { NetworkSankeyQueryCompute } from "./NetworkSankeyQueryCompute";
import { NetworkSankeyQuerySort } from "./NetworkSankeyQuerySort";
import { NetworkSankeyRequest } from "./NetworkSankeyRequest";
import { NoteWidgetDefinition } from "./NoteWidgetDefinition";
import { NumberFormatUnitCanonical } from "./NumberFormatUnitCanonical";
import { NumberFormatUnitCustom } from "./NumberFormatUnitCustom";
import { NumberFormatUnitScale } from "./NumberFormatUnitScale";
import { OccurrenceFilter } from "./OccurrenceFilter";
import { PatternListStreamQuery } from "./PatternListStreamQuery";
import { PointPlotDataProjectionRequest } from "./PointPlotDataProjectionRequest";
import { PointPlotProjection } from "./PointPlotProjection";
import { PointPlotProjectionDimension } from "../../datadog-api-client-v1/models/PointPlotProjectionDimension";
import { PointPlotProjectionDimensionsItem } from "./PointPlotProjectionDimensionsItem";
import { PointPlotWidgetDefinition } from "./PointPlotWidgetDefinition";
import { PointPlotWidgetLegend } from "../../datadog-api-client-v1/models/PointPlotWidgetLegend";
import { PointPlotWidgetRequest } from "../../datadog-api-client-v1/models/PointPlotWidgetRequest";
import { PowerpackBackendTemplateVariable } from "./PowerpackBackendTemplateVariable";
import { PowerpackBackendTemplateVariables } from "./PowerpackBackendTemplateVariables";
import { PowerpackTemplateVariableContents } from "../../datadog-api-client-v1/models/PowerpackTemplateVariableContents";
import { PowerpackTemplateVariables } from "../../datadog-api-client-v1/models/PowerpackTemplateVariables";
import { PowerpackWidgetDefinition } from "./PowerpackWidgetDefinition";
import { ProcessQueryDefinition } from "./ProcessQueryDefinition";
import { ProductAnalyticsAudienceAccountSubquery } from "../../datadog-api-client-v1/models/ProductAnalyticsAudienceAccountSubquery";
import { ProductAnalyticsAudienceFilters } from "../../datadog-api-client-v1/models/ProductAnalyticsAudienceFilters";
import { ProductAnalyticsAudienceOccurrenceFilter } from "../../datadog-api-client-v1/models/ProductAnalyticsAudienceOccurrenceFilter";
import { ProductAnalyticsAudienceSegmentSubquery } from "../../datadog-api-client-v1/models/ProductAnalyticsAudienceSegmentSubquery";
import { ProductAnalyticsAudienceUserSubquery } from "../../datadog-api-client-v1/models/ProductAnalyticsAudienceUserSubquery";
import { ProductAnalyticsCohortQuery } from "./ProductAnalyticsCohortQuery";
import { ProductAnalyticsCompute } from "./ProductAnalyticsCompute";
import { ProductAnalyticsEventOccurrenceQuery } from "./ProductAnalyticsEventOccurrenceQuery";
import { ProductAnalyticsEventOccurrenceQuerySearch } from "./ProductAnalyticsEventOccurrenceQuerySearch";
import { ProductAnalyticsExtendedCompute } from "../../datadog-api-client-v1/models/ProductAnalyticsExtendedCompute";
import { ProductAnalyticsExtendedGroupBy } from "../../datadog-api-client-v1/models/ProductAnalyticsExtendedGroupBy";
import { ProductAnalyticsFunnelCompute } from "../../datadog-api-client-v1/models/ProductAnalyticsFunnelCompute";
import { ProductAnalyticsFunnelGroupBy } from "../../datadog-api-client-v1/models/ProductAnalyticsFunnelGroupBy";
import { ProductAnalyticsFunnelGroupBySort } from "../../datadog-api-client-v1/models/ProductAnalyticsFunnelGroupBySort";
import { ProductAnalyticsFunnelQuery } from "../../datadog-api-client-v1/models/ProductAnalyticsFunnelQuery";
import { ProductAnalyticsFunnelRequest } from "../../datadog-api-client-v1/models/ProductAnalyticsFunnelRequest";
import { ProductAnalyticsFunnelWidgetDefinition } from "../../datadog-api-client-v1/models/ProductAnalyticsFunnelWidgetDefinition";
import { ProductAnalyticsGroupBy } from "./ProductAnalyticsGroupBy";
import { ProductAnalyticsStreamQuery } from "./ProductAnalyticsStreamQuery";
import { QueryTableBackendRequestApmQuery } from "./QueryTableBackendRequestApmQuery";
import { QueryTableBackendRequestApmStatsQuery } from "./QueryTableBackendRequestApmStatsQuery";
import { QueryTableBackendRequestAuditQuery } from "./QueryTableBackendRequestAuditQuery";
import { QueryTableBackendRequestEventQuery } from "./QueryTableBackendRequestEventQuery";
import { QueryTableBackendRequestLogQuery } from "./QueryTableBackendRequestLogQuery";
import { QueryTableBackendRequestNetworkQuery } from "./QueryTableBackendRequestNetworkQuery";
import { QueryTableBackendRequestProfileMetricsQuery } from "./QueryTableBackendRequestProfileMetricsQuery";
import { QueryTableBackendRequestQ } from "./QueryTableBackendRequestQ";
import { QueryTableBackendRequestRumQuery } from "./QueryTableBackendRequestRumQuery";
import { QueryTableBackendRequestSecurityQuery } from "./QueryTableBackendRequestSecurityQuery";
import { QueryTableBackendRequestTableFormula } from "./QueryTableBackendRequestTableFormula";
import { QueryTableColumnRequest } from "./QueryTableColumnRequest";
import { QueryValueBackendRequestApmQuery } from "./QueryValueBackendRequestApmQuery";
import { QueryValueBackendRequestAuditQuery } from "./QueryValueBackendRequestAuditQuery";
import { QueryValueBackendRequestEventQuery } from "./QueryValueBackendRequestEventQuery";
import { QueryValueBackendRequestFormula } from "./QueryValueBackendRequestFormula";
import { QueryValueBackendRequestLogQuery } from "./QueryValueBackendRequestLogQuery";
import { QueryValueBackendRequestNetworkQuery } from "./QueryValueBackendRequestNetworkQuery";
import { QueryValueBackendRequestProfileMetricsQuery } from "./QueryValueBackendRequestProfileMetricsQuery";
import { QueryValueBackendRequestQ } from "./QueryValueBackendRequestQ";
import { QueryValueBackendRequestRumQuery } from "./QueryValueBackendRequestRumQuery";
import { QueryValueBackendRequestSecurityQuery } from "./QueryValueBackendRequestSecurityQuery";
import { QueryValueWidgetComparison } from "../../datadog-api-client-v1/models/QueryValueWidgetComparison";
import { QueryValueWidgetDefinition } from "./QueryValueWidgetDefinition";
import { QueryValueWidgetRequest } from "../../datadog-api-client-v1/models/QueryValueWidgetRequest";
import { RangeFormattingRule } from "./RangeFormattingRule";
import { RelationalDataQuery } from "./RelationalDataQuery";
import { RequestStyle } from "./RequestStyle";
import { RetentionCohortCriteria } from "../../datadog-api-client-v1/models/RetentionCohortCriteria";
import { RetentionCohortCriteriaTimeInterval } from "../../datadog-api-client-v1/models/RetentionCohortCriteriaTimeInterval";
import { RetentionCompute } from "./RetentionCompute";
import { RetentionCurveRequest } from "./RetentionCurveRequest";
import { RetentionCurveStyle } from "../../datadog-api-client-v1/models/RetentionCurveStyle";
import { RetentionCurveWidgetDefinition } from "./RetentionCurveWidgetDefinition";
import { RetentionCurveWidgetRequest } from "../../datadog-api-client-v1/models/RetentionCurveWidgetRequest";
import { RetentionFilters } from "../../datadog-api-client-v1/models/RetentionFilters";
import { RetentionGridRequest } from "../../datadog-api-client-v1/models/RetentionGridRequest";
import { RetentionGroupBy } from "../../datadog-api-client-v1/models/RetentionGroupBy";
import { RetentionGroupByItem } from "./RetentionGroupByItem";
import { RetentionGroupByItemSort } from "./RetentionGroupByItemSort";
import { RetentionGroupBySort } from "../../datadog-api-client-v1/models/RetentionGroupBySort";
import { RetentionQuery } from "./RetentionQuery";
import { RetentionQuerySampling } from "./RetentionQuerySampling";
import { RetentionReturnCriteria } from "../../datadog-api-client-v1/models/RetentionReturnCriteria";
import { RetentionReturnCriteriaTimeInterval } from "../../datadog-api-client-v1/models/RetentionReturnCriteriaTimeInterval";
import { RetentionSearch } from "./RetentionSearch";
import { RetentionSearchCohortCriteria } from "./RetentionSearchCohortCriteria";
import { RetentionSearchCohortCriteriaTimeInterval } from "./RetentionSearchCohortCriteriaTimeInterval";
import { RetentionSearchFilters } from "./RetentionSearchFilters";
import { RetentionSearchReturnCriteria } from "./RetentionSearchReturnCriteria";
import { RetentionSearchReturnCriteriaTimeInterval } from "./RetentionSearchReturnCriteriaTimeInterval";
import { ReturnPeriodScope } from "./ReturnPeriodScope";
import { ReturnPeriodScopeTarget } from "./ReturnPeriodScopeTarget";
import { RumCohortQuery } from "./RumCohortQuery";
import { RumFunnelStep } from "./RumFunnelStep";
import { RumSankeyRequest } from "./RumSankeyRequest";
import { RumSourceSankeyQuery } from "./RumSourceSankeyQuery";
import { RumSourceSankeyQueryJoinKeys } from "./RumSourceSankeyQueryJoinKeys";
import { RumSourceSankeyQuerySampling } from "./RumSourceSankeyQuerySampling";
import { RumStreamQuery } from "./RumStreamQuery";
import { RumTargetSankeyQuery } from "./RumTargetSankeyQuery";
import { RumTargetSankeyQueryJoinKeys } from "./RumTargetSankeyQueryJoinKeys";
import { RumTargetSankeyQuerySampling } from "./RumTargetSankeyQuerySampling";
import { RunWorkflowExecutionInput } from "./RunWorkflowExecutionInput";
import { RunWorkflowWidgetDefinition } from "./RunWorkflowWidgetDefinition";
import { RunWorkflowWidgetInput } from "../../datadog-api-client-v1/models/RunWorkflowWidgetInput";
import { SLOListWidgetDefinition } from "./SLOListWidgetDefinition";
import { SLOListWidgetQuery } from "../../datadog-api-client-v1/models/SLOListWidgetQuery";
import { SLOListWidgetRequest } from "../../datadog-api-client-v1/models/SLOListWidgetRequest";
import { SLOWidgetDefinition } from "./SLOWidgetDefinition";
import { SankeyJoinKeys } from "../../datadog-api-client-v1/models/SankeyJoinKeys";
import { SankeyNetworkQuery } from "../../datadog-api-client-v1/models/SankeyNetworkQuery";
import { SankeyNetworkQueryCompute } from "../../datadog-api-client-v1/models/SankeyNetworkQueryCompute";
import { SankeyNetworkQuerySort } from "../../datadog-api-client-v1/models/SankeyNetworkQuerySort";
import { SankeyNetworkRequest } from "../../datadog-api-client-v1/models/SankeyNetworkRequest";
import { SankeyRumQuery } from "../../datadog-api-client-v1/models/SankeyRumQuery";
import { SankeyRumRequest } from "../../datadog-api-client-v1/models/SankeyRumRequest";
import { SankeyWidgetDefinition } from "./SankeyWidgetDefinition";
import { ScalarFormulaRequest } from "./ScalarFormulaRequest";
import { ScalarFormulaSort } from "./ScalarFormulaSort";
import { ScatterPlotLegendTypeAutomatic } from "./ScatterPlotLegendTypeAutomatic";
import { ScatterPlotRequest } from "../../datadog-api-client-v1/models/ScatterPlotRequest";
import { ScatterPlotWidgetDefinition } from "./ScatterPlotWidgetDefinition";
import { ScatterPlotWidgetDefinitionRequests } from "../../datadog-api-client-v1/models/ScatterPlotWidgetDefinitionRequests";
import { ScatterplotBackendAxisRequest } from "./ScatterplotBackendAxisRequest";
import { ScatterplotBackendTableRequestDataProjection } from "./ScatterplotBackendTableRequestDataProjection";
import { ScatterplotBackendTableRequestFormula } from "./ScatterplotBackendTableRequestFormula";
import { ScatterplotFormula } from "./ScatterplotFormula";
import { ScatterplotProjection } from "./ScatterplotProjection";
import { ScatterplotProjectionDimensionsItem } from "./ScatterplotProjectionDimensionsItem";
import { ScatterplotRequestsTable } from "./ScatterplotRequestsTable";
import { ScatterplotRequestsVariant1 } from "./ScatterplotRequestsVariant1";
import { ScatterplotTableRequest } from "../../datadog-api-client-v1/models/ScatterplotTableRequest";
import { ScatterplotWidgetFormula } from "../../datadog-api-client-v1/models/ScatterplotWidgetFormula";
import { SegmentQueryRef } from "./SegmentQueryRef";
import { ServiceMapQuery } from "./ServiceMapQuery";
import { ServiceMapTopologyRequest } from "./ServiceMapTopologyRequest";
import { ServiceMapWidgetDefinition } from "./ServiceMapWidgetDefinition";
import { ServiceSummaryWidgetDefinition } from "./ServiceSummaryWidgetDefinition";
import { SloListQuery } from "./SloListQuery";
import { SloListQueryRollup } from "./SloListQueryRollup";
import { SloListRequest } from "./SloListRequest";
import { SortPair } from "./SortPair";
import { SplitConfig } from "./SplitConfig";
import { SplitConfigSort } from "./SplitConfigSort";
import { SplitConfigSortCompute } from "../../datadog-api-client-v1/models/SplitConfigSortCompute";
import { SplitDimension } from "./SplitDimension";
import { SplitGraphWidgetDefinition } from "./SplitGraphWidgetDefinition";
import { SplitSort } from "../../datadog-api-client-v1/models/SplitSort";
import { SplitSortCompute } from "./SplitSortCompute";
import { SplitVectorEntryItem } from "../../datadog-api-client-v1/models/SplitVectorEntryItem";
import { SplitVectorTagFilter } from "./SplitVectorTagFilter";
import { StandardDashboardBackendWidget } from "./StandardDashboardBackendWidget";
import { StyledMetricRequest } from "./StyledMetricRequest";
import { StyledMetricsHistogramRequest } from "./StyledMetricsHistogramRequest";
import { StyledProcessRequest } from "./StyledProcessRequest";
import { SunburstKnownLegendInline } from "./SunburstKnownLegendInline";
import { SunburstKnownLegendNone } from "./SunburstKnownLegendNone";
import { SunburstKnownLegendTable } from "./SunburstKnownLegendTable";
import { SunburstLegendAutomatic } from "./SunburstLegendAutomatic";
import { SunburstWidgetDefinition } from "./SunburstWidgetDefinition";
import { SunburstWidgetLegendInlineAutomatic } from "../../datadog-api-client-v1/models/SunburstWidgetLegendInlineAutomatic";
import { SunburstWidgetLegendTable } from "../../datadog-api-client-v1/models/SunburstWidgetLegendTable";
import { SunburstWidgetRequest } from "../../datadog-api-client-v1/models/SunburstWidgetRequest";
import { TableFormulaFormula } from "./TableFormulaFormula";
import { TableFormulaVariant2 } from "./TableFormulaVariant2";
import { TableTrendCellDisplayModeOptions } from "./TableTrendCellDisplayModeOptions";
import { TableWidgetDefinition } from "./TableWidgetDefinition";
import { TableWidgetRequest } from "../../datadog-api-client-v1/models/TableWidgetRequest";
import { TableWidgetTextFormatMatch } from "../../datadog-api-client-v1/models/TableWidgetTextFormatMatch";
import { TableWidgetTextFormatReplaceAll } from "../../datadog-api-client-v1/models/TableWidgetTextFormatReplaceAll";
import { TableWidgetTextFormatReplaceSubstring } from "../../datadog-api-client-v1/models/TableWidgetTextFormatReplaceSubstring";
import { TableWidgetTextFormatRule } from "../../datadog-api-client-v1/models/TableWidgetTextFormatRule";
import { TextFormatReplaceAll } from "./TextFormatReplaceAll";
import { TextFormatReplaceSubstring } from "./TextFormatReplaceSubstring";
import { TextFormattingRule } from "./TextFormattingRule";
import { TextMatchContains } from "./TextMatchContains";
import { TextMatchDoesNotContain } from "./TextMatchDoesNotContain";
import { TextMatchEndsWith } from "./TextMatchEndsWith";
import { TextMatchIs } from "./TextMatchIs";
import { TextMatchIsNot } from "./TextMatchIsNot";
import { TextMatchStartsWith } from "./TextMatchStartsWith";
import { TextReplacementRule } from "./TextReplacementRule";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";
import { TimeseriesBackground } from "./TimeseriesBackground";
import { TimeseriesFormulaRequest } from "./TimeseriesFormulaRequest";
import { TimeseriesRequestStyle } from "./TimeseriesRequestStyle";
import { TimeseriesWidgetApmRequest } from "./TimeseriesWidgetApmRequest";
import { TimeseriesWidgetAuditRequest } from "./TimeseriesWidgetAuditRequest";
import { TimeseriesWidgetDefinition } from "./TimeseriesWidgetDefinition";
import { TimeseriesWidgetEventRequest } from "./TimeseriesWidgetEventRequest";
import { TimeseriesWidgetExpressionAlias } from "./TimeseriesWidgetExpressionAlias";
import { TimeseriesWidgetFormulaRequest } from "./TimeseriesWidgetFormulaRequest";
import { TimeseriesWidgetLogRequest } from "./TimeseriesWidgetLogRequest";
import { TimeseriesWidgetMetricRequest } from "./TimeseriesWidgetMetricRequest";
import { TimeseriesWidgetNetworkRequest } from "./TimeseriesWidgetNetworkRequest";
import { TimeseriesWidgetProcessRequest } from "./TimeseriesWidgetProcessRequest";
import { TimeseriesWidgetProfilingMetricsRequest } from "./TimeseriesWidgetProfilingMetricsRequest";
import { TimeseriesWidgetRumRequest } from "./TimeseriesWidgetRumRequest";
import { TimeseriesWidgetSecurityRequest } from "./TimeseriesWidgetSecurityRequest";
import { TimeseriesXAxis } from "./TimeseriesXAxis";
import { TimeseriesXAxisDateFormat } from "./TimeseriesXAxisDateFormat";
import { ToplistBackendRequestApmQuery } from "./ToplistBackendRequestApmQuery";
import { ToplistBackendRequestAuditQuery } from "./ToplistBackendRequestAuditQuery";
import { ToplistBackendRequestEventQuery } from "./ToplistBackendRequestEventQuery";
import { ToplistBackendRequestLogQuery } from "./ToplistBackendRequestLogQuery";
import { ToplistBackendRequestNetworkQuery } from "./ToplistBackendRequestNetworkQuery";
import { ToplistBackendRequestProcessQuery } from "./ToplistBackendRequestProcessQuery";
import { ToplistBackendRequestProfileMetricsQuery } from "./ToplistBackendRequestProfileMetricsQuery";
import { ToplistBackendRequestQ } from "./ToplistBackendRequestQ";
import { ToplistBackendRequestRumQuery } from "./ToplistBackendRequestRumQuery";
import { ToplistBackendRequestSecurityQuery } from "./ToplistBackendRequestSecurityQuery";
import { ToplistWidgetDefinition } from "./ToplistWidgetDefinition";
import { ToplistWidgetFlat } from "../../datadog-api-client-v1/models/ToplistWidgetFlat";
import { ToplistWidgetRequest } from "../../datadog-api-client-v1/models/ToplistWidgetRequest";
import { ToplistWidgetStacked } from "../../datadog-api-client-v1/models/ToplistWidgetStacked";
import { ToplistWidgetStyle } from "../../datadog-api-client-v1/models/ToplistWidgetStyle";
import { TopologyMapDataObservabilityLineageQuery } from "./TopologyMapDataObservabilityLineageQuery";
import { TopologyMapInlineData } from "../../datadog-api-client-v1/models/TopologyMapInlineData";
import { TopologyMapInlineEdgeColumn } from "../../datadog-api-client-v1/models/TopologyMapInlineEdgeColumn";
import { TopologyMapInlineEdgesData } from "../../datadog-api-client-v1/models/TopologyMapInlineEdgesData";
import { TopologyMapInlineNodeIdColumn } from "../../datadog-api-client-v1/models/TopologyMapInlineNodeIdColumn";
import { TopologyMapInlineNodeStringColumn } from "../../datadog-api-client-v1/models/TopologyMapInlineNodeStringColumn";
import { TopologyMapInlineNodeValueColumn } from "../../datadog-api-client-v1/models/TopologyMapInlineNodeValueColumn";
import { TopologyMapInlineNodeValueColumnMeta } from "../../datadog-api-client-v1/models/TopologyMapInlineNodeValueColumnMeta";
import { TopologyMapInlineNodesData } from "../../datadog-api-client-v1/models/TopologyMapInlineNodesData";
import { TopologyMapLayout } from "../../datadog-api-client-v1/models/TopologyMapLayout";
import { TopologyMapNetworkPathQuery } from "./TopologyMapNetworkPathQuery";
import { TopologyMapNetworkPathQueryTestIdsItem } from "./TopologyMapNetworkPathQueryTestIdsItem";
import { TopologyMapWidgetDefinition } from "./TopologyMapWidgetDefinition";
import { TopologyMapWidgetDefinitionCustom } from "../../datadog-api-client-v1/models/TopologyMapWidgetDefinitionCustom";
import { TopologyMapWidgetDefinitionDataStreams } from "../../datadog-api-client-v1/models/TopologyMapWidgetDefinitionDataStreams";
import { TopologyMapWidgetDefinitionServiceMap } from "../../datadog-api-client-v1/models/TopologyMapWidgetDefinitionServiceMap";
import { TopologyQueryDataStreams } from "../../datadog-api-client-v1/models/TopologyQueryDataStreams";
import { TopologyQueryServiceMap } from "../../datadog-api-client-v1/models/TopologyQueryServiceMap";
import { TopologyRequestCustom } from "../../datadog-api-client-v1/models/TopologyRequestCustom";
import { TopologyRequestCustomProjection } from "../../datadog-api-client-v1/models/TopologyRequestCustomProjection";
import { TopologyRequestCustomProjectionDimension } from "../../datadog-api-client-v1/models/TopologyRequestCustomProjectionDimension";
import { TopologyRequestDataStreams } from "../../datadog-api-client-v1/models/TopologyRequestDataStreams";
import { TopologyRequestServiceMap } from "../../datadog-api-client-v1/models/TopologyRequestServiceMap";
import { TraceStreamQuery } from "./TraceStreamQuery";
import { TreeMapWidgetDefinition } from "./TreeMapWidgetDefinition";
import { TreeMapWidgetRequest } from "../../datadog-api-client-v1/models/TreeMapWidgetRequest";
import { TreemapBackendRequestFormula } from "./TreemapBackendRequestFormula";
import { TreemapBackendRequestQ } from "./TreemapBackendRequestQ";
import { TreemapRequestStyle } from "./TreemapRequestStyle";
import { UserDefinedLink } from "./UserDefinedLink";
import { UserJourneyFormulaCompute } from "../../datadog-api-client-v1/models/UserJourneyFormulaCompute";
import { UserJourneyFormulaGroupBy } from "../../datadog-api-client-v1/models/UserJourneyFormulaGroupBy";
import { UserJourneyFunnelQuery } from "./UserJourneyFunnelQuery";
import { UserJourneyFunnelQueryCompute } from "./UserJourneyFunnelQueryCompute";
import { UserJourneyFunnelQuerySampling } from "./UserJourneyFunnelQuerySampling";
import { UserJourneyFunnelRequest } from "./UserJourneyFunnelRequest";
import { UserJourneyGroupBy } from "./UserJourneyGroupBy";
import { UserJourneyJoinKeys } from "../../datadog-api-client-v1/models/UserJourneyJoinKeys";
import { UserJourneySearch } from "./UserJourneySearch";
import { UserJourneySearchFilters } from "../../datadog-api-client-v1/models/UserJourneySearchFilters";
import { UserJourneySearchGraphFilter } from "../../datadog-api-client-v1/models/UserJourneySearchGraphFilter";
import { UserJourneySearchTarget } from "../../datadog-api-client-v1/models/UserJourneySearchTarget";
import { Widget } from "../../datadog-api-client-v1/models/Widget";
import { WidgetAxis } from "./WidgetAxis";
import { WidgetConditionalFormat } from "../../datadog-api-client-v1/models/WidgetConditionalFormat";
import { WidgetDisplayStyle } from "./WidgetDisplayStyle";
import { WidgetDisplayStyleDisplayFlat } from "./WidgetDisplayStyleDisplayFlat";
import { WidgetDisplayStyleDisplayStacked } from "./WidgetDisplayStyleDisplayStacked";
import { WidgetEvent } from "../../datadog-api-client-v1/models/WidgetEvent";
import { WidgetFieldSort } from "../../datadog-api-client-v1/models/WidgetFieldSort";
import { WidgetFormula } from "./WidgetFormula";
import { WidgetFormulaCellDisplayModeOptions } from "../../datadog-api-client-v1/models/WidgetFormulaCellDisplayModeOptions";
import { WidgetFormulaLimit } from "./WidgetFormulaLimit";
import { WidgetFormulaSort } from "../../datadog-api-client-v1/models/WidgetFormulaSort";
import { WidgetFormulaStyle } from "./WidgetFormulaStyle";
import { WidgetGroupSort } from "../../datadog-api-client-v1/models/WidgetGroupSort";
import { WidgetLayout } from "./WidgetLayout";
import { WidgetLegacyLiveSpan } from "../../datadog-api-client-v1/models/WidgetLegacyLiveSpan";
import { WidgetMarker } from "./WidgetMarker";
import { WidgetNewFixedSpan } from "../../datadog-api-client-v1/models/WidgetNewFixedSpan";
import { WidgetNewLiveSpan } from "../../datadog-api-client-v1/models/WidgetNewLiveSpan";
import { WidgetNumberFormat } from "./WidgetNumberFormat";
import { WidgetRequestStyle } from "../../datadog-api-client-v1/models/WidgetRequestStyle";
import { WidgetSortBy } from "../../datadog-api-client-v1/models/WidgetSortBy";
import { WidgetStyle } from "../../datadog-api-client-v1/models/WidgetStyle";
import { WidgetTimeFixed } from "./WidgetTimeFixed";
import { WidgetTimeLive } from "./WidgetTimeLive";
import { WidgetTimeLiveSpan } from "./WidgetTimeLiveSpan";
import { WidgetTimeVariant3 } from "./WidgetTimeVariant3";
import { WidgetTimeVariant5 } from "./WidgetTimeVariant5";
import { WildcardBackendWidget } from "./WildcardBackendWidget";
import { WildcardWidgetDefinition } from "./WildcardWidgetDefinition";
import { WildcardWidgetDefinitionSpecification } from "./WildcardWidgetDefinitionSpecification";
import { WildcardWidgetSpecification } from "../../datadog-api-client-v1/models/WildcardWidgetSpecification";
import {
  dateFromRFC3339String,
  dateToRFC3339String,
  UnparsedObject,
} from "../../datadog-api-client-common/util";
import { logger } from "../../../logger";
import type * as LosslessJson from "lossless-json";

let losslessJson: typeof LosslessJson | undefined;

// Loaded only when preserveLargeIntegers is enabled: lossless-json needs Node.js 14 or later.
function loadLosslessJson(): typeof LosslessJson {
  if (losslessJson === undefined) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      losslessJson = require("lossless-json") as typeof LosslessJson;
    } catch (error) {
      throw new Error(
        `preserveLargeIntegers requires Node.js 14 or later: ${error}`
      );
    }
  }
  return losslessJson;
}

const primitives = [
  "string",
  "boolean",
  "double",
  "integer",
  "long",
  "float",
  "number",
];

const ARRAY_PREFIX = "Array<";
const MAP_PREFIX = "{ [key: string]: ";
const TUPLE_PREFIX = "[";

const supportedMediaTypes: { [mediaType: string]: number } = {
  "application/json": Infinity,
  "text/json": 100,
  "application/octet-stream": 0,
};

const enumsMap: { [key: string]: any[] } = {
  AggregateAugmentedQueryDataSource: ["aggregate_augmented_query"],
  AggregateFilteredQueryDataSource: ["aggregate_filtered_query"],
  AggregateSegmentQueryDataSource: ["aggregate_segment_query"],
  AlertGraphVizType: ["timeseries", "toplist"],
  AlertGraphWidgetDefinitionType: ["alert_graph"],
  AlertValueWidgetDefinitionType: ["alert_value"],
  AnomalyDetectionConfigDetectionSensitivity: ["never_detect"],
  ApmDependencyStat: [
    "avg_duration",
    "avg_root_duration",
    "avg_spans_per_trace",
    "error_rate",
    "pct_exec_time",
    "pct_of_traces",
    "total_traces_count",
  ],
  ApmMetricStat: [
    "hits",
    "errors",
    "apdex",
    "error_rate",
    "latency_avg",
    "latency_max",
    "latency_p50",
    "latency_p75",
    "latency_p90",
    "latency_p95",
    "latency_p99",
    "latency_distribution",
    "total_time",
    "errors_per_second",
    "latency_p999",
    "hits_per_second",
  ],
  ApmRecommendationsStreamGroupByType: ["custom_service_tag"],
  ApmRecommendationsStreamQueryDataSource: ["apm_recommendations_stream"],
  ApmResourceStat: [
    "hits",
    "errors",
    "error_rate",
    "latency_avg",
    "latency_max",
    "latency_p50",
    "latency_p75",
    "latency_p90",
    "latency_p95",
    "latency_p99",
    "latency_distribution",
    "total_time",
  ],
  ApmStatsQueryRowType: ["service", "span", "resource"],
  AuditStreamQueryDataSource: ["audit_stream"],
  AugmentedQueryJoinConditionAugmentAttributeNormalization: ["metric_tag"],
  BackendRetentionGridQueryDataSource: ["product_analytics_retention"],
  BackendRetentionGridRequestRequestType: ["retention_grid"],
  BarChartWidgetDefinitionType: ["bar_chart"],
  BarChartWidgetFlatType: ["flat"],
  BarChartWidgetLegend: ["automatic", "inline", "none"],
  BarChartWidgetScaling: ["absolute", "relative"],
  BarChartWidgetStackedType: ["stacked"],
  BasicListStreamDataSource: [
    "case_stream",
    "watchdog_alerts",
    "incidents_stream",
    "detection_rules",
    "data_observability_assets",
  ],
  BetweenModeQueryConversionType: ["conversion", "drop-off"],
  BetweenModeQueryCountingMethod: ["uniques", "totals"],
  BetweenModeQueryDataSource: ["product_analytics_journey", "rum_journey"],
  CalendarIntervalDayType: ["day"],
  CalendarIntervalMonthType: ["month"],
  CalendarIntervalType: [
    "day",
    "week",
    "month",
    "year",
    "quarter",
    "minute",
    "hour",
  ],
  CalendarIntervalWeekType: ["week"],
  CalendarIntervalYearType: ["year"],
  CalendarShiftUnit: ["d", "w", "mo"],
  CaseMetric: ["time_to_close", "time_to_assign", "event_count"],
  CellDisplayModeOption: ["number", "bar", "trend"],
  CellScopeCohortTargetAggregationType: ["aggregation"],
  CellScopeCohortTargetIndexType: ["index"],
  CellScopeReturnPeriodTargetType: ["index"],
  CellScopeType: ["cell"],
  ChangeDirectionality: ["increase_better", "decrease_better", "neutral"],
  ChangeDurationCustomTimeframeType: ["custom_timeframe"],
  ChangeDurationTypeType: [
    "previous_timeframe",
    "previous_day",
    "previous_week",
    "previous_month",
  ],
  ChangeLayout: ["one_col", "two_col"],
  ChangeType: ["both", "relative", "absolute"],
  ChangeTypeOptions: ["relative", "absolute"],
  ChangeWidgetDefinitionType: ["change"],
  CheckStatusWidgetDefinitionGrouping: ["check", "cluster"],
  CheckStatusWidgetDefinitionType: ["check_status"],
  CohortRequestRequestType: ["cohort"],
  CohortScopeTargetAggregationType: ["aggregation"],
  CohortScopeTargetAggregationValue: ["weighted_avg"],
  CohortScopeTargetIndexType: ["index"],
  CohortScopeType: ["cohort"],
  CohortWidgetDefinitionType: ["cohort"],
  CohortWindowSize: ["day", "week", "month"],
  Comparator: [">", ">=", "<", "<=", "="],
  CompareToOptions: [
    "hour_before",
    "day_before",
    "week_before",
    "month_before",
  ],
  ComparisonDurationType: [
    "previous_timeframe",
    "custom_timeframe",
    "previous_day",
    "previous_week",
    "previous_month",
  ],
  CompositeAudienceFiltersQueryDataSource: [
    "product_analytics_audience_filters",
  ],
  CompositeReferentialDataQueryComputeItemAggregation: [
    "min",
    "avg",
    "sum",
    "max",
    "count",
  ],
  CompositeReferentialDataQueryDataSource: ["reference_table"],
  CompositeStreamRequestRequestType: ["composite_stream"],
  ContainerViewEnum: ["process", "container"],
  ContextMenuLinkLabel: [
    "events",
    "logs",
    "rum",
    "product_analytics",
    "network",
    "cloud_cost",
    "functions",
    "hosts",
    "traces",
    "profiles",
    "processes",
    "containers",
    "change_tracking",
    "audit_trail",
    "network_device_flows",
    "devices",
    "recommendations",
    "security_findings",
    "security_signals",
    "security_traces",
    "incidents",
    "cases",
    "metrics_summary",
    "pods",
    "ci_pipelines",
    "database_queries",
    "watch_sessions",
    "gpu_monitoring",
    "llm_observability",
  ],
  CustomTopologyMapInlineEdgeColumnId: ["source", "target"],
  CustomTopologyMapInlineNodeIdColumnId: ["id"],
  CustomTopologyMapInlineNodeStringColumnId: ["title", "subtitle"],
  CustomTopologyMapInlineNodeValueColumnKind: ["scalar"],
  CustomTopologyMapInlineStringColumnKind: ["string"],
  CustomTopologyMapLayoutDirection: [
    "top-to-bottom",
    "bottom-to-top",
    "left-to-right",
    "right-to-left",
  ],
  CustomTopologyMapLayoutType: ["hierarchical"],
  CustomTopologyMapNodeDimensionEnum: ["id", "title", "subtitle"],
  CustomTopologyMapProjectionType: ["custom_topology_map_node"],
  DashboardExperienceType: ["default", "product_analytics"],
  DashboardFixedTimeframeType: ["fixed"],
  DashboardLayoutType: ["ordered", "free"],
  DashboardLiveTimeframeType: ["live"],
  DashboardReflowType: ["auto", "fixed"],
  DataObservabilityLineageTopologyRequestRequestType: ["topology"],
  DataProjectionRequestType: ["data_projection"],
  DataStreamsTopologyQueryDataSource: ["data_streams"],
  DataStreamsTopologyRequestRequestType: ["topology"],
  DatasetAggregationNone: ["none"],
  DatasetListQueryDataSource: ["dataset"],
  DatasetListQueryDataSourceType: ["dataset"],
  DatasetListRequestRequestType: ["dataset_list_rows"],
  DatasetSortAggregationEnum: ["group", "none"],
  Day: [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ],
  DayOfTheMonth: [
    "1st",
    "2nd",
    "3rd",
    "4th",
    "5th",
    "6th",
    "7th",
    "8th",
    "9th",
    "10th",
    "11th",
    "12th",
    "13th",
    "14th",
    "15th",
    "16th",
    "17th",
    "18th",
    "19th",
    "20th",
    "21st",
    "22nd",
    "23rd",
    "24th",
    "25th",
    "26th",
    "27th",
    "28th",
    "29th",
    "30th",
    "31st",
  ],
  DisplayMode: ["percentage", "absolute"],
  DistributionScaleType: ["linear", "log"],
  DistributionWidgetDefinitionType: ["distribution"],
  DoraIndexes: ["commit", "failure", "deployment", "pull_request"],
  DoraListStreamQueryDataSource: ["dora_list_stream"],
  EmbeddedAppWidgetDefinitionType: ["embedded_app"],
  EventPlatformStreamDataSource: [
    "ci_pipeline_stream",
    "ci_test_stream",
    "ci_gate_stream",
    "ci_code_scan_stream",
    "ci_dependency_stream",
    "deployment_stream",
    "synthetics_batch_stream",
    "synthetics_test_runs_stream",
    "observability_pipelines_stream",
    "security_signals_stream",
    "product_analytics_stream",
    "app_sec_span_stream",
    "app_sec_entities_stream",
    "compliance_event_stream",
    "compliance_findings_stream",
    "security_findings_stream",
    "supply_chain_firewall_report_stream",
    "data_observability_stream",
    "database_query_stream",
    "database_raw_query_stream",
    "deployment_gates_stream",
    "llm_observability_stream",
    "bi_agent_traces_stream",
    "network_device_flow_stream",
    "network_flow_stream",
    "network_path_stream",
    "on_call_events_stream",
    "profile_stream",
    "security_dump_stream",
    "security_historical_results_stream",
    "session_replay_stream",
    "software_inventory_stream",
    "critical_asset_stream",
  ],
  EventStreamQueryDataSource: ["event_stream"],
  EventStreamWidgetDefinitionType: ["event_stream"],
  EventTimelineWidgetDefinitionType: ["event_timeline"],
  EventsAggregationValue: [
    "avg",
    "cardinality",
    "count",
    "delta",
    "earliest",
    "latest",
    "max",
    "median",
    "min",
    "most_frequent",
    "sum",
  ],
  EventsAggregatorEnum: [
    "min",
    "avg",
    "sum",
    "max",
    "median",
    "delta",
    "latest",
    "cardinality",
    "earliest",
    "most_frequent",
    "count",
    "any",
  ],
  EventsDataExtractionExtractionType: ["grokExtraction", "regexExtraction"],
  FORMSIZES: ["xs", "sm", "md", "lg"],
  FlatSortByLabelProperty: ["label"],
  FlatSortByValueProperty: ["value"],
  FormulaAndFunctionApmDependencyStatName: [
    "avg_duration",
    "avg_root_duration",
    "avg_spans_per_trace",
    "error_rate",
    "pct_exec_time",
    "pct_of_traces",
    "total_traces_count",
  ],
  FormulaAndFunctionApmDependencyStatsDataSource: ["apm_dependency_stats"],
  FormulaAndFunctionApmMetricStatName: [
    "errors",
    "error_rate",
    "errors_per_second",
    "latency_avg",
    "latency_max",
    "latency_p50",
    "latency_p75",
    "latency_p90",
    "latency_p95",
    "latency_p99",
    "latency_p999",
    "latency_distribution",
    "hits",
    "hits_per_second",
    "total_time",
    "apdex",
  ],
  FormulaAndFunctionApmMetricsDataSource: ["apm_metrics"],
  FormulaAndFunctionApmMetricsSpanKind: [
    "consumer",
    "server",
    "client",
    "producer",
    "internal",
  ],
  FormulaAndFunctionApmResourceStatName: [
    "errors",
    "error_rate",
    "hits",
    "latency_avg",
    "latency_distribution",
    "latency_max",
    "latency_p50",
    "latency_p75",
    "latency_p90",
    "latency_p95",
    "latency_p99",
  ],
  FormulaAndFunctionApmResourceStatsDataSource: ["apm_resource_stats"],
  FormulaAndFunctionCloudCostDataSource: ["cloud_cost"],
  FormulaAndFunctionEventAggregation: [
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
  FormulaAndFunctionEventsDataSource: [
    "events",
    "logs",
    "rum",
    "synthetics_test_runs",
    "product_analytics",
    "network",
    "profiles",
    "network_device_flows",
    "recommendations",
    "security_findings",
    "security_signals",
    "ci_pipelines",
    "database_queries",
    "llm_observability",
    "spans",
    "errors",
    "ai_usage",
    "app_sec_spans",
    "app_sec_entities",
    "audit",
    "bits_ai_investigations",
    "ci_code_scan",
    "ci_dependencies",
    "ci_gates",
    "ci_tests",
    "ci_coverage_reports",
    "data_observability_events",
    "dora_metrics",
    "compliance_findings",
    "deployments",
    "deployment_gates",
    "exposures",
    "flag_evaluations",
    "network_path",
    "observability_pipelines",
    "on_call_events",
    "orchestration_troubleshooting",
    "security_historical_results",
    "security_runtime",
    "security_info",
    "software_inventory",
    "synthetics_batches",
    "synthetics_map",
    "bi_agent_traces",
    "replay",
    "behavior",
  ],
  FormulaAndFunctionMetricAggregation: [
    "min",
    "avg",
    "sum",
    "max",
    "last",
    "area",
    "l2norm",
    "percentile",
    "stddev",
    "count_unique",
  ],
  FormulaAndFunctionMetricDataSource: [
    "metrics",
    "cloud_cost",
    "datadog_usage",
  ],
  FormulaAndFunctionMetricSemanticMode: ["native", "combined"],
  FormulaAndFunctionProcessQueryDataSource: ["process", "container"],
  FormulaAndFunctionProductAnalyticsExtendedDataSource: [
    "product_analytics_extended",
  ],
  FormulaAndFunctionProductAnalyticsExtendedQueryDefinitionIndexesItems: ["*"],
  FormulaAndFunctionResponseFormat: ["timeseries", "scalar", "event_list"],
  FormulaAndFunctionResponseFormatScalar: ["scalar"],
  FormulaAndFunctionResponseFormatTimeseries: ["timeseries"],
  FormulaAndFunctionSLODataSource: ["slo"],
  FormulaAndFunctionSLOGroupMode: ["overall", "components"],
  FormulaAndFunctionSLOMeasure: [
    "good_events",
    "bad_events",
    "good_minutes",
    "bad_minutes",
    "slo_status",
    "error_budget_remaining",
    "burn_rate",
    "error_budget_burndown",
  ],
  FormulaAndFunctionSLOQueryType: ["metric", "monitor", "time_slice"],
  FormulaApmDependencyStatsQueryDataSource: ["apm_dependency_stats"],
  FormulaApmMetricsQueryDataSource: ["apm_metrics"],
  FormulaApmResourceStatsQueryDataSource: ["apm_resource_stats"],
  FormulaCaseQueryDataSource: ["cases"],
  FormulaChangeTrackingQueryDataSource: ["change_tracking"],
  FormulaDataQualityMetricsQueryAnomalyOptionsDirection: [
    "above",
    "below",
    "both",
  ],
  FormulaDataQualityMetricsQueryDataSource: ["data_quality_metrics"],
  FormulaDatasetQueryDataSource: ["dataset"],
  FormulaDetectionRulesQueryDataSource: ["detection_rules"],
  FormulaDoraQueryDataSource: ["dora"],
  FormulaGraphQueryDataSource: ["traces"],
  FormulaIncidentsQueryDataSource: ["incident_analytics"],
  FormulaManagedResourceQueryDataSource: ["managed_resource"],
  FormulaOrderByFormulaIndexType: ["formula"],
  FormulaOrderByGroupType: ["group"],
  FormulaProductAnalyticsExtendedQueryDataSource: [
    "product_analytics_extended",
  ],
  FormulaProductAnalyticsExtendedQueryIndexesItem: ["*", "preview"],
  FormulaReferenceTableQueryDataSource: ["reference_table"],
  FormulaRetentionQueryDataSource: ["product_analytics_retention"],
  FormulaSemanticMode: ["native", "combined"],
  FormulaSloQueryDataSource: ["slo"],
  FormulaType: ["formula"],
  FormulaUserJourneyQueryDataSource: ["product_analytics_journey"],
  FreeTextWidgetDefinitionType: ["free_text"],
  FunnelComparisonDurationType: [
    "previous_timeframe",
    "custom_timeframe",
    "previous_day",
    "previous_week",
    "previous_month",
  ],
  FunnelGroupByDisplay: ["stacked", "side_by_side"],
  FunnelGroupedDisplay: ["stacked", "side_by_side"],
  FunnelRequestType: ["funnel"],
  FunnelSource: ["rum"],
  FunnelWidgetDefinitionType: ["funnel"],
  GeomapBackendPointsRequestNetworkDevicesGeomapRequestType: [
    "network_devices_geomap",
  ],
  GeomapBackendPointsRequestNetworkDevicesGeomapResponseFormat: ["tabular"],
  GeomapPointsProjectionDimensionsItemDimension: [
    "color",
    "latitude",
    "longitude",
  ],
  GeomapPointsProjectionType: ["geomap_points"],
  GeomapStylePalette: [
    "dog_classic",
    "dog_classic_area",
    "dog_classic_line",
    "dog_classic_bars",
    "dog_highlight",
    "monitor_state",
    "yellow_to_green",
    "green_to_orange",
    "hostmap_blues",
    "hostmap_green_red",
    "hostmap_green_orange_red",
    "hostmap_blue_red",
    "dark_grey",
    "pride",
    "GnBu",
    "YlOrRd",
    "Purples",
    "Blues",
    "Oranges",
    "Reds",
    "Greens",
    "Greys",
    "status_errors",
    "status_warnings",
    "status_successes",
    "Plasma",
    "Viridis",
    "dogcat",
    "datadog16",
    "pa_classic_line",
    "pa_classic_area",
    "pa_classic_bars",
    "pa_datadog16",
  ],
  GeomapWidgetDefinitionType: ["geomap"],
  GraphTargetNodeType: ["node"],
  GraphTargetPathType: ["path"],
  GroupType: ["group"],
  GroupWidgetDefinitionDefaultState: ["open", "closed"],
  GroupWidgetDefinitionType: ["group"],
  HasSearchBar: ["always", "never", "auto"],
  HeatGridSortAggregation: ["min", "avg", "sum", "max"],
  HeatMapWidgetDefinitionType: ["heatmap"],
  HeatgridColorSourceCustom: ["custom"],
  HeatgridColorSourcePreset: ["preset"],
  HeatgridCustomColorSource: ["custom"],
  HeatgridDiscreteMode: ["discrete"],
  HeatgridGradientMode: ["gradient"],
  HeatgridLabelColumnWidth: ["s", "l", "xs", "m", "xl"],
  HeatgridNestingDisplay: ["flat"],
  HeatgridPresetColorSource: ["preset"],
  HeatgridPresetName: [
    "dog_classic",
    "dog_classic_area",
    "dog_classic_line",
    "dog_classic_bars",
    "dog_highlight",
    "monitor_state",
    "yellow_to_green",
    "green_to_orange",
    "hostmap_blues",
    "hostmap_green_red",
    "hostmap_green_orange_red",
    "hostmap_blue_red",
    "dark_grey",
    "pride",
    "GnBu",
    "YlOrRd",
    "Purples",
    "Blues",
    "Oranges",
    "Reds",
    "Greens",
    "Greys",
    "status_errors",
    "status_warnings",
    "status_successes",
    "Plasma",
    "Viridis",
    "dogcat",
    "datadog16",
    "pa_classic_line",
    "pa_classic_area",
    "pa_classic_bars",
    "pa_datadog16",
    "classic",
  ],
  HeatgridSortAggregation: ["avg", "min", "max", "sum"],
  HeatgridSortAndOrderByNestingDisplay: ["flat"],
  HeatgridSortByLabelProperty: ["label"],
  HeatgridSortByValueProperty: ["value"],
  HeatgridSortOrder: ["asc", "desc"],
  HeatgridTextFormatMatchType: [
    "is",
    "is_not",
    "contains",
    "does_not_contain",
    "starts_with",
    "ends_with",
  ],
  HeatgridTextFormatReplaceAllType: ["all"],
  HeatgridTextFormatReplaceSubstringType: ["substring"],
  HeatgridWidgetDefinitionType: ["heatgrid"],
  HeatgridWidgetResponseFormat: ["timeseries"],
  HistogramMode: ["distribution_metric", "pre_binned_metric"],
  HistogramRequestType: ["histogram"],
  HostMapWidgetDefinitionNodeType: ["container", "host"],
  HostMapWidgetDefinitionRequestType: [
    "infrastructure_hostmap",
    "data_projection",
  ],
  HostMapWidgetDefinitionType: ["hostmap"],
  HostMapWidgetDimension: ["node", "fill", "size", "group"],
  HostMapWidgetInfrastructureRequestRequestType: ["infrastructure_hostmap"],
  HostMapWidgetNodeType: ["host", "container", "pod", "cluster"],
  HostMapWidgetProjectionType: ["hostmap"],
  HostMapWidgetScalarRequestResponseFormat: ["scalar"],
  HostmapDimension: ["group", "node", "fill", "size"],
  HostmapInfrastructureRequestRequestType: ["infrastructure_hostmap"],
  HostmapNodeType: ["cluster", "container", "host", "pod"],
  HostmapProjectionType: ["hostmap"],
  HostmapStylePalette: [
    "success",
    "red",
    "green",
    "orange",
    "gray",
    "dog_classic",
    "dog_classic_area",
    "dog_classic_line",
    "dog_classic_bars",
    "dog_highlight",
    "monitor_state",
    "yellow_to_green",
    "green_to_orange",
    "hostmap_blues",
    "hostmap_green_red",
    "hostmap_green_orange_red",
    "hostmap_blue_red",
    "dark_grey",
    "pride",
    "GnBu",
    "YlOrRd",
    "Purples",
    "Blues",
    "Oranges",
    "Reds",
    "Greens",
    "Greys",
    "status_errors",
    "status_warnings",
    "status_successes",
    "Plasma",
    "Viridis",
    "dogcat",
    "datadog16",
    "pa_classic_line",
    "pa_classic_area",
    "pa_classic_bars",
    "pa_datadog16",
    "classic",
    "Cool_hm",
    "Warm_hm",
    "Yellow / Green",
    "Green / Orange",
    "Green / Red",
    "Green / Orange / Red",
    "Blue / Red",
    "Good - bad",
    "cool",
    "ocean",
    "warm",
    "fire",
    "warn",
    "purple",
    "grey",
    "blue",
    "dd20",
  ],
  Hour12Format: [
    "12am",
    "1am",
    "2am",
    "3am",
    "4am",
    "5am",
    "6am",
    "7am",
    "8am",
    "9am",
    "10am",
    "11am",
    "12pm",
    "1pm",
    "2pm",
    "3pm",
    "4pm",
    "5pm",
    "6pm",
    "7pm",
    "8pm",
    "9pm",
    "10pm",
    "11pm",
  ],
  Hour24Format: [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
  ],
  IFrameWidgetDefinitionType: ["iframe"],
  ImageMargin: ["", "sm", "md", "lg", "small", "large"],
  ImageSizing: [
    "none",
    "center",
    "fill",
    "contain",
    "cover",
    "scale-down",
    "zoom",
    "fit",
  ],
  ImageWidgetDefinitionType: ["image"],
  IndexedListStreamDataSource: [
    "errors_stream",
    "recommendations_stream",
    "security_runtime_stream",
    "database_recommendations_stream",
  ],
  InfrastructureListQueryDataSource: ["infrastructure"],
  InfrastructureListRequestRequestType: ["infrastructure_list"],
  IssueStreamColumnName: [
    "service",
    "volume",
    "resources",
    "count",
    "error_type",
    "error_message",
    "file_path",
    "last_seen",
    "first_seen",
    "language",
    "platform",
    "details",
    "impacted_sessions",
    "impacted_users",
  ],
  IssueStreamDataSource: [
    "apm_issue_stream",
    "rum_issue_stream",
    "logs_issue_stream",
    "issue_stream",
  ],
  IssueStreamOrderingKey: [
    "TOTAL_COUNT",
    "FIRST_SEEN",
    "IMPACTED_SESSIONS",
    "IMPACTED_ACCOUNTS",
    "IMPACTED_USERS",
    "PRIORITY",
  ],
  IssueStreamPersona: ["all", "browser", "mobile", "backend", "agent"],
  IssueStreamSortOrder: ["desc"],
  IssueStreamState: [
    "OPEN",
    "RESOLVED",
    "IGNORED",
    "EXCLUDED",
    "IN_PROGRESS",
    "ACKNOWLEDGED",
  ],
  JoinType: ["left", "inner"],
  JourneyMapConversionType: ["conversion", "drop-off"],
  JourneyMapCountingMethod: ["uniques", "totals"],
  JourneyMapGroupByAudience: [
    "product_analytics_audience_filters.users",
    "product_analytics_audience_filters.accounts",
  ],
  JourneyMapRequestType: ["journey_map"],
  JourneyMapVizRequestRequestType: ["journey_map"],
  JourneyMapWidgetDefinitionType: ["journey_map"],
  LayoutType: ["ordered", "free"],
  LegacyFormulaBackedDataProjectionSource: [
    "events",
    "logs",
    "rum",
    "synthetics_test_runs",
    "product_analytics",
    "network",
    "network_device_flows",
    "security_findings",
    "security_signals",
    "ci_pipelines",
    "database_queries",
    "llm_observability",
    "spans",
    "errors",
    "ai_usage",
    "ci_tests",
    "security_runtime",
  ],
  LegacyFunnelRequestRequestType: ["funnel"],
  LegacyLiveSpanEnum: [
    "global",
    "alert",
    "full_week",
    "full_month",
    "week_to_date",
    "month_to_date",
    "year_to_date",
  ],
  LegacyProductAnalyticsFunnelQueryDataSource: ["product_analytics"],
  LegacyRumFunnelQueryDataSource: ["rum"],
  ListAugmentedQueryDataSource: ["list_augmented_query"],
  ListFilteredQueryDataSource: ["list_filtered_query"],
  ListSegmentQueryDataSource: ["list_segment_query"],
  ListStreamColumnDefaultWidthLiteral: [
    "auto",
    "compact",
    "full",
    "fit-content",
  ],
  ListStreamComputeAggregation: [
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
    "earliest",
    "latest",
    "most_frequent",
  ],
  ListStreamIssuePersona: ["all", "browser", "mobile", "backend"],
  ListStreamIssueState: ["OPEN", "IGNORED", "ACKNOWLEDGED", "RESOLVED"],
  ListStreamQueryVersion: ["sequential_query"],
  ListStreamResponseFormat: ["event_list"],
  ListStreamSource: [
    "logs_stream",
    "audit_stream",
    "ci_pipeline_stream",
    "ci_test_stream",
    "rum_issue_stream",
    "apm_issue_stream",
    "trace_stream",
    "logs_issue_stream",
    "logs_pattern_stream",
    "logs_transaction_stream",
    "event_stream",
    "rum_stream",
    "llm_observability_stream",
    "issue_stream",
    "security_runtime_stream",
    "security_signals_stream",
    "incidents_stream",
    "case_stream",
  ],
  ListStreamWidgetDefinitionType: ["list_stream"],
  LogStreamWidgetDefinitionType: ["log_stream"],
  LogsPatternStreamQueryDataSource: ["logs_pattern_stream"],
  LogsStreamQueryDataSource: ["logs_stream"],
  LogsTransactionStreamQueryDataSource: ["logs_transaction_stream"],
  LogsTransactionStreamQueryVersion: ["sequential_query"],
  MessageDisplay: ["inline", "expanded-md", "expanded-lg"],
  MonitorSummaryWidgetDefinitionColorPreference: ["text", "background"],
  MonitorSummaryWidgetDefinitionDisplayFormat: [
    "counts",
    "countsAndList",
    "list",
  ],
  MonitorSummaryWidgetDefinitionLastTriggeredFormat: [
    "both",
    "relative",
    "absolute",
  ],
  MonitorSummaryWidgetDefinitionSummaryType: ["groups", "monitors", "combined"],
  MonitorSummaryWidgetDefinitionType: ["manage_status"],
  Month: [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ],
  NetworkDevicesDataSourceName: ["network_devices"],
  NetworkPathTopologyRequestRequestType: ["topology"],
  NetworkSankeyQueryDataSource: ["network", "network_device_flows"],
  NetworkSankeyQueryMode: ["target"],
  NetworkSankeyQuerySortOrder: ["desc", "asc"],
  NetworkSankeyRequestRequestType: ["netflow_sankey"],
  NoteWidgetDefinitionTickEdge: ["left", "right", "top", "bottom"],
  NoteWidgetDefinitionType: ["note"],
  NumberFormatUnitCanonicalType: ["canonical_unit"],
  NumberFormatUnitCustomType: ["custom_unit_label"],
  NumberFormatUnitScaleType: ["canonical_unit"],
  OccurrenceFilterOperator: ["="],
  OccurrenceFilterValue: ["1", "2", "3", "4", "5"],
  OrchestrationView: [
    "service",
    "cluster",
    "job",
    "node",
    "deployment",
    "namespace",
    "pod",
    "genericWorkload",
    "inferenceWorkload",
    "replicaSet",
    "cronJob",
    "daemonSet",
    "statefulSet",
    "persistentVolume",
    "persistentVolumeClaim",
    "storageClass",
    "role",
    "roleBinding",
    "clusterRole",
    "clusterRoleBinding",
    "serviceAccount",
    "ingress",
    "endpointSlice",
    "configMap",
    "secret",
    "verticalPodAutoscaler",
    "horizontalPodAutoscaler",
    "crd",
    "cr",
    "networkPolicy",
    "podDisruptionBudget",
    "limitRange",
    "ecsTask",
    "ecsTaskDefinition",
    "ecsDaemonTaskDefinition",
    "ecsService",
    "ecsDaemon",
    "ecsCluster",
    "ecsContainerInstance",
  ],
  OrderByOptions: ["change", "name", "present", "past"],
  PatternListStreamDataSource: [
    "event_pattern_stream",
    "security_runtime_pattern_stream",
  ],
  PointPlotDimension: ["group", "time", "y", "radius"],
  PointPlotProjectionDimensionsItemDimension: ["group", "time", "y", "radius"],
  PointPlotProjectionType: ["point_plot"],
  PointPlotWidgetDefinitionType: ["point_plot"],
  PointPlotWidgetLegendType: ["automatic", "none"],
  PowerpackState: ["active", "archived"],
  PowerpackWidgetDefinitionType: ["powerpack"],
  PrecisionEnum: ["*", "integer"],
  ProductAnalyticsCohortQueryDataSource: ["product_analytics"],
  ProductAnalyticsEventOccurrenceQueryDataSource: [
    "product_analytics_occurrence",
  ],
  ProductAnalyticsFunnelComputeAggregation: ["cardinality", "count"],
  ProductAnalyticsFunnelComputeMetric: [
    "__dd.conversion",
    "__dd.conversion_rate",
  ],
  ProductAnalyticsFunnelDataSource: ["product_analytics_journey"],
  ProductAnalyticsFunnelRequestType: ["user_journey_funnel"],
  ProductAnalyticsStreamQueryDataSource: ["product_analytics_stream"],
  PublishedDatasetProvider: ["ddsql_query", "notebook_cell"],
  QuerySortOrder: ["desc", "asc"],
  QueryValueWidgetComparisonDirectionality: [
    "increase_better",
    "decrease_better",
    "neutral",
  ],
  QueryValueWidgetComparisonType: ["absolute", "relative", "both"],
  QueryValueWidgetDefinitionType: ["query_value"],
  RangeFormattingRuleType: ["range"],
  RangePalette: [
    "transparent_to_green",
    "transparent_to_orange",
    "transparent_to_red",
    "transparent_to_blue",
    "red_transparent_green",
    "red_transparent_blue",
    "vivid_transparent_to_green",
    "vivid_transparent_to_orange",
    "vivid_transparent_to_red",
    "vivid_transparent_to_blue",
    "vivid_red_transparent_green",
    "vivid_red_transparent_blue",
  ],
  RelationalDataQueryDataSource: ["reference_table", "managed_resource"],
  RetentionCohortCriteriaTimeIntervalType: ["calendar"],
  RetentionComputeMetric: ["__dd.retention", "__dd.retention_rate"],
  RetentionCurveRequestRequestType: ["retention_curve"],
  RetentionCurveRequestType: ["retention_curve"],
  RetentionCurveWidgetDefinitionType: ["retention_curve"],
  RetentionDataSource: ["product_analytics_retention"],
  RetentionEntity: ["@usr.id", "@account.id"],
  RetentionGridRequestType: ["retention_grid"],
  RetentionGroupByItemTarget: ["cohort", "return_period"],
  RetentionGroupByTarget: ["cohort", "return_period"],
  RetentionQueryDataSource: ["product_analytics_retention"],
  RetentionReturnCondition: ["conversion_on", "conversion_on_or_after"],
  RetentionReturnCriteriaTimeIntervalType: ["fixed"],
  RetentionReturnCriteriaTimeIntervalUnit: ["day", "week", "month"],
  RetentionSearchCohortCriteriaTimeIntervalType: ["calendar"],
  RetentionSearchRetentionEntity: ["@usr.id", "@account.id"],
  RetentionSearchReturnCondition: ["conversion_on", "conversion_on_or_after"],
  RetentionSearchReturnCriteriaTimeIntervalType: ["fixed"],
  RetentionSearchReturnCriteriaTimeIntervalUnit: ["day", "week", "month"],
  ReturnPeriodScopeTargetType: ["index"],
  ReturnPeriodScopeType: ["return_period"],
  RumCohortQueryDataSource: ["rum"],
  RumSankeyRequestRequestType: ["sankey"],
  RumSourceSankeyQueryDataSource: ["rum", "product_analytics"],
  RumSourceSankeyQueryMode: ["source"],
  RumStreamQueryDataSource: ["rum_stream"],
  RumTargetSankeyQueryDataSource: ["rum", "product_analytics"],
  RumTargetSankeyQueryMode: ["target"],
  RunWorkflowWidgetDefinitionType: ["run_workflow"],
  SLOListWidgetDefinitionType: ["slo_list"],
  SLOListWidgetRequestType: ["slo_list"],
  SLOWidgetDefinitionType: ["slo"],
  SLOWidgetDefinitionViewType: ["detail"],
  SankeyNetworkDataSource: ["network_device_flows", "network"],
  SankeyNetworkQueryMode: ["target"],
  SankeyNetworkRequestType: ["netflow_sankey"],
  SankeyRumDataSource: ["rum", "product_analytics"],
  SankeyRumQueryMode: ["source", "target"],
  SankeyWidgetDefinitionType: ["sankey"],
  ScaleType: ["linear", "log", "pow", "sqrt"],
  ScatterPlotDimension: ["color", "x", "y", "radius"],
  ScatterPlotWidgetDefinitionType: ["scatterplot"],
  ScatterplotDimension: ["x", "y", "radius", "color"],
  ScatterplotProjectionDimensionsItemDimensionGroup: ["group"],
  ScatterplotProjectionType: ["scatterplot"],
  ScatterplotWidgetAggregator: ["avg", "last", "max", "min", "sum"],
  ServiceMapQueryDataSource: ["service_map"],
  ServiceMapTopologyRequestRequestType: ["topology"],
  ServiceMapWidgetDefinitionType: ["servicemap"],
  ServiceSummaryLayout: ["one_column", "two_column", "three_column"],
  ServiceSummarySize: ["small", "large", "medium"],
  ServiceSummaryWidgetDefinitionType: ["trace_service"],
  SloGroupMode: ["overall", "components"],
  SloListQueryDisplayMode: ["numeric", "icons"],
  SloListQueryRollupType: ["day", "week", "month"],
  SloListRequestRequestType: ["slo_list"],
  SloMeasureEnum: [
    "burn_rate",
    "error_budget_burndown",
    "error_budget_remaining",
    "slo_status",
  ],
  SloMeasureEvents: ["good_events", "bad_events"],
  SloMeasureMinutes: ["good_minutes", "bad_minutes"],
  SloQueryType: ["monitor", "metric", "time_slice"],
  SloTimeWindow: ["7d", "30d", "90d"],
  SloWidgetTimeWindow: [
    "week_to_date",
    "month_to_date",
    "7d",
    "30d",
    "90d",
    "previous_week",
    "previous_month",
    "global_time",
  ],
  SloWidgetViewMode: ["overall", "both", "component"],
  SpanKind: ["consumer", "server", "client", "producer", "internal"],
  SplitGraphVizSize: ["xs", "sm", "md", "lg"],
  SplitGraphWidgetDefinitionType: ["split_group"],
  StorageType: [
    "live",
    "hot",
    "online_archives",
    "driveline",
    "flex_tier",
    "case_insensitive",
    "cloud_prem",
  ],
  SunburstKnownLegendInlineType: ["inline"],
  SunburstKnownLegendTableType: ["table"],
  SunburstWidgetDefinitionType: ["sunburst"],
  SunburstWidgetLegendInlineAutomaticType: ["inline", "automatic"],
  SunburstWidgetLegendTableType: ["table", "none"],
  TableFormulaFormulaCellDisplayMode: ["number", "bar"],
  TableFormulaVariant2CellDisplayMode: ["trend"],
  TableTrendCellDisplayModeOptionsYScale: ["shared", "independent"],
  TableTrendType: ["area", "line", "bars", "adjacent_bars"],
  TableWidgetCellDisplayMode: ["number", "bar", "trend"],
  TableWidgetDefinitionType: ["query_table"],
  TableWidgetHasSearchBar: ["always", "never", "auto"],
  TableWidgetTextFormatMatchType: [
    "is",
    "is_not",
    "contains",
    "does_not_contain",
    "starts_with",
    "ends_with",
  ],
  TableWidgetTextFormatPalette: [
    "white_on_red",
    "white_on_yellow",
    "white_on_green",
    "black_on_light_red",
    "black_on_light_yellow",
    "black_on_light_green",
    "red_on_white",
    "yellow_on_white",
    "green_on_white",
    "custom_bg",
    "custom_text",
  ],
  TableWidgetTextFormatReplaceAllType: ["all"],
  TableWidgetTextFormatReplaceSubstringType: ["substring"],
  TagsExecution: ["and", "or"],
  TextFormatReplaceAllType: ["all"],
  TextFormatReplaceSubstringType: ["substring"],
  TextMatchContainsType: ["contains"],
  TextMatchDoesNotContainType: ["does_not_contain"],
  TextMatchEndsWithType: ["ends_with"],
  TextMatchIsNotType: ["is_not"],
  TextMatchIsType: ["is"],
  TextMatchStartsWithType: ["starts_with"],
  ThresholdPalette: [
    "white_on_red",
    "black_on_light_red",
    "white_on_green",
    "black_on_light_green",
    "white_on_yellow",
    "black_on_light_yellow",
    "white_on_gray",
    "green_on_white",
    "yellow_on_white",
    "red_on_white",
    "gray_on_white",
    "red",
    "green",
    "orange",
    "gray",
  ],
  ThresholdPaletteWithCustomEnum: ["custom_bg", "custom_text", "custom_image"],
  TimeSpan: [
    "1m",
    "5m",
    "10m",
    "15m",
    "30m",
    "1h",
    "4h",
    "1d",
    "2d",
    "1w",
    "1mo",
    "3mo",
    "6mo",
    "1y",
  ],
  TimeseriesBackgroundType: ["area", "bars"],
  TimeseriesColorOrder: ["monotonic", "shuffled"],
  TimeseriesStackMode: ["auto", "normalize"],
  TimeseriesWidgetDefinitionType: ["timeseries"],
  TimeseriesWidgetLegendColumn: ["min", "avg", "sum", "max", "value"],
  TimeseriesWidgetLegendLayout: ["auto", "vertical", "horizontal"],
  TimeseriesXAxisDayDateFormat: [
    "auto",
    "MMM d",
    "MMM d, yyyy",
    "MM/dd/yyyy",
    "dd/MM/yyyy",
    "MMMM d, yyyy",
  ],
  TimeseriesXAxisMonthDateFormat: [
    "auto",
    "MMM",
    "MMM yyyy",
    "MM/yyyy",
    "MMMM yyyy",
  ],
  ToplistWidgetDefinitionType: ["toplist"],
  ToplistWidgetFlatType: ["flat"],
  ToplistWidgetLegend: ["automatic", "inline", "none"],
  ToplistWidgetScaling: ["absolute", "relative"],
  ToplistWidgetStackedType: ["stacked"],
  TopologyMapDataObservabilityLineageQueryDataSource: [
    "data_observability_lineage",
  ],
  TopologyMapInlineColumnKindScalar: ["scalar"],
  TopologyMapInlineColumnKindString: ["string"],
  TopologyMapInlineEdgeColumnId: ["source", "target"],
  TopologyMapInlineNodeIdColumnId: ["id"],
  TopologyMapInlineNodeStringColumnId: ["title", "subtitle"],
  TopologyMapLayoutDirection: [
    "top-to-bottom",
    "bottom-to-top",
    "left-to-right",
    "right-to-left",
  ],
  TopologyMapLayoutType: ["hierarchical"],
  TopologyMapNetworkPathQueryDataSource: ["network_path"],
  TopologyMapNetworkPathQueryTestIdsItemIdType: [
    "test_id",
    "test_config_id",
    "test_result_id",
    "on_demand_task_id",
  ],
  TopologyMapWidgetDefinitionType: ["topology_map"],
  TopologyQueryDataStreamsDataSource: ["data_streams"],
  TopologyQueryServiceMapDataSource: ["service_map"],
  TopologyRequestCustomProjectionType: ["custom_topology_map_node"],
  TopologyRequestCustomResponseFormat: ["scalar"],
  TopologyRequestType: ["topology"],
  TraceStreamQueryDataSource: ["trace_stream"],
  TreeMapColorBy: ["user"],
  TreeMapGroupBy: ["user", "family", "process"],
  TreeMapSizeBy: ["pct_cpu", "pct_mem"],
  TreeMapWidgetDefinitionColorBy: ["user"],
  TreeMapWidgetDefinitionGroupBy: ["process", "user", "family"],
  TreeMapWidgetDefinitionSizeBy: ["pct_cpu", "pct_mem"],
  TreeMapWidgetDefinitionType: ["treemap"],
  TreeWidgetPalette: [
    "success",
    "red",
    "green",
    "orange",
    "gray",
    "dog_classic",
    "dog_classic_area",
    "dog_classic_line",
    "dog_classic_bars",
    "dog_highlight",
    "monitor_state",
    "yellow_to_green",
    "green_to_orange",
    "hostmap_blues",
    "hostmap_green_red",
    "hostmap_green_orange_red",
    "hostmap_blue_red",
    "dark_grey",
    "pride",
    "GnBu",
    "YlOrRd",
    "Purples",
    "Blues",
    "Oranges",
    "Reds",
    "Greens",
    "Greys",
    "status_errors",
    "status_warnings",
    "status_successes",
    "Plasma",
    "Viridis",
    "dogcat",
    "datadog16",
    "pa_classic_line",
    "pa_classic_area",
    "pa_classic_bars",
    "pa_datadog16",
    "classic",
    "Cool_hm",
    "Warm_hm",
    "Yellow / Green",
    "Green / Orange",
    "Green / Red",
    "Green / Orange / Red",
    "Blue / Red",
    "Good - bad",
    "cool",
    "ocean",
    "warm",
    "fire",
    "warn",
    "purple",
    "grey",
    "blue",
    "dd20",
    "semantic",
  ],
  UserJourneyFormulaComputeMetric: [
    "__dd.conversion",
    "__dd.conversion_rate",
    "__dd.time_to_convert",
  ],
  UserJourneyFunnelQueryComputeAggregation: ["cardinality", "count"],
  UserJourneyFunnelQueryComputeMetric: [
    "@usr.id",
    "@session.id",
    "__dd.conversion_rate",
    "__dd.conversion",
  ],
  UserJourneyFunnelQueryDataSource: ["product_analytics_journey"],
  UserJourneyFunnelRequestRequestType: ["user_journey_funnel"],
  ValueLabelsDensity: ["maximize"],
  WidgetAggregator: [
    "min",
    "avg",
    "sum",
    "max",
    "last",
    "area",
    "l2norm",
    "percentile",
    "stddev",
    "count_unique",
  ],
  WidgetCalendarAlignedSpanType: ["daily", "weekly", "monthly", "yearly"],
  WidgetChangeType: ["absolute", "relative"],
  WidgetColorPreference: ["background", "text"],
  WidgetComparator: ["=", ">", ">=", "<", "<="],
  WidgetCompareTo: ["hour_before", "day_before", "week_before", "month_before"],
  WidgetDisplayStyleDisplayFlatType: ["flat"],
  WidgetDisplayStyleDisplayStackedLegend: ["none", "inline", "automatic"],
  WidgetDisplayStyleDisplayStackedType: ["stacked"],
  WidgetDisplayStyleScaling: ["relative", "absolute"],
  WidgetDisplayType: ["overlay", "area", "line", "bars", "adjacent_bars"],
  WidgetEventSize: ["s", "l"],
  WidgetFormulaCellDisplayModeOptionsTrendType: ["area", "line", "bars"],
  WidgetFormulaCellDisplayModeOptionsYScale: ["shared", "independent"],
  WidgetGrouping: ["check", "cluster"],
  WidgetHistogramRequestType: ["histogram"],
  WidgetHorizontalAlign: ["center", "left", "right"],
  WidgetImageSizing: [
    "fill",
    "contain",
    "cover",
    "none",
    "scale-down",
    "zoom",
    "fit",
    "center",
  ],
  WidgetLayoutType: ["ordered"],
  WidgetLegendLayout: ["auto", "vertical", "horizontal"],
  WidgetLegendTypeAutomatic: ["automatic"],
  WidgetLegendTypeNone: ["none"],
  WidgetLineType: ["dashed", "dotted", "solid"],
  WidgetLineWidth: ["normal", "thick", "thin"],
  WidgetLiveSpan: [
    "1m",
    "5m",
    "10m",
    "15m",
    "30m",
    "1h",
    "4h",
    "1d",
    "2d",
    "1w",
    "1mo",
    "3mo",
    "6mo",
    "week_to_date",
    "month_to_date",
    "1y",
    "alert",
  ],
  WidgetLiveSpanUnit: ["minute", "hour", "day", "week", "month", "year"],
  WidgetMargin: ["sm", "md", "lg", "small", "large"],
  WidgetMessageDisplay: ["inline", "expanded-md", "expanded-lg"],
  WidgetMonitorSummaryDisplayFormat: ["counts", "countsAndList", "list"],
  WidgetMonitorSummarySort: [
    "name",
    "group",
    "status",
    "tags",
    "triggered",
    "group,asc",
    "group,desc",
    "name,asc",
    "name,desc",
    "status,asc",
    "status,desc",
    "tags,asc",
    "tags,desc",
    "triggered,asc",
    "triggered,desc",
    "priority,asc",
    "priority,desc",
  ],
  WidgetNewFixedSpanType: ["fixed"],
  WidgetNewLiveSpanType: ["live"],
  WidgetNodeType: ["host", "container"],
  WidgetOrderBy: ["change", "name", "present", "past"],
  WidgetPalette: [
    "blue",
    "custom_bg",
    "custom_image",
    "custom_text",
    "gray_on_white",
    "grey",
    "green",
    "orange",
    "red",
    "red_on_white",
    "white_on_gray",
    "white_on_green",
    "green_on_white",
    "white_on_red",
    "white_on_yellow",
    "yellow_on_white",
    "black_on_light_yellow",
    "black_on_light_green",
    "black_on_light_red",
  ],
  WidgetServiceSummaryDisplayFormat: [
    "one_column",
    "two_column",
    "three_column",
  ],
  WidgetSizeFormat: ["small", "medium", "large"],
  WidgetSort: ["asc", "desc"],
  WidgetStyleOrderBy: ["tags", "values"],
  WidgetSummaryType: ["monitors", "groups", "combined"],
  WidgetTextAlign: ["left", "center", "right"],
  WidgetTickEdge: ["bottom", "left", "right", "top"],
  WidgetTimeWindows: [
    "7d",
    "30d",
    "90d",
    "week_to_date",
    "previous_week",
    "month_to_date",
    "previous_month",
    "global_time",
  ],
  WidgetVerticalAlign: ["center", "top", "bottom"],
  WidgetViewMode: ["overall", "component", "both"],
  WidgetVizType: ["timeseries", "toplist"],
  WildcardSpecificationType: ["vega", "vega-lite"],
  WildcardWidgetDefinitionType: ["wildcard"],
  WildcardWidgetSpecificationType: ["vega", "vega-lite"],
};

const typeMap: { [index: string]: any } = {
  APIErrorResponse: APIErrorResponse,
  AggregateAugmentedQuery: AggregateAugmentedQuery,
  AggregateCompute: AggregateCompute,
  AggregateFilteredQuery: AggregateFilteredQuery,
  AggregateSegmentQuery: AggregateSegmentQuery,
  AlertGraphWidgetDefinition: AlertGraphWidgetDefinition,
  AlertValueWidgetDefinition: AlertValueWidgetDefinition,
  AnomalyDetectionConfig: AnomalyDetectionConfig,
  ApmMetricsHistogramRequest: ApmMetricsHistogramRequest,
  ApmRecommendationsStreamGroupBy: ApmRecommendationsStreamGroupBy,
  ApmRecommendationsStreamQuery: ApmRecommendationsStreamQuery,
  ApmStatsHistogramRequest: ApmStatsHistogramRequest,
  ApmStatsQuery: ApmStatsQuery,
  ApmStatsQueryColumnType: ApmStatsQueryColumnType,
  ApmStatsQueryDefinition: ApmStatsQueryDefinition,
  AppBuilderInputValue: AppBuilderInputValue,
  AudienceFilterItem: AudienceFilterItem,
  AudienceFilters: AudienceFilters,
  AudienceSegmentItem: AudienceSegmentItem,
  AuditStreamQuery: AuditStreamQuery,
  AugmentedQueryJoinCondition: AugmentedQueryJoinCondition,
  Axis: Axis,
  BackendDistributionYAxis: BackendDistributionYAxis,
  BackendRetentionGridQuery: BackendRetentionGridQuery,
  BackendRetentionGridQuerySampling: BackendRetentionGridQuerySampling,
  BackendRetentionGridRequest: BackendRetentionGridRequest,
  BackendTimeseriesAxisDefinition: BackendTimeseriesAxisDefinition,
  BarChartWidgetDefinition: BarChartWidgetDefinition,
  BarChartWidgetFlat: BarChartWidgetFlat,
  BarChartWidgetRequest: BarChartWidgetRequest,
  BarChartWidgetStacked: BarChartWidgetStacked,
  BarChartWidgetStyle: BarChartWidgetStyle,
  BasicListStreamQuery: BasicListStreamQuery,
  BetweenModeQuery: BetweenModeQuery,
  BetweenModeQueryExpandedPrefixesItem: BetweenModeQueryExpandedPrefixesItem,
  BetweenModeQuerySampling: BetweenModeQuerySampling,
  BetweenModeQueryTarget: BetweenModeQueryTarget,
  CalendarIntervalDay: CalendarIntervalDay,
  CalendarIntervalMonth: CalendarIntervalMonth,
  CalendarIntervalWeek: CalendarIntervalWeek,
  CalendarIntervalYear: CalendarIntervalYear,
  CalendarShift: CalendarShift,
  CalendarShiftSplitConfig: CalendarShiftSplitConfig,
  CaseCompute: CaseCompute,
  CaseGroupBy: CaseGroupBy,
  CellScope: CellScope,
  CellScopeCohortTargetAggregation: CellScopeCohortTargetAggregation,
  CellScopeCohortTargetIndex: CellScopeCohortTargetIndex,
  CellScopeReturnPeriodTarget: CellScopeReturnPeriodTarget,
  ChangeBackendRequestFormula: ChangeBackendRequestFormula,
  ChangeBackendRequestQ: ChangeBackendRequestQ,
  ChangeDurationCustomTimeframe: ChangeDurationCustomTimeframe,
  ChangeDurationType: ChangeDurationType,
  ChangeWidgetDefinition: ChangeWidgetDefinition,
  ChangeWidgetRequest: ChangeWidgetRequest,
  CheckStatusWidgetDefinition: CheckStatusWidgetDefinition,
  CohortRequest: CohortRequest,
  CohortScope: CohortScope,
  CohortScopeTargetAggregation: CohortScopeTargetAggregation,
  CohortScopeTargetIndex: CohortScopeTargetIndex,
  CohortWidgetDefinition: CohortWidgetDefinition,
  ComparisonCustomTimeframe: ComparisonCustomTimeframe,
  ComparisonDuration: ComparisonDuration,
  ComparisonRequest: ComparisonRequest,
  CompositeAudienceFiltersQuery: CompositeAudienceFiltersQuery,
  CompositeCompute: CompositeCompute,
  CompositeEventsPlatformQuery: CompositeEventsPlatformQuery,
  CompositeEventsPlatformQueryDefinition:
    CompositeEventsPlatformQueryDefinition,
  CompositeEventsPlatformSubQueryDefinition:
    CompositeEventsPlatformSubQueryDefinition,
  CompositeReferentialDataQuery: CompositeReferentialDataQuery,
  CompositeReferentialDataQueryComputeItem:
    CompositeReferentialDataQueryComputeItem,
  CompositeStreamRequest: CompositeStreamRequest,
  CompositeStreamRequestColumn: CompositeStreamRequestColumn,
  ContextMenuLink: ContextMenuLink,
  CustomTopologyMapInlineData: CustomTopologyMapInlineData,
  CustomTopologyMapInlineEdgeColumn: CustomTopologyMapInlineEdgeColumn,
  CustomTopologyMapInlineEdgesData: CustomTopologyMapInlineEdgesData,
  CustomTopologyMapInlineNodeIdColumn: CustomTopologyMapInlineNodeIdColumn,
  CustomTopologyMapInlineNodeStringColumn:
    CustomTopologyMapInlineNodeStringColumn,
  CustomTopologyMapInlineNodeValueColumn:
    CustomTopologyMapInlineNodeValueColumn,
  CustomTopologyMapInlineNodeValueColumnMeta:
    CustomTopologyMapInlineNodeValueColumnMeta,
  CustomTopologyMapInlineNodesData: CustomTopologyMapInlineNodesData,
  CustomTopologyMapLayout: CustomTopologyMapLayout,
  CustomTopologyMapProjection: CustomTopologyMapProjection,
  CustomTopologyMapProjectionDimensionsItem:
    CustomTopologyMapProjectionDimensionsItem,
  CustomTopologyMapTileDefRequest: CustomTopologyMapTileDefRequest,
  Dashboard: Dashboard,
  DashboardFixedTimeframe: DashboardFixedTimeframe,
  DashboardLiveTimeframe: DashboardLiveTimeframe,
  DashboardTab: DashboardTab,
  DashboardTemplateVariable: DashboardTemplateVariable,
  DashboardTemplateVariablePreset: DashboardTemplateVariablePreset,
  DashboardTemplateVariablePresetValue: DashboardTemplateVariablePresetValue,
  DataObservabilityLineageTopologyRequest:
    DataObservabilityLineageTopologyRequest,
  DataStreamsTopologyQuery: DataStreamsTopologyQuery,
  DataStreamsTopologyRequest: DataStreamsTopologyRequest,
  DatasetCompute: DatasetCompute,
  DatasetGroupBy: DatasetGroupBy,
  DatasetListQuery: DatasetListQuery,
  DatasetListQuerySort: DatasetListQuerySort,
  DatasetListQuerySortField: DatasetListQuerySortField,
  DatasetListRequest: DatasetListRequest,
  DatasetSort: DatasetSort,
  DatasetSortField: DatasetSortField,
  DistributionBackendRequestApmQuery: DistributionBackendRequestApmQuery,
  DistributionBackendRequestApmStatsQuery:
    DistributionBackendRequestApmStatsQuery,
  DistributionBackendRequestAuditQuery: DistributionBackendRequestAuditQuery,
  DistributionBackendRequestEventQuery: DistributionBackendRequestEventQuery,
  DistributionBackendRequestFormula: DistributionBackendRequestFormula,
  DistributionBackendRequestHistogram: DistributionBackendRequestHistogram,
  DistributionBackendRequestHistogram2: DistributionBackendRequestHistogram2,
  DistributionBackendRequestHistogram3: DistributionBackendRequestHistogram3,
  DistributionBackendRequestLogQuery: DistributionBackendRequestLogQuery,
  DistributionBackendRequestNetworkQuery:
    DistributionBackendRequestNetworkQuery,
  DistributionBackendRequestProfileMetricsQuery:
    DistributionBackendRequestProfileMetricsQuery,
  DistributionBackendRequestRumQuery: DistributionBackendRequestRumQuery,
  DistributionBackendRequestSecurityQuery:
    DistributionBackendRequestSecurityQuery,
  DistributionWidgetDefinition: DistributionWidgetDefinition,
  DistributionWidgetRequest: DistributionWidgetRequest,
  DistributionWidgetXAxis: DistributionWidgetXAxis,
  DistributionWidgetYAxis: DistributionWidgetYAxis,
  DistributionXAxis: DistributionXAxis,
  DoraListStreamQuery: DoraListStreamQuery,
  EmbeddedAppWidgetDefinitionAppId: EmbeddedAppWidgetDefinitionAppId,
  EmbeddedAppWidgetDefinitionTemplateId: EmbeddedAppWidgetDefinitionTemplateId,
  EmbeddedAppWidgetInput: EmbeddedAppWidgetInput,
  EventPatternGroupBy: EventPatternGroupBy,
  EventQueryDefinition: EventQueryDefinition,
  EventStreamQuery: EventStreamQuery,
  EventStreamWidgetDefinition: EventStreamWidgetDefinition,
  EventTimelineWidgetDefinition: EventTimelineWidgetDefinition,
  EventsCalculatedField: EventsCalculatedField,
  EventsContext: EventsContext,
  EventsDataExtraction: EventsDataExtraction,
  EventsDataExtractionExtraction: EventsDataExtractionExtraction,
  EventsHistogramRequest: EventsHistogramRequest,
  EventsPlatformDataProjectionQuery: EventsPlatformDataProjectionQuery,
  EventsPlatformDataProjectionQueryDefinition:
    EventsPlatformDataProjectionQueryDefinition,
  EventsPlatformListStreamQuery: EventsPlatformListStreamQuery,
  FilteredQueryFilterItem: FilteredQueryFilterItem,
  FixedSpan2: FixedSpan2,
  FlatSortByLabel: FlatSortByLabel,
  FlatSortByValue: FlatSortByValue,
  FormattedScalarFormulaRequest: FormattedScalarFormulaRequest,
  FormulaAndFunctionApmDependencyStatsQueryDefinition:
    FormulaAndFunctionApmDependencyStatsQueryDefinition,
  FormulaAndFunctionApmMetricsQueryDefinition:
    FormulaAndFunctionApmMetricsQueryDefinition,
  FormulaAndFunctionApmResourceStatsQueryDefinition:
    FormulaAndFunctionApmResourceStatsQueryDefinition,
  FormulaAndFunctionCloudCostQueryDefinition:
    FormulaAndFunctionCloudCostQueryDefinition,
  FormulaAndFunctionEventQueryDefinition:
    FormulaAndFunctionEventQueryDefinition,
  FormulaAndFunctionEventQueryDefinitionCompute:
    FormulaAndFunctionEventQueryDefinitionCompute,
  FormulaAndFunctionEventQueryDefinitionSearch:
    FormulaAndFunctionEventQueryDefinitionSearch,
  FormulaAndFunctionEventQueryGroupBy: FormulaAndFunctionEventQueryGroupBy,
  FormulaAndFunctionEventQueryGroupByFields:
    FormulaAndFunctionEventQueryGroupByFields,
  FormulaAndFunctionEventQueryGroupBySort:
    FormulaAndFunctionEventQueryGroupBySort,
  FormulaAndFunctionMetricQueryDefinition:
    FormulaAndFunctionMetricQueryDefinition,
  FormulaAndFunctionProcessQueryDefinition:
    FormulaAndFunctionProcessQueryDefinition,
  FormulaAndFunctionProductAnalyticsExtendedQueryDefinition:
    FormulaAndFunctionProductAnalyticsExtendedQueryDefinition,
  FormulaAndFunctionRetentionQueryDefinition:
    FormulaAndFunctionRetentionQueryDefinition,
  FormulaAndFunctionSLOQueryDefinition: FormulaAndFunctionSLOQueryDefinition,
  FormulaAndFunctionUserJourneyQueryDefinition:
    FormulaAndFunctionUserJourneyQueryDefinition,
  FormulaApmDependencyStatsQuery: FormulaApmDependencyStatsQuery,
  FormulaApmMetricsQuery: FormulaApmMetricsQuery,
  FormulaApmResourceStatsQuery: FormulaApmResourceStatsQuery,
  FormulaCaseQuery: FormulaCaseQuery,
  FormulaChangeTrackingQuery: FormulaChangeTrackingQuery,
  FormulaDataQualityMetricsQuery: FormulaDataQualityMetricsQuery,
  FormulaDataQualityMetricsQueryAnomalyOptions:
    FormulaDataQualityMetricsQueryAnomalyOptions,
  FormulaDatasetQuery: FormulaDatasetQuery,
  FormulaDetectionRulesQuery: FormulaDetectionRulesQuery,
  FormulaDoraQuery: FormulaDoraQuery,
  FormulaEventsQuery: FormulaEventsQuery,
  FormulaGraphQuery: FormulaGraphQuery,
  FormulaGraphQueryCompute: FormulaGraphQueryCompute,
  FormulaGraphQueryGroupByItem: FormulaGraphQueryGroupByItem,
  FormulaIncidentsQuery: FormulaIncidentsQuery,
  FormulaManagedResourceQuery: FormulaManagedResourceQuery,
  FormulaOrderByFormulaIndex: FormulaOrderByFormulaIndex,
  FormulaOrderByGroup: FormulaOrderByGroup,
  FormulaProductAnalyticsExtendedQuery: FormulaProductAnalyticsExtendedQuery,
  FormulaReferenceTableQuery: FormulaReferenceTableQuery,
  FormulaRetentionQuery: FormulaRetentionQuery,
  FormulaRetentionQuerySampling: FormulaRetentionQuerySampling,
  FormulaSloQuery: FormulaSloQuery,
  FormulaUserJourneyQuery: FormulaUserJourneyQuery,
  FormulaUserJourneyQueryCompute: FormulaUserJourneyQueryCompute,
  FreeTextWidgetDefinition: FreeTextWidgetDefinition,
  FunnelComparisonCustomTimeframe: FunnelComparisonCustomTimeframe,
  FunnelComparisonDuration: FunnelComparisonDuration,
  FunnelQuery: FunnelQuery,
  FunnelStep: FunnelStep,
  FunnelWidgetDefinition: FunnelWidgetDefinition,
  FunnelWidgetRequest: FunnelWidgetRequest,
  GeomapBackendPointsRequestDataProjection:
    GeomapBackendPointsRequestDataProjection,
  GeomapBackendPointsRequestNetworkDevicesGeomap:
    GeomapBackendPointsRequestNetworkDevicesGeomap,
  GeomapBackendPointsRequestNetworkDevicesGeomapQuery:
    GeomapBackendPointsRequestNetworkDevicesGeomapQuery,
  GeomapBackendPointsRequestVariant1: GeomapBackendPointsRequestVariant1,
  GeomapBackendPointsRequestVariant2: GeomapBackendPointsRequestVariant2,
  GeomapBackendPointsRequestVariant3: GeomapBackendPointsRequestVariant3,
  GeomapBackendRegionsRequestApmQuery: GeomapBackendRegionsRequestApmQuery,
  GeomapBackendRegionsRequestAuditQuery: GeomapBackendRegionsRequestAuditQuery,
  GeomapBackendRegionsRequestEventQuery: GeomapBackendRegionsRequestEventQuery,
  GeomapBackendRegionsRequestFormula: GeomapBackendRegionsRequestFormula,
  GeomapBackendRegionsRequestLogQuery: GeomapBackendRegionsRequestLogQuery,
  GeomapBackendRegionsRequestNetworkQuery:
    GeomapBackendRegionsRequestNetworkQuery,
  GeomapBackendRegionsRequestProfileMetricsQuery:
    GeomapBackendRegionsRequestProfileMetricsQuery,
  GeomapBackendRegionsRequestQ: GeomapBackendRegionsRequestQ,
  GeomapBackendRegionsRequestRumQuery: GeomapBackendRegionsRequestRumQuery,
  GeomapBackendRegionsRequestSecurityQuery:
    GeomapBackendRegionsRequestSecurityQuery,
  GeomapPointsProjection: GeomapPointsProjection,
  GeomapPointsProjectionDimensionsItem: GeomapPointsProjectionDimensionsItem,
  GeomapRequestStyle: GeomapRequestStyle,
  GeomapStyle: GeomapStyle,
  GeomapViewCustomExtent: GeomapViewCustomExtent,
  GeomapViewFocus: GeomapViewFocus,
  GeomapWidgetDefinition: GeomapWidgetDefinition,
  GeomapWidgetDefinitionStyle: GeomapWidgetDefinitionStyle,
  GeomapWidgetDefinitionView: GeomapWidgetDefinitionView,
  GeomapWidgetRequest: GeomapWidgetRequest,
  GeomapWidgetRequestStyle: GeomapWidgetRequestStyle,
  GraphQuerySearch: GraphQuerySearch,
  GraphQuerySearchFilter: GraphQuerySearchFilter,
  GraphQuerySearchFilters: GraphQuerySearchFilters,
  GraphQuerySearchJoinKeys: GraphQuerySearchJoinKeys,
  GraphTargetNode: GraphTargetNode,
  GraphTargetPath: GraphTargetPath,
  GroupBySort: GroupBySort,
  GroupWidgetDefinition: GroupWidgetDefinition,
  HeatMapWidgetDefinition: HeatMapWidgetDefinition,
  HeatMapWidgetDefinitionYaxis: HeatMapWidgetDefinitionYaxis,
  HeatMapWidgetRequest: HeatMapWidgetRequest,
  HeatMapWidgetXAxis: HeatMapWidgetXAxis,
  HeatgridBin: HeatgridBin,
  HeatgridColorBin: HeatgridColorBin,
  HeatgridColorStop: HeatgridColorStop,
  HeatgridDiscreteConfigDiscrete: HeatgridDiscreteConfigDiscrete,
  HeatgridDiscreteConfigDiscrete2: HeatgridDiscreteConfigDiscrete2,
  HeatgridDiscreteCustomColor: HeatgridDiscreteCustomColor,
  HeatgridDiscretePresetColor: HeatgridDiscretePresetColor,
  HeatgridGradientConfigGradient: HeatgridGradientConfigGradient,
  HeatgridGradientConfigGradient2: HeatgridGradientConfigGradient2,
  HeatgridGradientCustomColor: HeatgridGradientCustomColor,
  HeatgridGradientPresetColor: HeatgridGradientPresetColor,
  HeatgridLabelColumn: HeatgridLabelColumn,
  HeatgridLabelColumnConfig: HeatgridLabelColumnConfig,
  HeatgridLegend: HeatgridLegend,
  HeatgridLegendConfig: HeatgridLegendConfig,
  HeatgridSort: HeatgridSort,
  HeatgridSortAndOrderBy: HeatgridSortAndOrderBy,
  HeatgridSortByLabel: HeatgridSortByLabel,
  HeatgridSortByValue: HeatgridSortByValue,
  HeatgridStop: HeatgridStop,
  HeatgridTextFormatMatch: HeatgridTextFormatMatch,
  HeatgridTextFormatReplaceAll: HeatgridTextFormatReplaceAll,
  HeatgridTextFormatReplaceSubstring: HeatgridTextFormatReplaceSubstring,
  HeatgridTextFormatRule: HeatgridTextFormatRule,
  HeatgridWidgetDefinition: HeatgridWidgetDefinition,
  HeatgridWidgetFormula: HeatgridWidgetFormula,
  HeatgridWidgetRequest: HeatgridWidgetRequest,
  HeatmapBackendRequestFormula: HeatmapBackendRequestFormula,
  HeatmapXAxis: HeatmapXAxis,
  HostMapRequest: HostMapRequest,
  HostMapWidgetDefinition: HostMapWidgetDefinition,
  HostMapWidgetDefinitionStyle: HostMapWidgetDefinitionStyle,
  HostMapWidgetFormula: HostMapWidgetFormula,
  HostMapWidgetGroupBy: HostMapWidgetGroupBy,
  HostMapWidgetInfrastructureRequest: HostMapWidgetInfrastructureRequest,
  HostMapWidgetInfrastructureRequestLeaf:
    HostMapWidgetInfrastructureRequestLeaf,
  HostMapWidgetInfrastructureStyle: HostMapWidgetInfrastructureStyle,
  HostMapWidgetProjection: HostMapWidgetProjection,
  HostMapWidgetProjectionDimensionMapping:
    HostMapWidgetProjectionDimensionMapping,
  HostMapWidgetScalarRequest: HostMapWidgetScalarRequest,
  HostmapDataProjectionRequest: HostmapDataProjectionRequest,
  HostmapFormula: HostmapFormula,
  HostmapGroupBy: HostmapGroupBy,
  HostmapInfrastructureRequest: HostmapInfrastructureRequest,
  HostmapProjection: HostmapProjection,
  HostmapProjectionDimensionsItem: HostmapProjectionDimensionsItem,
  HostmapScalarFormulaRequest: HostmapScalarFormulaRequest,
  HostmapStyle: HostmapStyle,
  HostmapTileDefFillRequest: HostmapTileDefFillRequest,
  IFrameWidgetDefinition: IFrameWidgetDefinition,
  ImageWidgetDefinition: ImageWidgetDefinition,
  IndexedListStreamQuery: IndexedListStreamQuery,
  InfrastructureListQuery: InfrastructureListQuery,
  InfrastructureListRequest: InfrastructureListRequest,
  IssueStreamColumn: IssueStreamColumn,
  IssueStreamQuery: IssueStreamQuery,
  IssueStreamRequest: IssueStreamRequest,
  IssueStreamSort: IssueStreamSort,
  JSONAPIErrorItem: JSONAPIErrorItem,
  JSONAPIErrorItemSource: JSONAPIErrorItemSource,
  JSONAPIErrorResponse: JSONAPIErrorResponse,
  JourneyMapExpandedPrefix: JourneyMapExpandedPrefix,
  JourneyMapGroupBy: JourneyMapGroupBy,
  JourneyMapQuery: JourneyMapQuery,
  JourneyMapTarget: JourneyMapTarget,
  JourneyMapVizRequest: JourneyMapVizRequest,
  JourneyMapWidgetDefinition: JourneyMapWidgetDefinition,
  JourneyMapWidgetRequest: JourneyMapWidgetRequest,
  LegacyEventOverlayQuery: LegacyEventOverlayQuery,
  LegacyFunnelRequest: LegacyFunnelRequest,
  LegacyProductAnalyticsFunnelQuery: LegacyProductAnalyticsFunnelQuery,
  LegacyRumFunnelQuery: LegacyRumFunnelQuery,
  ListAugmentedQuery: ListAugmentedQuery,
  ListColumn: ListColumn,
  ListFilteredQuery: ListFilteredQuery,
  ListSegmentQuery: ListSegmentQuery,
  ListStreamColumn: ListStreamColumn,
  ListStreamComputeItems: ListStreamComputeItems,
  ListStreamGroupByItems: ListStreamGroupByItems,
  ListStreamSort: ListStreamSort,
  ListStreamWidgetDefinition: ListStreamWidgetDefinition,
  ListStreamWidgetRequest: ListStreamWidgetRequest,
  LogQueryDefinition: LogQueryDefinition,
  LogQueryDefinitionGroupBy: LogQueryDefinitionGroupBy,
  LogQueryDefinitionGroupBySort: LogQueryDefinitionGroupBySort,
  LogQueryDefinitionSearch: LogQueryDefinitionSearch,
  LogStreamWidgetDefinition: LogStreamWidgetDefinition,
  LogsPatternStreamQuery: LogsPatternStreamQuery,
  LogsQueryCompute: LogsQueryCompute,
  LogsStreamQuery: LogsStreamQuery,
  LogsTransactionCompute: LogsTransactionCompute,
  LogsTransactionGroupBy: LogsTransactionGroupBy,
  LogsTransactionStreamQuery: LogsTransactionStreamQuery,
  Marker: Marker,
  MetricHostmapRequests: MetricHostmapRequests,
  MetricRequest: MetricRequest,
  MetricsHistogramQuery: MetricsHistogramQuery,
  MetricsHistogramRequest: MetricsHistogramRequest,
  MonitorSummaryWidgetDefinition: MonitorSummaryWidgetDefinition,
  NetworkPathTopologyRequest: NetworkPathTopologyRequest,
  NetworkSankeyQuery: NetworkSankeyQuery,
  NetworkSankeyQueryCompute: NetworkSankeyQueryCompute,
  NetworkSankeyQuerySort: NetworkSankeyQuerySort,
  NetworkSankeyRequest: NetworkSankeyRequest,
  NoteWidgetDefinition: NoteWidgetDefinition,
  NumberFormatUnitCanonical: NumberFormatUnitCanonical,
  NumberFormatUnitCustom: NumberFormatUnitCustom,
  NumberFormatUnitScale: NumberFormatUnitScale,
  OccurrenceFilter: OccurrenceFilter,
  PatternListStreamQuery: PatternListStreamQuery,
  PointPlotDataProjectionRequest: PointPlotDataProjectionRequest,
  PointPlotProjection: PointPlotProjection,
  PointPlotProjectionDimension: PointPlotProjectionDimension,
  PointPlotProjectionDimensionsItem: PointPlotProjectionDimensionsItem,
  PointPlotWidgetDefinition: PointPlotWidgetDefinition,
  PointPlotWidgetLegend: PointPlotWidgetLegend,
  PointPlotWidgetRequest: PointPlotWidgetRequest,
  PowerpackBackendTemplateVariable: PowerpackBackendTemplateVariable,
  PowerpackBackendTemplateVariables: PowerpackBackendTemplateVariables,
  PowerpackTemplateVariableContents: PowerpackTemplateVariableContents,
  PowerpackTemplateVariables: PowerpackTemplateVariables,
  PowerpackWidgetDefinition: PowerpackWidgetDefinition,
  ProcessQueryDefinition: ProcessQueryDefinition,
  ProductAnalyticsAudienceAccountSubquery:
    ProductAnalyticsAudienceAccountSubquery,
  ProductAnalyticsAudienceFilters: ProductAnalyticsAudienceFilters,
  ProductAnalyticsAudienceOccurrenceFilter:
    ProductAnalyticsAudienceOccurrenceFilter,
  ProductAnalyticsAudienceSegmentSubquery:
    ProductAnalyticsAudienceSegmentSubquery,
  ProductAnalyticsAudienceUserSubquery: ProductAnalyticsAudienceUserSubquery,
  ProductAnalyticsCohortQuery: ProductAnalyticsCohortQuery,
  ProductAnalyticsCompute: ProductAnalyticsCompute,
  ProductAnalyticsEventOccurrenceQuery: ProductAnalyticsEventOccurrenceQuery,
  ProductAnalyticsEventOccurrenceQuerySearch:
    ProductAnalyticsEventOccurrenceQuerySearch,
  ProductAnalyticsExtendedCompute: ProductAnalyticsExtendedCompute,
  ProductAnalyticsExtendedGroupBy: ProductAnalyticsExtendedGroupBy,
  ProductAnalyticsFunnelCompute: ProductAnalyticsFunnelCompute,
  ProductAnalyticsFunnelGroupBy: ProductAnalyticsFunnelGroupBy,
  ProductAnalyticsFunnelGroupBySort: ProductAnalyticsFunnelGroupBySort,
  ProductAnalyticsFunnelQuery: ProductAnalyticsFunnelQuery,
  ProductAnalyticsFunnelRequest: ProductAnalyticsFunnelRequest,
  ProductAnalyticsFunnelWidgetDefinition:
    ProductAnalyticsFunnelWidgetDefinition,
  ProductAnalyticsGroupBy: ProductAnalyticsGroupBy,
  ProductAnalyticsStreamQuery: ProductAnalyticsStreamQuery,
  QueryTableBackendRequestApmQuery: QueryTableBackendRequestApmQuery,
  QueryTableBackendRequestApmStatsQuery: QueryTableBackendRequestApmStatsQuery,
  QueryTableBackendRequestAuditQuery: QueryTableBackendRequestAuditQuery,
  QueryTableBackendRequestEventQuery: QueryTableBackendRequestEventQuery,
  QueryTableBackendRequestLogQuery: QueryTableBackendRequestLogQuery,
  QueryTableBackendRequestNetworkQuery: QueryTableBackendRequestNetworkQuery,
  QueryTableBackendRequestProfileMetricsQuery:
    QueryTableBackendRequestProfileMetricsQuery,
  QueryTableBackendRequestQ: QueryTableBackendRequestQ,
  QueryTableBackendRequestRumQuery: QueryTableBackendRequestRumQuery,
  QueryTableBackendRequestSecurityQuery: QueryTableBackendRequestSecurityQuery,
  QueryTableBackendRequestTableFormula: QueryTableBackendRequestTableFormula,
  QueryTableColumnRequest: QueryTableColumnRequest,
  QueryValueBackendRequestApmQuery: QueryValueBackendRequestApmQuery,
  QueryValueBackendRequestAuditQuery: QueryValueBackendRequestAuditQuery,
  QueryValueBackendRequestEventQuery: QueryValueBackendRequestEventQuery,
  QueryValueBackendRequestFormula: QueryValueBackendRequestFormula,
  QueryValueBackendRequestLogQuery: QueryValueBackendRequestLogQuery,
  QueryValueBackendRequestNetworkQuery: QueryValueBackendRequestNetworkQuery,
  QueryValueBackendRequestProfileMetricsQuery:
    QueryValueBackendRequestProfileMetricsQuery,
  QueryValueBackendRequestQ: QueryValueBackendRequestQ,
  QueryValueBackendRequestRumQuery: QueryValueBackendRequestRumQuery,
  QueryValueBackendRequestSecurityQuery: QueryValueBackendRequestSecurityQuery,
  QueryValueWidgetComparison: QueryValueWidgetComparison,
  QueryValueWidgetDefinition: QueryValueWidgetDefinition,
  QueryValueWidgetRequest: QueryValueWidgetRequest,
  RangeFormattingRule: RangeFormattingRule,
  RelationalDataQuery: RelationalDataQuery,
  RequestStyle: RequestStyle,
  RetentionCohortCriteria: RetentionCohortCriteria,
  RetentionCohortCriteriaTimeInterval: RetentionCohortCriteriaTimeInterval,
  RetentionCompute: RetentionCompute,
  RetentionCurveRequest: RetentionCurveRequest,
  RetentionCurveStyle: RetentionCurveStyle,
  RetentionCurveWidgetDefinition: RetentionCurveWidgetDefinition,
  RetentionCurveWidgetRequest: RetentionCurveWidgetRequest,
  RetentionFilters: RetentionFilters,
  RetentionGridRequest: RetentionGridRequest,
  RetentionGroupBy: RetentionGroupBy,
  RetentionGroupByItem: RetentionGroupByItem,
  RetentionGroupByItemSort: RetentionGroupByItemSort,
  RetentionGroupBySort: RetentionGroupBySort,
  RetentionQuery: RetentionQuery,
  RetentionQuerySampling: RetentionQuerySampling,
  RetentionReturnCriteria: RetentionReturnCriteria,
  RetentionReturnCriteriaTimeInterval: RetentionReturnCriteriaTimeInterval,
  RetentionSearch: RetentionSearch,
  RetentionSearchCohortCriteria: RetentionSearchCohortCriteria,
  RetentionSearchCohortCriteriaTimeInterval:
    RetentionSearchCohortCriteriaTimeInterval,
  RetentionSearchFilters: RetentionSearchFilters,
  RetentionSearchReturnCriteria: RetentionSearchReturnCriteria,
  RetentionSearchReturnCriteriaTimeInterval:
    RetentionSearchReturnCriteriaTimeInterval,
  ReturnPeriodScope: ReturnPeriodScope,
  ReturnPeriodScopeTarget: ReturnPeriodScopeTarget,
  RumCohortQuery: RumCohortQuery,
  RumFunnelStep: RumFunnelStep,
  RumSankeyRequest: RumSankeyRequest,
  RumSourceSankeyQuery: RumSourceSankeyQuery,
  RumSourceSankeyQueryJoinKeys: RumSourceSankeyQueryJoinKeys,
  RumSourceSankeyQuerySampling: RumSourceSankeyQuerySampling,
  RumStreamQuery: RumStreamQuery,
  RumTargetSankeyQuery: RumTargetSankeyQuery,
  RumTargetSankeyQueryJoinKeys: RumTargetSankeyQueryJoinKeys,
  RumTargetSankeyQuerySampling: RumTargetSankeyQuerySampling,
  RunWorkflowExecutionInput: RunWorkflowExecutionInput,
  RunWorkflowWidgetDefinition: RunWorkflowWidgetDefinition,
  RunWorkflowWidgetInput: RunWorkflowWidgetInput,
  SLOListWidgetDefinition: SLOListWidgetDefinition,
  SLOListWidgetQuery: SLOListWidgetQuery,
  SLOListWidgetRequest: SLOListWidgetRequest,
  SLOWidgetDefinition: SLOWidgetDefinition,
  SankeyJoinKeys: SankeyJoinKeys,
  SankeyNetworkQuery: SankeyNetworkQuery,
  SankeyNetworkQueryCompute: SankeyNetworkQueryCompute,
  SankeyNetworkQuerySort: SankeyNetworkQuerySort,
  SankeyNetworkRequest: SankeyNetworkRequest,
  SankeyRumQuery: SankeyRumQuery,
  SankeyRumRequest: SankeyRumRequest,
  SankeyWidgetDefinition: SankeyWidgetDefinition,
  ScalarFormulaRequest: ScalarFormulaRequest,
  ScalarFormulaSort: ScalarFormulaSort,
  ScatterPlotLegendTypeAutomatic: ScatterPlotLegendTypeAutomatic,
  ScatterPlotRequest: ScatterPlotRequest,
  ScatterPlotWidgetDefinition: ScatterPlotWidgetDefinition,
  ScatterPlotWidgetDefinitionRequests: ScatterPlotWidgetDefinitionRequests,
  ScatterplotBackendAxisRequest: ScatterplotBackendAxisRequest,
  ScatterplotBackendTableRequestDataProjection:
    ScatterplotBackendTableRequestDataProjection,
  ScatterplotBackendTableRequestFormula: ScatterplotBackendTableRequestFormula,
  ScatterplotFormula: ScatterplotFormula,
  ScatterplotProjection: ScatterplotProjection,
  ScatterplotProjectionDimensionsItem: ScatterplotProjectionDimensionsItem,
  ScatterplotRequestsTable: ScatterplotRequestsTable,
  ScatterplotRequestsVariant1: ScatterplotRequestsVariant1,
  ScatterplotTableRequest: ScatterplotTableRequest,
  ScatterplotWidgetFormula: ScatterplotWidgetFormula,
  SegmentQueryRef: SegmentQueryRef,
  ServiceMapQuery: ServiceMapQuery,
  ServiceMapTopologyRequest: ServiceMapTopologyRequest,
  ServiceMapWidgetDefinition: ServiceMapWidgetDefinition,
  ServiceSummaryWidgetDefinition: ServiceSummaryWidgetDefinition,
  SloListQuery: SloListQuery,
  SloListQueryRollup: SloListQueryRollup,
  SloListRequest: SloListRequest,
  SortPair: SortPair,
  SplitConfig: SplitConfig,
  SplitConfigSort: SplitConfigSort,
  SplitConfigSortCompute: SplitConfigSortCompute,
  SplitDimension: SplitDimension,
  SplitGraphWidgetDefinition: SplitGraphWidgetDefinition,
  SplitSort: SplitSort,
  SplitSortCompute: SplitSortCompute,
  SplitVectorEntryItem: SplitVectorEntryItem,
  SplitVectorTagFilter: SplitVectorTagFilter,
  StandardDashboardBackendWidget: StandardDashboardBackendWidget,
  StyledMetricRequest: StyledMetricRequest,
  StyledMetricsHistogramRequest: StyledMetricsHistogramRequest,
  StyledProcessRequest: StyledProcessRequest,
  SunburstKnownLegendInline: SunburstKnownLegendInline,
  SunburstKnownLegendNone: SunburstKnownLegendNone,
  SunburstKnownLegendTable: SunburstKnownLegendTable,
  SunburstLegendAutomatic: SunburstLegendAutomatic,
  SunburstWidgetDefinition: SunburstWidgetDefinition,
  SunburstWidgetLegendInlineAutomatic: SunburstWidgetLegendInlineAutomatic,
  SunburstWidgetLegendTable: SunburstWidgetLegendTable,
  SunburstWidgetRequest: SunburstWidgetRequest,
  TableFormulaFormula: TableFormulaFormula,
  TableFormulaVariant2: TableFormulaVariant2,
  TableTrendCellDisplayModeOptions: TableTrendCellDisplayModeOptions,
  TableWidgetDefinition: TableWidgetDefinition,
  TableWidgetRequest: TableWidgetRequest,
  TableWidgetTextFormatMatch: TableWidgetTextFormatMatch,
  TableWidgetTextFormatReplaceAll: TableWidgetTextFormatReplaceAll,
  TableWidgetTextFormatReplaceSubstring: TableWidgetTextFormatReplaceSubstring,
  TableWidgetTextFormatRule: TableWidgetTextFormatRule,
  TextFormatReplaceAll: TextFormatReplaceAll,
  TextFormatReplaceSubstring: TextFormatReplaceSubstring,
  TextFormattingRule: TextFormattingRule,
  TextMatchContains: TextMatchContains,
  TextMatchDoesNotContain: TextMatchDoesNotContain,
  TextMatchEndsWith: TextMatchEndsWith,
  TextMatchIs: TextMatchIs,
  TextMatchIsNot: TextMatchIsNot,
  TextMatchStartsWith: TextMatchStartsWith,
  TextReplacementRule: TextReplacementRule,
  ThresholdFormattingRule: ThresholdFormattingRule,
  TimeseriesBackground: TimeseriesBackground,
  TimeseriesFormulaRequest: TimeseriesFormulaRequest,
  TimeseriesRequestStyle: TimeseriesRequestStyle,
  TimeseriesWidgetApmRequest: TimeseriesWidgetApmRequest,
  TimeseriesWidgetAuditRequest: TimeseriesWidgetAuditRequest,
  TimeseriesWidgetDefinition: TimeseriesWidgetDefinition,
  TimeseriesWidgetEventRequest: TimeseriesWidgetEventRequest,
  TimeseriesWidgetExpressionAlias: TimeseriesWidgetExpressionAlias,
  TimeseriesWidgetFormulaRequest: TimeseriesWidgetFormulaRequest,
  TimeseriesWidgetLogRequest: TimeseriesWidgetLogRequest,
  TimeseriesWidgetMetricRequest: TimeseriesWidgetMetricRequest,
  TimeseriesWidgetNetworkRequest: TimeseriesWidgetNetworkRequest,
  TimeseriesWidgetProcessRequest: TimeseriesWidgetProcessRequest,
  TimeseriesWidgetProfilingMetricsRequest:
    TimeseriesWidgetProfilingMetricsRequest,
  TimeseriesWidgetRumRequest: TimeseriesWidgetRumRequest,
  TimeseriesWidgetSecurityRequest: TimeseriesWidgetSecurityRequest,
  TimeseriesXAxis: TimeseriesXAxis,
  TimeseriesXAxisDateFormat: TimeseriesXAxisDateFormat,
  ToplistBackendRequestApmQuery: ToplistBackendRequestApmQuery,
  ToplistBackendRequestAuditQuery: ToplistBackendRequestAuditQuery,
  ToplistBackendRequestEventQuery: ToplistBackendRequestEventQuery,
  ToplistBackendRequestLogQuery: ToplistBackendRequestLogQuery,
  ToplistBackendRequestNetworkQuery: ToplistBackendRequestNetworkQuery,
  ToplistBackendRequestProcessQuery: ToplistBackendRequestProcessQuery,
  ToplistBackendRequestProfileMetricsQuery:
    ToplistBackendRequestProfileMetricsQuery,
  ToplistBackendRequestQ: ToplistBackendRequestQ,
  ToplistBackendRequestRumQuery: ToplistBackendRequestRumQuery,
  ToplistBackendRequestSecurityQuery: ToplistBackendRequestSecurityQuery,
  ToplistWidgetDefinition: ToplistWidgetDefinition,
  ToplistWidgetFlat: ToplistWidgetFlat,
  ToplistWidgetRequest: ToplistWidgetRequest,
  ToplistWidgetStacked: ToplistWidgetStacked,
  ToplistWidgetStyle: ToplistWidgetStyle,
  TopologyMapDataObservabilityLineageQuery:
    TopologyMapDataObservabilityLineageQuery,
  TopologyMapInlineData: TopologyMapInlineData,
  TopologyMapInlineEdgeColumn: TopologyMapInlineEdgeColumn,
  TopologyMapInlineEdgesData: TopologyMapInlineEdgesData,
  TopologyMapInlineNodeIdColumn: TopologyMapInlineNodeIdColumn,
  TopologyMapInlineNodeStringColumn: TopologyMapInlineNodeStringColumn,
  TopologyMapInlineNodeValueColumn: TopologyMapInlineNodeValueColumn,
  TopologyMapInlineNodeValueColumnMeta: TopologyMapInlineNodeValueColumnMeta,
  TopologyMapInlineNodesData: TopologyMapInlineNodesData,
  TopologyMapLayout: TopologyMapLayout,
  TopologyMapNetworkPathQuery: TopologyMapNetworkPathQuery,
  TopologyMapNetworkPathQueryTestIdsItem:
    TopologyMapNetworkPathQueryTestIdsItem,
  TopologyMapWidgetDefinition: TopologyMapWidgetDefinition,
  TopologyMapWidgetDefinitionCustom: TopologyMapWidgetDefinitionCustom,
  TopologyMapWidgetDefinitionDataStreams:
    TopologyMapWidgetDefinitionDataStreams,
  TopologyMapWidgetDefinitionServiceMap: TopologyMapWidgetDefinitionServiceMap,
  TopologyQueryDataStreams: TopologyQueryDataStreams,
  TopologyQueryServiceMap: TopologyQueryServiceMap,
  TopologyRequestCustom: TopologyRequestCustom,
  TopologyRequestCustomProjection: TopologyRequestCustomProjection,
  TopologyRequestCustomProjectionDimension:
    TopologyRequestCustomProjectionDimension,
  TopologyRequestDataStreams: TopologyRequestDataStreams,
  TopologyRequestServiceMap: TopologyRequestServiceMap,
  TraceStreamQuery: TraceStreamQuery,
  TreeMapWidgetDefinition: TreeMapWidgetDefinition,
  TreeMapWidgetRequest: TreeMapWidgetRequest,
  TreemapBackendRequestFormula: TreemapBackendRequestFormula,
  TreemapBackendRequestQ: TreemapBackendRequestQ,
  TreemapRequestStyle: TreemapRequestStyle,
  UserDefinedLink: UserDefinedLink,
  UserJourneyFormulaCompute: UserJourneyFormulaCompute,
  UserJourneyFormulaGroupBy: UserJourneyFormulaGroupBy,
  UserJourneyFunnelQuery: UserJourneyFunnelQuery,
  UserJourneyFunnelQueryCompute: UserJourneyFunnelQueryCompute,
  UserJourneyFunnelQuerySampling: UserJourneyFunnelQuerySampling,
  UserJourneyFunnelRequest: UserJourneyFunnelRequest,
  UserJourneyGroupBy: UserJourneyGroupBy,
  UserJourneyJoinKeys: UserJourneyJoinKeys,
  UserJourneySearch: UserJourneySearch,
  UserJourneySearchFilters: UserJourneySearchFilters,
  UserJourneySearchGraphFilter: UserJourneySearchGraphFilter,
  UserJourneySearchTarget: UserJourneySearchTarget,
  Widget: Widget,
  WidgetAxis: WidgetAxis,
  WidgetConditionalFormat: WidgetConditionalFormat,
  WidgetDisplayStyle: WidgetDisplayStyle,
  WidgetDisplayStyleDisplayFlat: WidgetDisplayStyleDisplayFlat,
  WidgetDisplayStyleDisplayStacked: WidgetDisplayStyleDisplayStacked,
  WidgetEvent: WidgetEvent,
  WidgetFieldSort: WidgetFieldSort,
  WidgetFormula: WidgetFormula,
  WidgetFormulaCellDisplayModeOptions: WidgetFormulaCellDisplayModeOptions,
  WidgetFormulaLimit: WidgetFormulaLimit,
  WidgetFormulaSort: WidgetFormulaSort,
  WidgetFormulaStyle: WidgetFormulaStyle,
  WidgetGroupSort: WidgetGroupSort,
  WidgetLayout: WidgetLayout,
  WidgetLegacyLiveSpan: WidgetLegacyLiveSpan,
  WidgetMarker: WidgetMarker,
  WidgetNewFixedSpan: WidgetNewFixedSpan,
  WidgetNewLiveSpan: WidgetNewLiveSpan,
  WidgetNumberFormat: WidgetNumberFormat,
  WidgetRequestStyle: WidgetRequestStyle,
  WidgetSortBy: WidgetSortBy,
  WidgetStyle: WidgetStyle,
  WidgetTimeFixed: WidgetTimeFixed,
  WidgetTimeLive: WidgetTimeLive,
  WidgetTimeLiveSpan: WidgetTimeLiveSpan,
  WidgetTimeVariant3: WidgetTimeVariant3,
  WidgetTimeVariant5: WidgetTimeVariant5,
  WildcardBackendWidget: WildcardBackendWidget,
  WildcardWidgetDefinition: WildcardWidgetDefinition,
  WildcardWidgetDefinitionSpecification: WildcardWidgetDefinitionSpecification,
  WildcardWidgetSpecification: WildcardWidgetSpecification,
};

const oneOfMap: { [index: string]: string[] } = {
  AllListRequestVariants: [
    "ListStreamRequest",
    "CompositeStreamRequest",
    "DatasetListRequest",
    "InfrastructureListRequest",
  ],
  AppBuilderInputValueValue: ["string", "number", "boolean"],
  AxisBound: ["string", "number"],
  BackendDistributionYAxisMax: ["string", "number"],
  BackendDistributionYAxisMin: ["string", "number"],
  BarChartBackendRequest: ["FormattedScalarFormulaRequest"],
  BarChartWidgetDisplay: ["BarChartWidgetStacked", "BarChartWidgetFlat"],
  BaseProductAnalyticsQuery: [
    "ProductAnalyticsEventQuery",
    "ProductAnalyticsEventOccurrenceQuery",
  ],
  CalendarInterval: [
    "CalendarIntervalDay",
    "CalendarIntervalWeek",
    "CalendarIntervalMonth",
    "CalendarIntervalYear",
  ],
  CellScopeCohortTarget: [
    "CellScopeCohortTargetIndex",
    "CellScopeCohortTargetAggregation",
  ],
  ChangeBackendRequest: [
    "ChangeBackendRequestFormula",
    "ChangeBackendRequestQ",
  ],
  ChangeDuration: ["ChangeDurationCustomTimeframe", "ChangeDurationType"],
  CohortQuery: ["RumCohortQuery", "ProductAnalyticsCohortQuery"],
  CohortScopeTarget: ["CohortScopeTargetIndex", "CohortScopeTargetAggregation"],
  CohortWidgetDefinitionRequest: [
    "CohortRequest",
    "BackendRetentionGridRequest",
  ],
  CompositeSourceBaseQuery: [
    "FormulaAndFunctionMetricQueryDefinition",
    "CompositeEventsPlatformQueryDefinition",
  ],
  CompositeSourceSubQuery: [
    "CompositeEventsPlatformSubQueryDefinition",
    "CompositeReferentialDataQuery",
    "CompositeAudienceFiltersQuery",
  ],
  ComputationScope: ["CohortScope", "ReturnPeriodScope", "CellScope"],
  ConditionalFormats: [
    "Array<ThresholdFormattingRule>",
    "[RangeFormattingRule]",
  ],
  ContainerView: ["OrchestrationView", "ContainerViewEnum"],
  CustomTopologyMapInlineNodeColumn: [
    "CustomTopologyMapInlineNodeIdColumn",
    "CustomTopologyMapInlineNodeStringColumn",
    "CustomTopologyMapInlineNodeValueColumn",
  ],
  CustomTopologyMapNodeDimension: [
    "CustomTopologyMapNodeDimensionEnum",
    "string",
  ],
  DashboardBackendWidget: [
    "StandardDashboardBackendWidget",
    "WildcardBackendWidget",
  ],
  DashboardBackendWidgetDefinition: [
    "AlertGraphWidgetDefinition",
    "AlertValueWidgetDefinition",
    "BarChartWidgetDefinition",
    "ChangeWidgetDefinition",
    "CheckStatusWidgetDefinition",
    "CohortWidgetDefinition",
    "DistributionWidgetDefinition",
    "EmbeddedAppWidgetDefinition",
    "EventStreamWidgetDefinition",
    "EventTimelineWidgetDefinition",
    "FreeTextWidgetDefinition",
    "FunnelWidgetDefinition",
    "GeomapWidgetDefinition",
    "GroupWidgetDefinition",
    "HeatgridWidgetDefinition",
    "HeatMapWidgetDefinition",
    "HostMapWidgetDefinition",
    "IFrameWidgetDefinition",
    "ImageWidgetDefinition",
    "JourneyMapWidgetDefinition",
    "ListStreamWidgetDefinition",
    "LogStreamWidgetDefinition",
    "MonitorSummaryWidgetDefinition",
    "NoteWidgetDefinition",
    "PointPlotWidgetDefinition",
    "PowerpackWidgetDefinition",
    "TableWidgetDefinition",
    "QueryValueWidgetDefinition",
    "RetentionCurveWidgetDefinition",
    "RunWorkflowWidgetDefinition",
    "SankeyWidgetDefinition",
    "ScatterPlotWidgetDefinition",
    "ServiceMapWidgetDefinition",
    "SLOWidgetDefinition",
    "SLOListWidgetDefinition",
    "SplitGraphWidgetDefinition",
    "SunburstWidgetDefinition",
    "TimeseriesWidgetDefinition",
    "ToplistWidgetDefinition",
    "TopologyMapWidgetDefinition",
    "ServiceSummaryWidgetDefinition",
    "TreeMapWidgetDefinition",
  ],
  DashboardDefaultTimeframeSetting: [
    "DashboardLiveTimeframe",
    "DashboardFixedTimeframe",
  ],
  DataProjectionQuery: [
    "AggregateAugmentedQuery",
    "EventsPlatformDataProjectionQueryDefinition",
    "DatasetListQuery",
  ],
  DatasetAggregation: ["DatasetAggregationNone", "EventsAggregator"],
  DatasetListRequestQuery: ["DatasetListQuery", "RelationalDataQuery"],
  DatasetSortAggregation: ["DatasetSortAggregationEnum", "EventsAggregator"],
  DistributionBackendRequest: [
    "DistributionBackendRequestFormula",
    "StyledMetricRequest",
    "DistributionBackendRequestLogQuery",
    "DistributionBackendRequestApmQuery",
    "DistributionBackendRequestNetworkQuery",
    "DistributionBackendRequestRumQuery",
    "DistributionBackendRequestSecurityQuery",
    "DistributionBackendRequestEventQuery",
    "DistributionBackendRequestProfileMetricsQuery",
    "DistributionBackendRequestAuditQuery",
    "DistributionBackendRequestApmStatsQuery",
    "StyledProcessRequest",
    "StyledMetricsHistogramRequest",
    "DistributionBackendRequestHistogram",
    "DistributionBackendRequestHistogram2",
    "DistributionBackendRequestHistogram3",
  ],
  DistributionWidgetHistogramRequestQuery: [
    "FormulaAndFunctionMetricQueryDefinition",
    "FormulaAndFunctionEventQueryDefinition",
    "FormulaAndFunctionApmResourceStatsQueryDefinition",
    "FormulaAndFunctionApmMetricsQueryDefinition",
  ],
  EmbeddedAppWidgetDefinition: [
    "EmbeddedAppWidgetDefinitionAppId",
    "EmbeddedAppWidgetDefinitionTemplateId",
  ],
  EventsAggregation: ["EventsAggregationValue", "string"],
  EventsAggregator: ["EventsAggregatorEnum", "string"],
  FlatSortBy: ["FlatSortByValue", "FlatSortByLabel"],
  FormulaAndFunctionEventQueryGroupByConfig: [
    "Array<FormulaAndFunctionEventQueryGroupBy>",
    "FormulaAndFunctionEventQueryGroupByFields",
  ],
  FormulaAndFunctionQueryDefinition: [
    "FormulaAndFunctionMetricQueryDefinition",
    "FormulaAndFunctionEventQueryDefinition",
    "FormulaAndFunctionProcessQueryDefinition",
    "FormulaApmDependencyStatsQuery",
    "FormulaApmResourceStatsQuery",
    "FormulaApmMetricsQuery",
    "FormulaIncidentsQuery",
    "FormulaSloQuery",
    "FormulaCaseQuery",
    "FormulaGraphQuery",
    "FormulaUserJourneyQuery",
    "FormulaDoraQuery",
    "FormulaChangeTrackingQuery",
    "FormulaDetectionRulesQuery",
    "AggregateFilteredQuery",
    "AggregateAugmentedQuery",
    "AggregateSegmentQuery",
    "FormulaDatasetQuery",
    "FormulaManagedResourceQuery",
    "FormulaReferenceTableQuery",
    "FormulaRetentionQuery",
    "FormulaDataQualityMetricsQuery",
    "FormulaProductAnalyticsExtendedQuery",
  ],
  FormulaApmStatsQuery: [
    "FormulaApmDependencyStatsQuery",
    "FormulaApmResourceStatsQuery",
  ],
  FormulaUserJourneyQuerySearch: ["GraphQuerySearch", "UserJourneySearch"],
  FunnelWidgetDefinitionRequestsItem: [
    "LegacyFunnelRequest",
    "UserJourneyFunnelRequest",
  ],
  GeomapBackendPointsRequest: [
    "GeomapBackendPointsRequestVariant1",
    "GeomapBackendPointsRequestVariant2",
    "GeomapBackendPointsRequestVariant3",
    "GeomapBackendPointsRequestNetworkDevicesGeomap",
    "GeomapBackendPointsRequestDataProjection",
  ],
  GeomapBackendRegionsRequest: [
    "GeomapBackendRegionsRequestFormula",
    "GeomapBackendRegionsRequestQ",
    "GeomapBackendRegionsRequestLogQuery",
    "GeomapBackendRegionsRequestApmQuery",
    "GeomapBackendRegionsRequestNetworkQuery",
    "GeomapBackendRegionsRequestRumQuery",
    "GeomapBackendRegionsRequestSecurityQuery",
    "GeomapBackendRegionsRequestEventQuery",
    "GeomapBackendRegionsRequestProfileMetricsQuery",
    "GeomapBackendRegionsRequestAuditQuery",
  ],
  GeomapBackendRequest: [
    "GeomapBackendRegionsRequest",
    "GeomapBackendPointsRequest",
  ],
  GeomapView: ["GeomapViewFocus", "GeomapViewCustomExtent"],
  GraphTarget: ["GraphTargetNode", "GraphTargetPath"],
  HeatgridColor: ["string", "[string, string]"],
  HeatgridColorConfig: ["HeatgridGradientConfig", "HeatgridDiscreteConfig"],
  HeatgridDiscreteConfig: [
    "HeatgridDiscreteConfigDiscrete",
    "HeatgridDiscreteConfigDiscrete2",
  ],
  HeatgridGradientConfig: [
    "HeatgridGradientConfigGradient",
    "HeatgridGradientConfigGradient2",
  ],
  HeatgridSortBy: ["HeatgridSortByValue", "HeatgridSortByLabel"],
  HeatgridTextFormatReplace: [
    "HeatgridTextFormatReplaceAll",
    "HeatgridTextFormatReplaceSubstring",
  ],
  HeatmapBackendRequest: [
    "StyledMetricRequest",
    "HeatmapBackendRequestFormula",
    "StyledProcessRequest",
    "StyledMetricsHistogramRequest",
  ],
  HistogramRequest: [
    "MetricsHistogramRequest",
    "ApmStatsHistogramRequest",
    "ApmMetricsHistogramRequest",
    "EventsHistogramRequest",
  ],
  HostMapWidgetDefinitionRequests: [
    "MetricHostmapRequests",
    "HostmapInfrastructureRequest",
    "HostmapDataProjectionRequest",
  ],
  Hour: ["Hour12Format", "Hour24Format"],
  ImageWidgetDefinitionSizing: ["number", "ImageSizing"],
  LegacyFunnelQuery: [
    "LegacyProductAnalyticsFunnelQuery",
    "LegacyRumFunnelQuery",
  ],
  LegacyLiveSpan: ["TimeSpan", "LegacyLiveSpanEnum"],
  ListCompositeQuery: [
    "ListFilteredQuery",
    "ListAugmentedQuery",
    "ListSegmentQuery",
  ],
  ListStreamColumnWidth: ["number", "ListStreamColumnDefaultWidthLiteral"],
  ListStreamQuery: [
    "EventsPlatformListStreamQuery",
    "LogsStreamQuery",
    "LogsPatternStreamQuery",
    "LogsTransactionStreamQuery",
    "AuditStreamQuery",
    "TraceStreamQuery",
    "IndexedListStreamQuery",
    "EventStreamQuery",
    "PatternListStreamQuery",
    "RumStreamQuery",
    "BasicListStreamQuery",
    "ApmRecommendationsStreamQuery",
    "DoraListStreamQuery",
  ],
  ListStreamRequest: ["ListStreamWidgetRequest", "IssueStreamRequest"],
  NumberFormatUnit: ["NumberFormatUnitCanonical", "NumberFormatUnitCustom"],
  Precision: ["number", "PrecisionEnum"],
  QueryTableBackendRequest: [
    "QueryTableBackendRequestQ",
    "QueryTableBackendRequestLogQuery",
    "QueryTableBackendRequestApmQuery",
    "QueryTableBackendRequestNetworkQuery",
    "QueryTableBackendRequestRumQuery",
    "QueryTableBackendRequestSecurityQuery",
    "QueryTableBackendRequestEventQuery",
    "QueryTableBackendRequestProfileMetricsQuery",
    "QueryTableBackendRequestAuditQuery",
    "QueryTableBackendRequestApmStatsQuery",
    "QueryTableBackendRequestTableFormula",
  ],
  QueryValueBackendRequest: [
    "QueryValueBackendRequestFormula",
    "QueryValueBackendRequestQ",
    "QueryValueBackendRequestLogQuery",
    "QueryValueBackendRequestApmQuery",
    "QueryValueBackendRequestNetworkQuery",
    "QueryValueBackendRequestRumQuery",
    "QueryValueBackendRequestSecurityQuery",
    "QueryValueBackendRequestEventQuery",
    "QueryValueBackendRequestProfileMetricsQuery",
    "QueryValueBackendRequestAuditQuery",
  ],
  RetentionQueryComputationScope: ["CohortScope", "ReturnPeriodScope"],
  RetentionSearchCohortCriteriaTimeIntervalValue: [
    "CalendarIntervalDay",
    "CalendarIntervalWeek",
    "CalendarIntervalMonth",
  ],
  RumSankeyQuery: ["RumSourceSankeyQuery", "RumTargetSankeyQuery"],
  SankeyRequest: ["NetworkSankeyRequest", "RumSankeyRequest"],
  SankeyWidgetRequest: ["SankeyRumRequest", "SankeyNetworkRequest"],
  ScalarFormulaOrderBy: ["FormulaOrderByGroup", "FormulaOrderByFormulaIndex"],
  ScatterPlotLegendType: [
    "ScatterPlotLegendTypeAutomatic",
    "SunburstKnownLegendNone",
  ],
  ScatterplotBackendTableRequest: [
    "MetricRequest",
    "ScatterplotBackendTableRequestFormula",
    "ScatterplotBackendTableRequestDataProjection",
  ],
  ScatterplotProjectionDimensionsItemDimension: [
    "ScatterplotProjectionDimensionsItemDimensionGroup",
    "ScatterPlotDimension",
  ],
  ScatterplotRequests: [
    "ScatterplotRequestsVariant1",
    "ScatterplotRequestsTable",
  ],
  SloMeasure: ["SloMeasureEnum", "SloMeasureEvents", "SloMeasureMinutes"],
  SplitGraphSourceWidgetDefinition: [
    "BarChartWidgetDefinition",
    "ChangeWidgetDefinition",
    "GeomapWidgetDefinition",
    "QueryValueWidgetDefinition",
    "ScatterPlotWidgetDefinition",
    "SunburstWidgetDefinition",
    "TableWidgetDefinition",
    "TimeseriesWidgetDefinition",
    "ToplistWidgetDefinition",
    "TreeMapWidgetDefinition",
  ],
  SplitGraphWidgetDefinitionSourceWidgetDefinition: [
    "BarChartWidgetDefinition",
    "ChangeWidgetDefinition",
    "DistributionWidgetDefinition",
    "GeomapWidgetDefinition",
    "HeatgridWidgetDefinition",
    "TableWidgetDefinition",
    "QueryValueWidgetDefinition",
    "ScatterPlotWidgetDefinition",
    "SunburstWidgetDefinition",
    "TimeseriesWidgetDefinition",
    "ToplistWidgetDefinition",
    "TreeMapWidgetDefinition",
    "WildcardWidgetDefinition",
  ],
  SunburstBackendRequest: ["TreemapBackendRequestFormula"],
  SunburstKnownLegend: [
    "SunburstKnownLegendTable",
    "SunburstKnownLegendInline",
    "SunburstKnownLegendNone",
  ],
  SunburstLegend: ["SunburstLegendAutomatic", "SunburstKnownLegend"],
  SunburstWidgetLegend: [
    "SunburstWidgetLegendTable",
    "SunburstWidgetLegendInlineAutomatic",
  ],
  TableFormula: ["TableFormulaFormula", "TableFormulaVariant2"],
  TableWidgetTextFormatReplace: [
    "TableWidgetTextFormatReplaceAll",
    "TableWidgetTextFormatReplaceSubstring",
  ],
  TabularDataRequest: [
    "AllListRequestVariants",
    "ScalarFormulaRequest",
    "TimeseriesFormulaRequest",
    "HistogramRequest",
  ],
  TextFormatReplace: ["TextFormatReplaceSubstring", "TextFormatReplaceAll"],
  TextMatch: [
    "TextMatchIs",
    "TextMatchIsNot",
    "TextMatchContains",
    "TextMatchDoesNotContain",
    "TextMatchStartsWith",
    "TextMatchEndsWith",
  ],
  ThresholdPaletteWithCustom: [
    "ThresholdPalette",
    "ThresholdPaletteWithCustomEnum",
  ],
  TimeseriesWidgetRequest: [
    "TimeseriesWidgetMetricRequest",
    "TimeseriesWidgetFormulaRequest",
    "TimeseriesWidgetLogRequest",
    "TimeseriesWidgetApmRequest",
    "TimeseriesWidgetNetworkRequest",
    "TimeseriesWidgetRumRequest",
    "TimeseriesWidgetSecurityRequest",
    "TimeseriesWidgetEventRequest",
    "TimeseriesWidgetProfilingMetricsRequest",
    "TimeseriesWidgetAuditRequest",
    "TimeseriesWidgetProcessRequest",
  ],
  ToplistBackendRequest: [
    "FormattedScalarFormulaRequest",
    "ToplistBackendRequestQ",
    "ToplistBackendRequestLogQuery",
    "ToplistBackendRequestApmQuery",
    "ToplistBackendRequestNetworkQuery",
    "ToplistBackendRequestRumQuery",
    "ToplistBackendRequestSecurityQuery",
    "ToplistBackendRequestEventQuery",
    "ToplistBackendRequestProfileMetricsQuery",
    "ToplistBackendRequestAuditQuery",
    "ToplistBackendRequestProcessQuery",
  ],
  ToplistWidgetDisplay: ["ToplistWidgetStacked", "ToplistWidgetFlat"],
  TopologyMapInlineNodeColumn: [
    "TopologyMapInlineNodeIdColumn",
    "TopologyMapInlineNodeStringColumn",
    "TopologyMapInlineNodeValueColumn",
  ],
  TopologyMapWidgetDefinitionRequests: [
    "[ServiceMapTopologyRequest]",
    "[DataStreamsTopologyRequest]",
    "[NetworkPathTopologyRequest]",
    "[DataObservabilityLineageTopologyRequest]",
    "Array<CustomTopologyMapTileDefRequest>",
  ],
  TreemapBackendRequest: [
    "TreemapBackendRequestFormula",
    "TreemapBackendRequestQ",
  ],
  WidgetCustomLink: ["ContextMenuLink", "UserDefinedLink"],
  WidgetDefinition: [
    "AlertGraphWidgetDefinition",
    "AlertValueWidgetDefinition",
    "BarChartWidgetDefinition",
    "ChangeWidgetDefinition",
    "CheckStatusWidgetDefinition",
    "CohortWidgetDefinition",
    "DistributionWidgetDefinition",
    "EmbeddedAppWidgetDefinition",
    "EventStreamWidgetDefinition",
    "EventTimelineWidgetDefinition",
    "FreeTextWidgetDefinition",
    "FunnelWidgetDefinition",
    "ProductAnalyticsFunnelWidgetDefinition",
    "GeomapWidgetDefinition",
    "GroupWidgetDefinition",
    "HeatgridWidgetDefinition",
    "HeatMapWidgetDefinition",
    "HostMapWidgetDefinition",
    "IFrameWidgetDefinition",
    "ImageWidgetDefinition",
    "JourneyMapWidgetDefinition",
    "ListStreamWidgetDefinition",
    "LogStreamWidgetDefinition",
    "MonitorSummaryWidgetDefinition",
    "NoteWidgetDefinition",
    "PowerpackWidgetDefinition",
    "PointPlotWidgetDefinition",
    "QueryValueWidgetDefinition",
    "RetentionCurveWidgetDefinition",
    "RunWorkflowWidgetDefinition",
    "SLOListWidgetDefinition",
    "SLOWidgetDefinition",
    "ScatterPlotWidgetDefinition",
    "SankeyWidgetDefinition",
    "ServiceMapWidgetDefinition",
    "ServiceSummaryWidgetDefinition",
    "SplitGraphWidgetDefinition",
    "SunburstWidgetDefinition",
    "TableWidgetDefinition",
    "TimeseriesWidgetDefinition",
    "ToplistWidgetDefinition",
    "TopologyMapWidgetDefinition",
    "TreeMapWidgetDefinition",
    "WildcardWidgetDefinition",
  ],
  WidgetDisplayStyleDisplay: [
    "WidgetDisplayStyleDisplayStacked",
    "WidgetDisplayStyleDisplayFlat",
  ],
  WidgetSortOrderBy: ["WidgetFormulaSort", "WidgetGroupSort"],
  WidgetTime: [
    "WidgetTimeFixed",
    "WidgetTimeLive",
    "WidgetTimeVariant3",
    "WidgetTimeLiveSpan",
    "WidgetTimeVariant5",
  ],
  WildcardTileDefRequest: ["TabularDataRequest"],
  WildcardWidgetRequest: [
    "TreeMapWidgetRequest",
    "TimeseriesWidgetRequest",
    "ListStreamWidgetRequest",
    "DistributionWidgetRequest",
  ],
};

export class ObjectSerializer {
  public static serialize(data: any, type: string, format: string): any {
    if (data == undefined || type == "any") {
      return data;
    } else if (data instanceof UnparsedObject) {
      return data._data;
    } else if (
      primitives.includes(type.toLowerCase()) &&
      typeof data == type.toLowerCase()
    ) {
      return data;
    } else if (type == "number" && typeof data == "bigint") {
      return data;
    } else if (type.startsWith(ARRAY_PREFIX)) {
      if (!Array.isArray(data)) {
        throw new TypeError(`mismatch types '${data}' and '${type}'`);
      }
      // Array<Type> => Type
      const subType: string = type.substring(
        ARRAY_PREFIX.length,
        type.length - 1
      );
      const transformedData: any[] = [];
      for (const element of data) {
        transformedData.push(
          ObjectSerializer.serialize(element, subType, format)
        );
      }
      return transformedData;
    } else if (type.startsWith(TUPLE_PREFIX)) {
      // We only support homegeneus tuples
      const subType: string = type
        .substring(TUPLE_PREFIX.length, type.length - 1)
        .split(", ")[0];
      const transformedData: any[] = [];
      for (const element of data) {
        transformedData.push(
          ObjectSerializer.serialize(element, subType, format)
        );
      }
      return transformedData;
    } else if (type.startsWith(MAP_PREFIX)) {
      // { [key: string]: Type; } => Type
      const subType: string = type.substring(
        MAP_PREFIX.length,
        type.length - 3
      );
      const transformedData: { [key: string]: any } = {};
      for (const key in data) {
        transformedData[key] = ObjectSerializer.serialize(
          data[key],
          subType,
          format
        );
      }
      return transformedData;
    } else if (type === "Date") {
      if ("string" == typeof data) {
        return data;
      }
      if (format == "date" || format == "date-time") {
        return dateToRFC3339String(data);
      } else {
        return data.toISOString();
      }
    } else {
      if (enumsMap[type]) {
        if (enumsMap[type].includes(data)) {
          return data;
        }
        throw new TypeError(`unknown enum value '${data}'`);
      }
      if (oneOfMap[type]) {
        const oneOfs: any[] = [];
        for (const oneOf of oneOfMap[type]) {
          try {
            oneOfs.push(ObjectSerializer.serialize(data, oneOf, format));
          } catch (e) {
            logger.debug(`could not serialize ${oneOf} (${e})`);
          }
        }
        if (oneOfs.length > 1) {
          throw new TypeError(
            `${data} matches multiple types from ${oneOfMap[type]} ${oneOfs}`
          );
        }
        if (oneOfs.length == 0) {
          throw new TypeError(
            `${data} doesn't match any type from ${oneOfMap[type]} ${oneOfs}`
          );
        }
        return oneOfs[0];
      }

      if (!typeMap[type]) {
        // dont know the type
        throw new TypeError(`unknown type '${type}'`);
      }

      // get the map for the correct type.
      const attributesMap = typeMap[type].getAttributeTypeMap();
      const instance: { [index: string]: any } = {};

      for (const k of Object.keys(data)) {
        if (k === "_unparsed" || k === "additionalProperties") continue;
        if (
          !(k in attributesMap) &&
          !("additionalProperties" in attributesMap)
        ) {
          throw new Error("unexpected attribute " + k + " of type " + type);
        }
      }

      for (const attributeName of Object.keys(attributesMap)) {
        if (attributeName === "additionalProperties") continue;
        if (!(attributeName in data)) continue;
        if (data[attributeName] === undefined) continue;
        const attributeObj = attributesMap[attributeName];
        instance[attributeObj.baseName] = ObjectSerializer.serialize(
          data[attributeName],
          attributeObj.type,
          attributeObj.format
        );
      }

      if (data.additionalProperties) {
        const additionalPropertiesMap = attributesMap["additionalProperties"];
        if (additionalPropertiesMap) {
          const additionalProperties = ObjectSerializer.serialize(
            data.additionalProperties,
            additionalPropertiesMap.type,
            additionalPropertiesMap.format
          );
          for (const key in additionalProperties) {
            instance[key] = additionalProperties[key];
          }
        } else {
          throw new Error(`additionalProperties found in ${type}`);
        }
      }

      // check for required properties
      for (const attributeName in attributesMap) {
        const attributeObj = attributesMap[attributeName];
        if (
          attributeObj?.required &&
          instance[attributeObj.baseName] === undefined
        ) {
          throw new Error(
            `missing required property '${attributeObj.baseName}'`
          );
        }
      }

      return instance;
    }
  }

  public static deserialize(
    data: any,
    type: string,
    format = "",
    preserveLargeIntegers = false
  ): any {
    if (data == undefined || type == "any") {
      return data;
    } else if (
      preserveLargeIntegers &&
      type == "number" &&
      format == "int64" &&
      Number.isInteger(data)
    ) {
      return BigInt(data);
    } else if (
      primitives.includes(type.toLowerCase()) &&
      typeof data == type.toLowerCase()
    ) {
      return data;
    } else if (type == "number" && typeof data == "bigint") {
      return format == "int64" ? data : Number(data);
    } else if (type.startsWith(ARRAY_PREFIX)) {
      // Assert the passed data is Array type
      if (!Array.isArray(data)) {
        throw new TypeError(`mismatch types '${data}' and '${type}'`);
      }
      // Array<Type> => Type
      const subType: string = type.substring(
        ARRAY_PREFIX.length,
        type.length - 1
      );
      const transformedData: any[] = [];
      for (const element of data) {
        transformedData.push(
          ObjectSerializer.deserialize(
            element,
            subType,
            format,
            preserveLargeIntegers
          )
        );
      }
      return transformedData;
    } else if (type.startsWith(TUPLE_PREFIX)) {
      // [Type,...] => Type
      const subType: string = type
        .substring(TUPLE_PREFIX.length, type.length - 1)
        .split(", ")[0];
      const transformedData: any[] = [];
      for (const element of data) {
        transformedData.push(
          ObjectSerializer.deserialize(
            element,
            subType,
            format,
            preserveLargeIntegers
          )
        );
      }
      return transformedData;
    } else if (type.startsWith(MAP_PREFIX)) {
      // { [key: string]: Type; } => Type
      const subType: string = type.substring(
        MAP_PREFIX.length,
        type.length - 3
      );
      const transformedData: { [key: string]: any } = {};
      for (const key in data) {
        transformedData[key] = ObjectSerializer.deserialize(
          data[key],
          subType,
          format,
          preserveLargeIntegers
        );
      }
      return transformedData;
    } else if (type === "Date") {
      try {
        return dateFromRFC3339String(data);
      } catch {
        return new Date(data);
      }
    } else {
      if (enumsMap[type]) {
        if (enumsMap[type].includes(data)) {
          return data;
        }
        return new UnparsedObject(data);
      }
      if (oneOfMap[type]) {
        const oneOfs: any[] = [];
        for (const oneOf of oneOfMap[type]) {
          try {
            const d = ObjectSerializer.deserialize(
              data,
              oneOf,
              format,
              preserveLargeIntegers
            );
            if (!(d instanceof UnparsedObject) && !d?._unparsed) {
              oneOfs.push(d);
            }
          } catch (e) {
            logger.debug(`could not deserialize ${oneOf} (${e})`);
          }
        }
        if (oneOfs.length != 1) {
          return new UnparsedObject(data);
        }
        return oneOfs[0];
      }

      if (!typeMap[type]) {
        // dont know the type
        throw new TypeError(`unknown type '${type}'`);
      }

      const instance = new typeMap[type]();
      const attributesMap = typeMap[type].getAttributeTypeMap();
      const keepAllInAdditional =
        (typeMap[type] as any)._keepTypedInAdditionalProperties === true;
      // Single pass: build attributesBaseNames (for extra-key detection) and, when needed,
      // baseNameToAttr (for per-field typed deserialization preserving int64 precision).
      const attributesBaseNames: { [key: string]: string } = {};
      const baseNameToAttr: { [key: string]: any } = {};
      for (const attrName in attributesMap) {
        const baseName = attributesMap[attrName].baseName;
        attributesBaseNames[baseName] = "";
        if (keepAllInAdditional && attrName !== "additionalProperties") {
          baseNameToAttr[baseName] = attributesMap[attrName];
        }
      }
      const extraAttributes = Object.keys(data).filter(
        (key) =>
          keepAllInAdditional ||
          !Object.prototype.hasOwnProperty.call(attributesBaseNames, key)
      );

      if (extraAttributes.length > 0) {
        if ("additionalProperties" in attributesMap) {
          const additionalProperties: { [key: string]: any } = {};
          if (keepAllInAdditional) {
            for (const key of extraAttributes) {
              const attrInfo = baseNameToAttr[key];
              // Use per-field type/format for typed attrs to preserve int64 precision.
              additionalProperties[key] = attrInfo
                ? ObjectSerializer.deserialize(
                    data[key],
                    attrInfo.type,
                    attrInfo.format,
                    preserveLargeIntegers
                  )
                : data[key];
            }
            instance.additionalProperties = additionalProperties;
          } else {
            for (const key of extraAttributes) {
              additionalProperties[key] = data[key];
            }
            const attributeObj = attributesMap["additionalProperties"];
            instance.additionalProperties = ObjectSerializer.deserialize(
              additionalProperties,
              attributeObj.type,
              attributeObj.format,
              preserveLargeIntegers
            );
          }
        } else {
          throw new Error(
            `found extra attributes '${extraAttributes}' in ${type}`
          );
        }
      }

      for (const attributeName in attributesMap) {
        const attributeObj = attributesMap[attributeName];
        if (attributeName === "additionalProperties") {
          continue;
        }

        instance[attributeName] = ObjectSerializer.deserialize(
          data[attributeObj.baseName],
          attributeObj.type,
          attributeObj.format,
          preserveLargeIntegers
        );

        // check for required properties
        if (attributeObj?.required && instance[attributeName] === undefined) {
          throw new Error(`missing required property '${attributeName}'`);
        }

        if (
          instance[attributeName] instanceof UnparsedObject ||
          instance[attributeName]?._unparsed
        ) {
          instance._unparsed = true;
        }

        if (Array.isArray(instance[attributeName])) {
          for (const d of instance[attributeName]) {
            if (d instanceof UnparsedObject || d?._unparsed) {
              instance._unparsed = true;
              break;
            }
          }
        }
      }

      return instance;
    }
  }

  /**
   * Normalize media type
   *
   * We currently do not handle any media types attributes, i.e. anything
   * after a semicolon. All content is assumed to be UTF-8 compatible.
   */
  public static normalizeMediaType(
    mediaType: string | undefined
  ): string | undefined {
    if (mediaType === undefined) {
      return undefined;
    }
    return mediaType.split(";")[0].trim().toLowerCase();
  }

  /**
   * From a list of possible media types, choose the one we can handle best.
   *
   * The order of the given media types does not have any impact on the choice
   * made.
   */
  public static getPreferredMediaType(mediaTypes: Array<string>): string {
    /** According to OAS 3 we should default to json */
    if (!mediaTypes) {
      return "application/json";
    }

    const normalMediaTypes = mediaTypes.map(this.normalizeMediaType);
    let selectedMediaType: string | undefined = undefined;
    let selectedRank = -Infinity;
    for (const mediaType of normalMediaTypes) {
      if (mediaType === undefined) {
        continue;
      }
      const supported = supportedMediaTypes[mediaType];
      if (supported !== undefined && supported > selectedRank) {
        selectedMediaType = mediaType;
        selectedRank = supported;
      }
    }

    if (selectedMediaType === undefined) {
      throw new Error(
        "None of the given media types are supported: " + mediaTypes.join(", ")
      );
    }

    return selectedMediaType;
  }

  /**
   * Convert data to a string according the given media type
   */
  public static stringify(
    data: any,
    mediaType: string,
    preserveLargeIntegers?: boolean
  ): string {
    if (mediaType === "application/json" || mediaType === "text/json") {
      if (preserveLargeIntegers) {
        return loadLosslessJson().stringify(data) as string;
      }
      return JSON.stringify(data);
    }

    throw new Error(
      "The mediaType " +
        mediaType +
        " is not supported by ObjectSerializer.stringify."
    );
  }

  /**
   * Parse data from a string according to the given media type
   */
  public static parse(
    rawData: string,
    mediaType: string | undefined,
    preserveLargeIntegers?: boolean
  ): any {
    const lossless = preserveLargeIntegers ? loadLosslessJson() : undefined;
    try {
      if (lossless) {
        try {
          return lossless.parse(rawData, null, (value: string) =>
            lossless.isInteger(value) && !Number.isSafeInteger(Number(value))
              ? BigInt(value)
              : Number(value)
          );
        } catch (error) {
          // lossless-json rejects some valid JSON (e.g. duplicate keys) that JSON.parse accepts
          logger.debug(
            `could not parse ${mediaType} without losing precision: ${error}`
          );
        }
      }
      return JSON.parse(rawData);
    } catch (error) {
      logger.debug(`could not parse ${mediaType}: ${error}`);
      return rawData;
    }
  }
}
