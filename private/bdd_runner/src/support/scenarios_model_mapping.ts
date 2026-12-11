interface ParameterType {
  type: string;
  format: string;
}

interface OperationMapping {
  [key: string]: ParameterType | string;
  operationResponseType: string;
}

export const ScenariosModelMappings: { [key: string]: OperationMapping } = {
  "IPRangesApi.V1.GetIPRanges": {
    operationResponseType: "IPRanges",
  },
  "KeyManagementApi.V1.ListAPIKeys": {
    operationResponseType: "ApiKeyListResponse",
  },
  "KeyManagementApi.V1.CreateAPIKey": {
    body: {
      type: "ApiKey",
      format: "",
    },
    operationResponseType: "ApiKeyResponse",
  },
  "KeyManagementApi.V1.GetAPIKey": {
    key: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApiKeyResponse",
  },
  "KeyManagementApi.V1.UpdateAPIKey": {
    key: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApiKey",
      format: "",
    },
    operationResponseType: "ApiKeyResponse",
  },
  "KeyManagementApi.V1.DeleteAPIKey": {
    key: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApiKeyResponse",
  },
  "KeyManagementApi.V1.ListApplicationKeys": {
    operationResponseType: "ApplicationKeyListResponse",
  },
  "KeyManagementApi.V1.CreateApplicationKey": {
    body: {
      type: "ApplicationKey",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V1.GetApplicationKey": {
    key: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V1.UpdateApplicationKey": {
    key: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationKey",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V1.DeleteApplicationKey": {
    key: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "ServiceChecksApi.V1.SubmitServiceCheck": {
    body: {
      type: "Array<ServiceCheck>",
      format: "",
    },
    operationResponseType: "IntakePayloadAccepted",
  },
  "UsageMeteringApi.V1.GetDailyCustomReports": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sortDir: {
      type: "UsageSortDirection",
      format: "",
    },
    sort: {
      type: "UsageSort",
      format: "",
    },
    operationResponseType: "UsageCustomReportsResponse",
  },
  "UsageMeteringApi.V1.GetSpecifiedDailyCustomReports": {
    reportId: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsageSpecifiedCustomReportsResponse",
  },
  "UsageMeteringApi.V1.GetMonthlyCustomReports": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sortDir: {
      type: "UsageSortDirection",
      format: "",
    },
    sort: {
      type: "UsageSort",
      format: "",
    },
    operationResponseType: "UsageCustomReportsResponse",
  },
  "UsageMeteringApi.V1.GetSpecifiedMonthlyCustomReports": {
    reportId: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsageSpecifiedCustomReportsResponse",
  },
  "UsageMeteringApi.V1.GetUsageAnalyzedLogs": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageAnalyzedLogsResponse",
  },
  "UsageMeteringApi.V1.GetUsageAuditLogs": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageAuditLogsResponse",
  },
  "UsageMeteringApi.V1.GetUsageLambda": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageLambdaResponse",
  },
  "UsageMeteringApi.V1.GetUsageBillableSummary": {
    month: {
      type: "Date",
      format: "date-time",
    },
    includeConnectedAccounts: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "UsageBillableSummaryResponse",
  },
  "UsageMeteringApi.V1.GetUsageCIApp": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageCIVisibilityResponse",
  },
  "UsageMeteringApi.V1.GetUsageCloudSecurityPostureManagement": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageCloudSecurityPostureManagementResponse",
  },
  "UsageMeteringApi.V1.GetUsageCWS": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageCWSResponse",
  },
  "UsageMeteringApi.V1.GetUsageDBM": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageDBMResponse",
  },
  "UsageMeteringApi.V1.GetUsageFargate": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageFargateResponse",
  },
  "UsageMeteringApi.V1.GetUsageHosts": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageHostsResponse",
  },
  "UsageMeteringApi.V1.GetHourlyUsageAttribution": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    usageType: {
      type: "HourlyUsageAttributionUsageType",
      format: "",
    },
    nextRecordId: {
      type: "string",
      format: "",
    },
    tagBreakdownKeys: {
      type: "string",
      format: "",
    },
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "HourlyUsageAttributionResponse",
  },
  "UsageMeteringApi.V1.GetIncidentManagement": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageIncidentManagementResponse",
  },
  "UsageMeteringApi.V1.GetUsageIndexedSpans": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageIndexedSpansResponse",
  },
  "UsageMeteringApi.V1.GetIngestedSpans": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageIngestedSpansResponse",
  },
  "UsageMeteringApi.V1.GetUsageInternetOfThings": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageIoTResponse",
  },
  "UsageMeteringApi.V1.GetUsageLogs": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageLogsResponse",
  },
  "UsageMeteringApi.V1.GetUsageLogsByRetention": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageLogsByRetentionResponse",
  },
  "UsageMeteringApi.V1.GetUsageLogsByIndex": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    indexName: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "UsageLogsByIndexResponse",
  },
  "UsageMeteringApi.V1.GetMonthlyUsageAttribution": {
    startMonth: {
      type: "Date",
      format: "date-time",
    },
    endMonth: {
      type: "Date",
      format: "date-time",
    },
    fields: {
      type: "MonthlyUsageAttributionSupportedMetrics",
      format: "",
    },
    sortDirection: {
      type: "UsageSortDirection",
      format: "",
    },
    sortName: {
      type: "MonthlyUsageAttributionSupportedMetrics",
      format: "",
    },
    tagBreakdownKeys: {
      type: "string",
      format: "",
    },
    nextRecordId: {
      type: "string",
      format: "",
    },
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "MonthlyUsageAttributionResponse",
  },
  "UsageMeteringApi.V1.GetUsageNetworkFlows": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageNetworkFlowsResponse",
  },
  "UsageMeteringApi.V1.GetUsageNetworkHosts": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageNetworkHostsResponse",
  },
  "UsageMeteringApi.V1.GetUsageOnlineArchive": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageOnlineArchiveResponse",
  },
  "UsageMeteringApi.V1.GetUsageProfiling": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageProfilingResponse",
  },
  "UsageMeteringApi.V1.GetUsageRumUnits": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageRumUnitsResponse",
  },
  "UsageMeteringApi.V1.GetUsageRumSessions": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    type: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsageRumSessionsResponse",
  },
  "UsageMeteringApi.V1.GetUsageSDS": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageSDSResponse",
  },
  "UsageMeteringApi.V1.GetUsageSNMP": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageSNMPResponse",
  },
  "UsageMeteringApi.V1.GetUsageSummary": {
    startMonth: {
      type: "Date",
      format: "date-time",
    },
    endMonth: {
      type: "Date",
      format: "date-time",
    },
    includeOrgDetails: {
      type: "boolean",
      format: "",
    },
    includeConnectedAccounts: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "UsageSummaryResponse",
  },
  "UsageMeteringApi.V1.GetUsageSynthetics": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageSyntheticsResponse",
  },
  "UsageMeteringApi.V1.GetUsageSyntheticsAPI": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageSyntheticsAPIResponse",
  },
  "UsageMeteringApi.V1.GetUsageSyntheticsBrowser": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageSyntheticsBrowserResponse",
  },
  "UsageMeteringApi.V1.GetUsageTimeseries": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageTimeseriesResponse",
  },
  "UsageMeteringApi.V1.GetUsageTopAvgMetrics": {
    month: {
      type: "Date",
      format: "date-time",
    },
    day: {
      type: "Date",
      format: "date-time",
    },
    names: {
      type: "Array<string>",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    nextRecordId: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsageTopAvgMetricsResponse",
  },
  "DashboardsApi.V1.ListDashboards": {
    filterShared: {
      type: "boolean",
      format: "",
    },
    filterDeleted: {
      type: "boolean",
      format: "",
    },
    count: {
      type: "number",
      format: "int64",
    },
    start: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "DashboardSummary",
  },
  "DashboardsApi.V1.CreateDashboard": {
    body: {
      type: "Dashboard",
      format: "",
    },
    operationResponseType: "Dashboard",
  },
  "DashboardsApi.V1.DeleteDashboards": {
    body: {
      type: "DashboardBulkDeleteRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DashboardsApi.V1.RestoreDashboards": {
    body: {
      type: "DashboardRestoreRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DashboardsApi.V1.CreatePublicDashboard": {
    body: {
      type: "SharedDashboard",
      format: "",
    },
    operationResponseType: "SharedDashboard",
  },
  "DashboardsApi.V1.GetPublicDashboard": {
    token: {
      type: "string",
      format: "",
    },
    operationResponseType: "SharedDashboard",
  },
  "DashboardsApi.V1.UpdatePublicDashboard": {
    token: {
      type: "string",
      format: "",
    },
    body: {
      type: "SharedDashboardUpdateRequest",
      format: "",
    },
    operationResponseType: "SharedDashboard",
  },
  "DashboardsApi.V1.DeletePublicDashboard": {
    token: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeleteSharedDashboardResponse",
  },
  "DashboardsApi.V1.GetPublicDashboardInvitations": {
    token: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SharedDashboardInvites",
  },
  "DashboardsApi.V1.SendPublicDashboardInvitation": {
    token: {
      type: "string",
      format: "",
    },
    body: {
      type: "SharedDashboardInvites",
      format: "",
    },
    operationResponseType: "SharedDashboardInvites",
  },
  "DashboardsApi.V1.DeletePublicDashboardInvitation": {
    token: {
      type: "string",
      format: "",
    },
    body: {
      type: "SharedDashboardInvites",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DashboardsApi.V1.GetDashboard": {
    dashboardId: {
      type: "string",
      format: "",
    },
    operationResponseType: "Dashboard",
  },
  "DashboardsApi.V1.UpdateDashboard": {
    dashboardId: {
      type: "string",
      format: "",
    },
    body: {
      type: "Dashboard",
      format: "",
    },
    operationResponseType: "Dashboard",
  },
  "DashboardsApi.V1.DeleteDashboard": {
    dashboardId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DashboardDeleteResponse",
  },
  "DashboardListsApi.V1.ListDashboardLists": {
    operationResponseType: "DashboardListListResponse",
  },
  "DashboardListsApi.V1.CreateDashboardList": {
    body: {
      type: "DashboardList",
      format: "",
    },
    operationResponseType: "DashboardList",
  },
  "DashboardListsApi.V1.GetDashboardList": {
    listId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "DashboardList",
  },
  "DashboardListsApi.V1.UpdateDashboardList": {
    listId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "DashboardList",
      format: "",
    },
    operationResponseType: "DashboardList",
  },
  "DashboardListsApi.V1.DeleteDashboardList": {
    listId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "DashboardListDeleteResponse",
  },
  "MetricsApi.V1.SubmitDistributionPoints": {
    contentEncoding: {
      type: "DistributionPointsContentEncoding",
      format: "",
    },
    body: {
      type: "DistributionPointsPayload",
      format: "",
    },
    operationResponseType: "IntakePayloadAccepted",
  },
  "MetricsApi.V1.ListActiveMetrics": {
    from: {
      type: "number",
      format: "int64",
    },
    host: {
      type: "string",
      format: "",
    },
    tagFilter: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricsListResponse",
  },
  "MetricsApi.V1.GetMetricMetadata": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricMetadata",
  },
  "MetricsApi.V1.UpdateMetricMetadata": {
    metricName: {
      type: "string",
      format: "",
    },
    body: {
      type: "MetricMetadata",
      format: "",
    },
    operationResponseType: "MetricMetadata",
  },
  "MetricsApi.V1.QueryMetrics": {
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    query: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricsQueryResponse",
  },
  "MetricsApi.V1.ListMetrics": {
    q: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricSearchResponse",
  },
  "MetricsApi.V1.SubmitMetrics": {
    contentEncoding: {
      type: "MetricContentEncoding",
      format: "",
    },
    body: {
      type: "MetricsPayload",
      format: "",
    },
    operationResponseType: "IntakePayloadAccepted",
  },
  "DowntimesApi.V1.ListDowntimes": {
    currentOnly: {
      type: "boolean",
      format: "",
    },
    withCreator: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "Array<Downtime>",
  },
  "DowntimesApi.V1.CreateDowntime": {
    body: {
      type: "Downtime",
      format: "",
    },
    operationResponseType: "Downtime",
  },
  "DowntimesApi.V1.CancelDowntimesByScope": {
    body: {
      type: "CancelDowntimesByScopeRequest",
      format: "",
    },
    operationResponseType: "CanceledDowntimesIds",
  },
  "DowntimesApi.V1.GetDowntime": {
    downtimeId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "Downtime",
  },
  "DowntimesApi.V1.UpdateDowntime": {
    downtimeId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "Downtime",
      format: "",
    },
    operationResponseType: "Downtime",
  },
  "DowntimesApi.V1.CancelDowntime": {
    downtimeId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "DowntimesApi.V1.ListMonitorDowntimes": {
    monitorId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "Array<Downtime>",
  },
  "EventsApi.V1.ListEvents": {
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    priority: {
      type: "EventPriority",
      format: "",
    },
    sources: {
      type: "string",
      format: "",
    },
    tags: {
      type: "string",
      format: "",
    },
    unaggregated: {
      type: "boolean",
      format: "",
    },
    excludeAggregate: {
      type: "boolean",
      format: "",
    },
    page: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "EventListResponse",
  },
  "EventsApi.V1.CreateEvent": {
    body: {
      type: "EventCreateRequest",
      format: "",
    },
    operationResponseType: "EventCreateResponse",
  },
  "EventsApi.V1.GetEvent": {
    eventId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "EventResponse",
  },
  "SnapshotsApi.V1.GetGraphSnapshot": {
    metricQuery: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    eventQuery: {
      type: "string",
      format: "",
    },
    graphDef: {
      type: "string",
      format: "",
    },
    title: {
      type: "string",
      format: "",
    },
    height: {
      type: "number",
      format: "int64",
    },
    width: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "GraphSnapshot",
  },
  "HostsApi.V1.MuteHost": {
    hostName: {
      type: "string",
      format: "",
    },
    body: {
      type: "HostMuteSettings",
      format: "",
    },
    operationResponseType: "HostMuteResponse",
  },
  "HostsApi.V1.UnmuteHost": {
    hostName: {
      type: "string",
      format: "",
    },
    operationResponseType: "HostMuteResponse",
  },
  "HostsApi.V1.ListHosts": {
    filter: {
      type: "string",
      format: "",
    },
    sortField: {
      type: "string",
      format: "",
    },
    sortDir: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    count: {
      type: "number",
      format: "int64",
    },
    from: {
      type: "number",
      format: "int64",
    },
    includeMutedHostsData: {
      type: "boolean",
      format: "",
    },
    includeHostsMetadata: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "HostListResponse",
  },
  "HostsApi.V1.GetHostTotals": {
    from: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "HostTotals",
  },
  "AWSIntegrationApi.V1.ListAWSAccounts": {
    accountId: {
      type: "string",
      format: "",
    },
    roleName: {
      type: "string",
      format: "",
    },
    accessKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSAccountListResponse",
  },
  "AWSIntegrationApi.V1.UpdateAWSAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    roleName: {
      type: "string",
      format: "",
    },
    accessKeyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AWSAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "AWSIntegrationApi.V1.CreateAWSAccount": {
    body: {
      type: "AWSAccount",
      format: "",
    },
    operationResponseType: "AWSAccountCreateResponse",
  },
  "AWSIntegrationApi.V1.DeleteAWSAccount": {
    body: {
      type: "AWSAccountDeleteRequest",
      format: "",
    },
    operationResponseType: "any",
  },
  "AWSIntegrationApi.V1.ListAvailableAWSNamespaces": {
    operationResponseType: "Array<string>",
  },
  "AWSIntegrationApi.V1.ListAWSEventBridgeSources": {
    operationResponseType: "AWSEventBridgeListResponse",
  },
  "AWSIntegrationApi.V1.CreateAWSEventBridgeSource": {
    body: {
      type: "AWSEventBridgeCreateRequest",
      format: "",
    },
    operationResponseType: "AWSEventBridgeCreateResponse",
  },
  "AWSIntegrationApi.V1.DeleteAWSEventBridgeSource": {
    body: {
      type: "AWSEventBridgeDeleteRequest",
      format: "",
    },
    operationResponseType: "AWSEventBridgeDeleteResponse",
  },
  "AWSIntegrationApi.V1.ListAWSTagFilters": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSTagFilterListResponse",
  },
  "AWSIntegrationApi.V1.CreateAWSTagFilter": {
    body: {
      type: "AWSTagFilterCreateRequest",
      format: "",
    },
    operationResponseType: "any",
  },
  "AWSIntegrationApi.V1.DeleteAWSTagFilter": {
    body: {
      type: "AWSTagFilterDeleteRequest",
      format: "",
    },
    operationResponseType: "any",
  },
  "AWSIntegrationApi.V1.CreateNewAWSExternalID": {
    body: {
      type: "AWSAccount",
      format: "",
    },
    operationResponseType: "AWSAccountCreateResponse",
  },
  "AWSLogsIntegrationApi.V1.ListAWSLogsIntegrations": {
    operationResponseType: "Array<AWSLogsListResponse>",
  },
  "AWSLogsIntegrationApi.V1.CreateAWSLambdaARN": {
    body: {
      type: "AWSAccountAndLambdaRequest",
      format: "",
    },
    operationResponseType: "any",
  },
  "AWSLogsIntegrationApi.V1.DeleteAWSLambdaARN": {
    body: {
      type: "AWSAccountAndLambdaRequest",
      format: "",
    },
    operationResponseType: "any",
  },
  "AWSLogsIntegrationApi.V1.CheckAWSLogsLambdaAsync": {
    body: {
      type: "AWSAccountAndLambdaRequest",
      format: "",
    },
    operationResponseType: "AWSLogsAsyncResponse",
  },
  "AWSLogsIntegrationApi.V1.ListAWSLogsServices": {
    operationResponseType: "Array<AWSLogsListServicesResponse>",
  },
  "AWSLogsIntegrationApi.V1.EnableAWSLogServices": {
    body: {
      type: "AWSLogsServicesRequest",
      format: "",
    },
    operationResponseType: "any",
  },
  "AWSLogsIntegrationApi.V1.CheckAWSLogsServicesAsync": {
    body: {
      type: "AWSLogsServicesRequest",
      format: "",
    },
    operationResponseType: "AWSLogsAsyncResponse",
  },
  "AzureIntegrationApi.V1.ListAzureIntegration": {
    operationResponseType: "Array<AzureAccount>",
  },
  "AzureIntegrationApi.V1.UpdateAzureIntegration": {
    body: {
      type: "AzureAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "AzureIntegrationApi.V1.CreateAzureIntegration": {
    body: {
      type: "AzureAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "AzureIntegrationApi.V1.DeleteAzureIntegration": {
    body: {
      type: "AzureAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "AzureIntegrationApi.V1.UpdateAzureHostFilters": {
    body: {
      type: "AzureAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "GCPIntegrationApi.V1.ListGCPIntegration": {
    operationResponseType: "Array<GCPAccount>",
  },
  "GCPIntegrationApi.V1.UpdateGCPIntegration": {
    body: {
      type: "GCPAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "GCPIntegrationApi.V1.CreateGCPIntegration": {
    body: {
      type: "GCPAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "GCPIntegrationApi.V1.DeleteGCPIntegration": {
    body: {
      type: "GCPAccount",
      format: "",
    },
    operationResponseType: "any",
  },
  "PagerDutyIntegrationApi.V1.CreatePagerDutyIntegrationService": {
    body: {
      type: "PagerDutyService",
      format: "",
    },
    operationResponseType: "PagerDutyServiceName",
  },
  "PagerDutyIntegrationApi.V1.GetPagerDutyIntegrationService": {
    serviceName: {
      type: "string",
      format: "",
    },
    operationResponseType: "PagerDutyServiceName",
  },
  "PagerDutyIntegrationApi.V1.UpdatePagerDutyIntegrationService": {
    serviceName: {
      type: "string",
      format: "",
    },
    body: {
      type: "PagerDutyServiceKey",
      format: "",
    },
    operationResponseType: "{}",
  },
  "PagerDutyIntegrationApi.V1.DeletePagerDutyIntegrationService": {
    serviceName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SlackIntegrationApi.V1.GetSlackIntegrationChannels": {
    accountName: {
      type: "string",
      format: "",
    },
    operationResponseType: "Array<SlackIntegrationChannel>",
  },
  "SlackIntegrationApi.V1.CreateSlackIntegrationChannel": {
    accountName: {
      type: "string",
      format: "",
    },
    body: {
      type: "SlackIntegrationChannel",
      format: "",
    },
    operationResponseType: "SlackIntegrationChannel",
  },
  "SlackIntegrationApi.V1.GetSlackIntegrationChannel": {
    accountName: {
      type: "string",
      format: "",
    },
    channelName: {
      type: "string",
      format: "",
    },
    operationResponseType: "SlackIntegrationChannel",
  },
  "SlackIntegrationApi.V1.RemoveSlackIntegrationChannel": {
    accountName: {
      type: "string",
      format: "",
    },
    channelName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SlackIntegrationApi.V1.UpdateSlackIntegrationChannel": {
    accountName: {
      type: "string",
      format: "",
    },
    channelName: {
      type: "string",
      format: "",
    },
    body: {
      type: "SlackIntegrationChannel",
      format: "",
    },
    operationResponseType: "SlackIntegrationChannel",
  },
  "WebhooksIntegrationApi.V1.CreateWebhooksIntegrationCustomVariable": {
    body: {
      type: "WebhooksIntegrationCustomVariable",
      format: "",
    },
    operationResponseType: "WebhooksIntegrationCustomVariableResponse",
  },
  "WebhooksIntegrationApi.V1.GetWebhooksIntegrationCustomVariable": {
    customVariableName: {
      type: "string",
      format: "",
    },
    operationResponseType: "WebhooksIntegrationCustomVariableResponse",
  },
  "WebhooksIntegrationApi.V1.UpdateWebhooksIntegrationCustomVariable": {
    customVariableName: {
      type: "string",
      format: "",
    },
    body: {
      type: "WebhooksIntegrationCustomVariableUpdateRequest",
      format: "",
    },
    operationResponseType: "WebhooksIntegrationCustomVariableResponse",
  },
  "WebhooksIntegrationApi.V1.DeleteWebhooksIntegrationCustomVariable": {
    customVariableName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "WebhooksIntegrationApi.V1.CreateWebhooksIntegration": {
    body: {
      type: "WebhooksIntegration",
      format: "",
    },
    operationResponseType: "WebhooksIntegration",
  },
  "WebhooksIntegrationApi.V1.GetWebhooksIntegration": {
    webhookName: {
      type: "string",
      format: "",
    },
    operationResponseType: "WebhooksIntegration",
  },
  "WebhooksIntegrationApi.V1.UpdateWebhooksIntegration": {
    webhookName: {
      type: "string",
      format: "",
    },
    body: {
      type: "WebhooksIntegrationUpdateRequest",
      format: "",
    },
    operationResponseType: "WebhooksIntegration",
  },
  "WebhooksIntegrationApi.V1.DeleteWebhooksIntegration": {
    webhookName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsApi.V1.ListLogs": {
    body: {
      type: "LogsListRequest",
      format: "",
    },
    operationResponseType: "LogsListResponse",
  },
  "LogsApi.V1.SubmitLog": {
    contentEncoding: {
      type: "ContentEncoding",
      format: "",
    },
    ddtags: {
      type: "string",
      format: "",
    },
    body: {
      type: "Array<HTTPLogItem>",
      format: "",
    },
    operationResponseType: "any",
  },
  "LogsIndexesApi.V1.GetLogsIndexOrder": {
    operationResponseType: "LogsIndexesOrder",
  },
  "LogsIndexesApi.V1.UpdateLogsIndexOrder": {
    body: {
      type: "LogsIndexesOrder",
      format: "",
    },
    operationResponseType: "LogsIndexesOrder",
  },
  "LogsIndexesApi.V1.ListLogIndexes": {
    operationResponseType: "LogsIndexListResponse",
  },
  "LogsIndexesApi.V1.CreateLogsIndex": {
    body: {
      type: "LogsIndex",
      format: "",
    },
    operationResponseType: "LogsIndex",
  },
  "LogsIndexesApi.V1.GetLogsIndex": {
    name: {
      type: "string",
      format: "",
    },
    operationResponseType: "LogsIndex",
  },
  "LogsIndexesApi.V1.UpdateLogsIndex": {
    name: {
      type: "string",
      format: "",
    },
    body: {
      type: "LogsIndexUpdateRequest",
      format: "",
    },
    operationResponseType: "LogsIndex",
  },
  "LogsIndexesApi.V1.DeleteLogsIndex": {
    name: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsPipelinesApi.V1.GetLogsPipelineOrder": {
    operationResponseType: "LogsPipelinesOrder",
  },
  "LogsPipelinesApi.V1.UpdateLogsPipelineOrder": {
    body: {
      type: "LogsPipelinesOrder",
      format: "",
    },
    operationResponseType: "LogsPipelinesOrder",
  },
  "LogsPipelinesApi.V1.ListLogsPipelines": {
    operationResponseType: "Array<LogsPipeline>",
  },
  "LogsPipelinesApi.V1.CreateLogsPipeline": {
    body: {
      type: "LogsPipeline",
      format: "",
    },
    operationResponseType: "LogsPipeline",
  },
  "LogsPipelinesApi.V1.GetLogsPipeline": {
    pipelineId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LogsPipeline",
  },
  "LogsPipelinesApi.V1.UpdateLogsPipeline": {
    pipelineId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LogsPipeline",
      format: "",
    },
    operationResponseType: "LogsPipeline",
  },
  "LogsPipelinesApi.V1.DeleteLogsPipeline": {
    pipelineId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MonitorsApi.V1.ListMonitors": {
    groupStates: {
      type: "string",
      format: "",
    },
    name: {
      type: "string",
      format: "",
    },
    tags: {
      type: "string",
      format: "",
    },
    monitorTags: {
      type: "string",
      format: "",
    },
    withDowntimes: {
      type: "boolean",
      format: "",
    },
    idOffset: {
      type: "number",
      format: "int64",
    },
    page: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "Array<Monitor>",
  },
  "MonitorsApi.V1.CreateMonitor": {
    body: {
      type: "Monitor",
      format: "",
    },
    operationResponseType: "Monitor",
  },
  "MonitorsApi.V1.CheckCanDeleteMonitor": {
    monitorIds: {
      type: "Array<number>",
      format: "",
    },
    operationResponseType: "CheckCanDeleteMonitorResponse",
  },
  "MonitorsApi.V1.SearchMonitorGroups": {
    query: {
      type: "string",
      format: "",
    },
    page: {
      type: "number",
      format: "int64",
    },
    perPage: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "MonitorGroupSearchResponse",
  },
  "MonitorsApi.V1.SearchMonitors": {
    query: {
      type: "string",
      format: "",
    },
    page: {
      type: "number",
      format: "int64",
    },
    perPage: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "MonitorSearchResponse",
  },
  "MonitorsApi.V1.ValidateMonitor": {
    body: {
      type: "Monitor",
      format: "",
    },
    operationResponseType: "any",
  },
  "MonitorsApi.V1.GetMonitor": {
    monitorId: {
      type: "number",
      format: "int64",
    },
    groupStates: {
      type: "string",
      format: "",
    },
    withDowntimes: {
      type: "boolean",
      format: "",
    },
    withAssets: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "Monitor",
  },
  "MonitorsApi.V1.UpdateMonitor": {
    monitorId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "MonitorUpdateRequest",
      format: "",
    },
    operationResponseType: "Monitor",
  },
  "MonitorsApi.V1.DeleteMonitor": {
    monitorId: {
      type: "number",
      format: "int64",
    },
    force: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeletedMonitor",
  },
  "MonitorsApi.V1.ValidateExistingMonitor": {
    monitorId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "Monitor",
      format: "",
    },
    operationResponseType: "any",
  },
  "NotebooksApi.V1.ListNotebooks": {
    authorHandle: {
      type: "string",
      format: "",
    },
    excludeAuthorHandle: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    count: {
      type: "number",
      format: "int64",
    },
    sortField: {
      type: "string",
      format: "",
    },
    sortDir: {
      type: "string",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    includeCells: {
      type: "boolean",
      format: "",
    },
    isTemplate: {
      type: "boolean",
      format: "",
    },
    type: {
      type: "string",
      format: "",
    },
    operationResponseType: "NotebooksResponse",
  },
  "NotebooksApi.V1.CreateNotebook": {
    body: {
      type: "NotebookCreateRequest",
      format: "",
    },
    operationResponseType: "NotebookResponse",
  },
  "NotebooksApi.V1.GetNotebook": {
    notebookId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "NotebookResponse",
  },
  "NotebooksApi.V1.UpdateNotebook": {
    notebookId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "NotebookUpdateRequest",
      format: "",
    },
    operationResponseType: "NotebookResponse",
  },
  "NotebooksApi.V1.DeleteNotebook": {
    notebookId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "OrganizationsApi.V1.ListOrgs": {
    operationResponseType: "OrganizationListResponse",
  },
  "OrganizationsApi.V1.CreateChildOrg": {
    body: {
      type: "OrganizationCreateBody",
      format: "",
    },
    operationResponseType: "OrganizationCreateResponse",
  },
  "OrganizationsApi.V1.GetOrg": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OrganizationResponse",
  },
  "OrganizationsApi.V1.UpdateOrg": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "Organization",
      format: "",
    },
    operationResponseType: "OrganizationResponse",
  },
  "OrganizationsApi.V1.DowngradeOrg": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OrgDowngradedResponse",
  },
  "OrganizationsApi.V1.UploadIdPForOrg": {
    publicId: {
      type: "string",
      format: "",
    },
    idpFile: {
      type: "HttpFile",
      format: "binary",
    },
    operationResponseType: "IdpResponse",
  },
  "SecurityMonitoringApi.V1.AddSecurityMonitoringSignalToIncident": {
    signalId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AddSignalToIncidentRequest",
      format: "",
    },
    operationResponseType: "SuccessfulSignalUpdateResponse",
  },
  "SecurityMonitoringApi.V1.EditSecurityMonitoringSignalAssignee": {
    signalId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SignalAssigneeUpdateRequest",
      format: "",
    },
    operationResponseType: "SuccessfulSignalUpdateResponse",
  },
  "SecurityMonitoringApi.V1.EditSecurityMonitoringSignalState": {
    signalId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SignalStateUpdateRequest",
      format: "",
    },
    operationResponseType: "SuccessfulSignalUpdateResponse",
  },
  "ServiceLevelObjectivesApi.V1.ListSLOs": {
    ids: {
      type: "string",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    tagsQuery: {
      type: "string",
      format: "",
    },
    metricsQuery: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    isDeleted: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SLOListResponse",
  },
  "ServiceLevelObjectivesApi.V1.CreateSLO": {
    body: {
      type: "ServiceLevelObjectiveRequest",
      format: "",
    },
    operationResponseType: "SLOListResponse",
  },
  "ServiceLevelObjectivesApi.V1.DeleteSLOTimeframeInBulk": {
    body: {
      type: "{ [key: string]: Array<SLOTimeframe>; }",
      format: "",
    },
    operationResponseType: "SLOBulkDeleteResponse",
  },
  "ServiceLevelObjectivesApi.V1.CheckCanDeleteSLO": {
    ids: {
      type: "string",
      format: "",
    },
    operationResponseType: "CheckCanDeleteSLOResponse",
  },
  "ServiceLevelObjectivesApi.V1.SearchSLO": {
    query: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    includeFacets: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SearchSLOResponse",
  },
  "ServiceLevelObjectivesApi.V1.GetSLO": {
    sloId: {
      type: "string",
      format: "",
    },
    withConfiguredAlertIds: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SLOResponse",
  },
  "ServiceLevelObjectivesApi.V1.UpdateSLO": {
    sloId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ServiceLevelObjective",
      format: "",
    },
    operationResponseType: "SLOListResponse",
  },
  "ServiceLevelObjectivesApi.V1.DeleteSLO": {
    sloId: {
      type: "string",
      format: "",
    },
    force: {
      type: "string",
      format: "",
    },
    operationResponseType: "SLODeleteResponse",
  },
  "ServiceLevelObjectivesApi.V1.GetSLOCorrections": {
    sloId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SLOCorrectionListResponse",
  },
  "ServiceLevelObjectivesApi.V1.GetSLOHistory": {
    sloId: {
      type: "string",
      format: "",
    },
    fromTs: {
      type: "number",
      format: "int64",
    },
    toTs: {
      type: "number",
      format: "int64",
    },
    target: {
      type: "number",
      format: "double",
    },
    applyCorrection: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SLOHistoryResponse",
  },
  "ServiceLevelObjectiveCorrectionsApi.V1.ListSLOCorrection": {
    offset: {
      type: "number",
      format: "int64",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SLOCorrectionListResponse",
  },
  "ServiceLevelObjectiveCorrectionsApi.V1.CreateSLOCorrection": {
    body: {
      type: "SLOCorrectionCreateRequest",
      format: "",
    },
    operationResponseType: "SLOCorrectionResponse",
  },
  "ServiceLevelObjectiveCorrectionsApi.V1.GetSLOCorrection": {
    sloCorrectionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SLOCorrectionResponse",
  },
  "ServiceLevelObjectiveCorrectionsApi.V1.DeleteSLOCorrection": {
    sloCorrectionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ServiceLevelObjectiveCorrectionsApi.V1.UpdateSLOCorrection": {
    sloCorrectionId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SLOCorrectionUpdateRequest",
      format: "",
    },
    operationResponseType: "SLOCorrectionResponse",
  },
  "SyntheticsApi.V1.GetSyntheticsCIBatch": {
    batchId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsBatchDetails",
  },
  "SyntheticsApi.V1.ListLocations": {
    operationResponseType: "SyntheticsLocations",
  },
  "SyntheticsApi.V1.CreatePrivateLocation": {
    body: {
      type: "SyntheticsPrivateLocation",
      format: "",
    },
    operationResponseType: "SyntheticsPrivateLocationCreationResponse",
  },
  "SyntheticsApi.V1.GetPrivateLocation": {
    locationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsPrivateLocation",
  },
  "SyntheticsApi.V1.UpdatePrivateLocation": {
    locationId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsPrivateLocation",
      format: "",
    },
    operationResponseType: "SyntheticsPrivateLocation",
  },
  "SyntheticsApi.V1.DeletePrivateLocation": {
    locationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SyntheticsApi.V1.GetSyntheticsDefaultLocations": {
    operationResponseType: "Array<string>",
  },
  "SyntheticsApi.V1.ListTests": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SyntheticsListTestsResponse",
  },
  "SyntheticsApi.V1.CreateSyntheticsAPITest": {
    body: {
      type: "SyntheticsAPITest",
      format: "",
    },
    operationResponseType: "SyntheticsAPITest",
  },
  "SyntheticsApi.V1.GetAPITest": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsAPITest",
  },
  "SyntheticsApi.V1.UpdateAPITest": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsAPITest",
      format: "",
    },
    operationResponseType: "SyntheticsAPITest",
  },
  "SyntheticsApi.V1.CreateSyntheticsBrowserTest": {
    body: {
      type: "SyntheticsBrowserTest",
      format: "",
    },
    operationResponseType: "SyntheticsBrowserTest",
  },
  "SyntheticsApi.V1.GetBrowserTest": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsBrowserTest",
  },
  "SyntheticsApi.V1.UpdateBrowserTest": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsBrowserTest",
      format: "",
    },
    operationResponseType: "SyntheticsBrowserTest",
  },
  "SyntheticsApi.V1.GetBrowserTestLatestResults": {
    publicId: {
      type: "string",
      format: "",
    },
    fromTs: {
      type: "number",
      format: "int64",
    },
    toTs: {
      type: "number",
      format: "int64",
    },
    probeDc: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "SyntheticsGetBrowserTestLatestResultsResponse",
  },
  "SyntheticsApi.V1.GetBrowserTestResult": {
    publicId: {
      type: "string",
      format: "",
    },
    resultId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsBrowserTestResultFull",
  },
  "SyntheticsApi.V1.DeleteTests": {
    body: {
      type: "SyntheticsDeleteTestsPayload",
      format: "",
    },
    operationResponseType: "SyntheticsDeleteTestsResponse",
  },
  "SyntheticsApi.V1.CreateSyntheticsMobileTest": {
    body: {
      type: "SyntheticsMobileTest",
      format: "",
    },
    operationResponseType: "SyntheticsMobileTest",
  },
  "SyntheticsApi.V1.GetMobileTest": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsMobileTest",
  },
  "SyntheticsApi.V1.UpdateMobileTest": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsMobileTest",
      format: "",
    },
    operationResponseType: "SyntheticsMobileTest",
  },
  "SyntheticsApi.V1.SearchTests": {
    text: {
      type: "string",
      format: "",
    },
    includeFullConfig: {
      type: "boolean",
      format: "",
    },
    facetsOnly: {
      type: "boolean",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    count: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsListTestsResponse",
  },
  "SyntheticsApi.V1.TriggerTests": {
    body: {
      type: "SyntheticsTriggerBody",
      format: "",
    },
    operationResponseType: "SyntheticsTriggerCITestsResponse",
  },
  "SyntheticsApi.V1.TriggerCITests": {
    body: {
      type: "SyntheticsCITestBody",
      format: "",
    },
    operationResponseType: "SyntheticsTriggerCITestsResponse",
  },
  "SyntheticsApi.V1.FetchUptimes": {
    body: {
      type: "SyntheticsFetchUptimesPayload",
      format: "",
    },
    operationResponseType: "Array<SyntheticsTestUptime>",
  },
  "SyntheticsApi.V1.GetTest": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsTestDetailsWithoutSteps",
  },
  "SyntheticsApi.V1.PatchTest": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsPatchTestBody",
      format: "",
    },
    operationResponseType: "SyntheticsTestDetails",
  },
  "SyntheticsApi.V1.GetAPITestLatestResults": {
    publicId: {
      type: "string",
      format: "",
    },
    fromTs: {
      type: "number",
      format: "int64",
    },
    toTs: {
      type: "number",
      format: "int64",
    },
    probeDc: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "SyntheticsGetAPITestLatestResultsResponse",
  },
  "SyntheticsApi.V1.GetAPITestResult": {
    publicId: {
      type: "string",
      format: "",
    },
    resultId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsAPITestResultFull",
  },
  "SyntheticsApi.V1.UpdateTestPauseStatus": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsUpdateTestPauseStatusPayload",
      format: "",
    },
    operationResponseType: "boolean",
  },
  "SyntheticsApi.V1.ListGlobalVariables": {
    operationResponseType: "SyntheticsListGlobalVariablesResponse",
  },
  "SyntheticsApi.V1.CreateGlobalVariable": {
    body: {
      type: "SyntheticsGlobalVariableRequest",
      format: "",
    },
    operationResponseType: "SyntheticsGlobalVariable",
  },
  "SyntheticsApi.V1.GetGlobalVariable": {
    variableId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsGlobalVariable",
  },
  "SyntheticsApi.V1.EditGlobalVariable": {
    variableId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsGlobalVariableRequest",
      format: "",
    },
    operationResponseType: "SyntheticsGlobalVariable",
  },
  "SyntheticsApi.V1.DeleteGlobalVariable": {
    variableId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TagsApi.V1.ListHostTags": {
    source: {
      type: "string",
      format: "",
    },
    operationResponseType: "TagToHosts",
  },
  "TagsApi.V1.GetHostTags": {
    hostName: {
      type: "string",
      format: "",
    },
    source: {
      type: "string",
      format: "",
    },
    operationResponseType: "HostTags",
  },
  "TagsApi.V1.UpdateHostTags": {
    hostName: {
      type: "string",
      format: "",
    },
    source: {
      type: "string",
      format: "",
    },
    body: {
      type: "HostTags",
      format: "",
    },
    operationResponseType: "HostTags",
  },
  "TagsApi.V1.CreateHostTags": {
    hostName: {
      type: "string",
      format: "",
    },
    source: {
      type: "string",
      format: "",
    },
    body: {
      type: "HostTags",
      format: "",
    },
    operationResponseType: "HostTags",
  },
  "TagsApi.V1.DeleteHostTags": {
    hostName: {
      type: "string",
      format: "",
    },
    source: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "UsersApi.V1.ListUsers": {
    operationResponseType: "UserListResponse",
  },
  "UsersApi.V1.CreateUser": {
    body: {
      type: "User",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V1.GetUser": {
    userHandle: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V1.UpdateUser": {
    userHandle: {
      type: "string",
      format: "",
    },
    body: {
      type: "User",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V1.DisableUser": {
    userHandle: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserDisableResponse",
  },
  "AuthenticationApi.V1.Validate": {
    operationResponseType: "AuthenticationValidationResponse",
  },
  "FleetAutomationApi.V2.ListFleetAgentTracers": {
    agentKey: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    sortAttribute: {
      type: "string",
      format: "",
    },
    sortDescending: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "FleetTracersResponse",
  },
  "FleetAutomationApi.V2.CreateFleetSchedule": {
    body: {
      type: "FleetScheduleCreateRequest",
      format: "",
    },
    operationResponseType: "FleetScheduleResponse",
  },
  "FleetAutomationApi.V2.DeleteFleetSchedule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "FleetAutomationApi.V2.UpdateFleetSchedule": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "FleetSchedulePatchRequest",
      format: "",
    },
    operationResponseType: "FleetScheduleResponse",
  },
  "FleetAutomationApi.V2.TriggerFleetSchedule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "FleetDeploymentResponse",
  },
  "FleetAutomationApi.V2.ListFleetTracers": {
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    sortAttribute: {
      type: "string",
      format: "",
    },
    sortDescending: {
      type: "boolean",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    operationResponseType: "FleetTracersResponse",
  },
  "FleetAutomationApi.V2.ListFleetAgentVersionsV2": {
    operationResponseType: "FleetAgentVersionsV2Response",
  },
  "FleetAutomationApi.V2.ListFleetAgentsV2": {
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    filter: {
      type: "string",
      format: "",
    },
    tags: {
      type: "string",
      format: "",
    },
    sortAttribute: {
      type: "string",
      format: "",
    },
    sortDescending: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "FleetAgentsV2Response",
  },
  "FleetAutomationApi.V2.GetFleetAgentDetailV2": {
    agentKey: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "FleetAgentDetailV2Response",
  },
  "FleetAutomationApi.V2.ListFleetDeploymentsV2": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    ascending: {
      type: "boolean",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    operationResponseType: "FleetDeploymentsV2Response",
  },
  "FleetAutomationApi.V2.CreateFleetDeploymentConfigureV2": {
    body: {
      type: "FleetDeploymentConfigureV2CreateRequest",
      format: "",
    },
    operationResponseType: "FleetDeploymentConfigureV2DryRunResponse",
  },
  "FleetAutomationApi.V2.CreateFleetDeploymentUpgradeV2": {
    body: {
      type: "FleetDeploymentPackageUpgradeV2CreateRequest",
      format: "",
    },
    operationResponseType: "FleetDeploymentV2CreateResponse",
  },
  "FleetAutomationApi.V2.GetFleetDeploymentV2": {
    deploymentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "FleetDeploymentV2DetailResponse",
  },
  "FleetAutomationApi.V2.CancelFleetDeploymentV2": {
    deploymentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "FleetDeploymentV2CancelResponse",
  },
  "FleetAutomationApi.V2.ListFleetSchedulesV2": {
    operationResponseType: "FleetSchedulesV2Response",
  },
  "FleetAutomationApi.V2.GetFleetScheduleV2": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "FleetScheduleV2Response",
  },
  "AgentObservabilityApi.V2.ListLLMObsCustomEvalConfigs": {
    operationResponseType: "LLMObsCustomEvalConfigListResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsCustomEvalConfig": {
    evalName: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsCustomEvalConfigResponse",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsCustomEvalConfig": {
    evalName: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsCustomEvalConfigUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsCustomEvalConfig": {
    evalName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.GetLLMObsAnnotatedInteractionsByTraceIDs": {
    contentIds: {
      type: "Array<string>",
      format: "",
    },
    offset: {
      type: "number",
      format: "int32",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "LLMObsAnnotatedInteractionsByTraceResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsAnnotationQueues": {
    projectId: {
      type: "string",
      format: "",
    },
    queueIds: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "LLMObsAnnotationQueuesResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsAnnotationQueue": {
    body: {
      type: "LLMObsAnnotationQueueRequest",
      format: "",
    },
    operationResponseType: "LLMObsAnnotationQueueResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsAnnotationQueue": {
    queueId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsAnnotationQueue": {
    queueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsAnnotationQueueUpdateRequest",
      format: "",
    },
    operationResponseType: "LLMObsAnnotationQueueResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsAnnotatedInteractions": {
    queueId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsAnnotatedInteractionsResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsAnnotatedInteraction": {
    queueId: {
      type: "string",
      format: "",
    },
    interactionId: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    cursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsAnnotatedInteractionResponse",
  },
  "AgentObservabilityApi.V2.UpsertLLMObsAnnotations": {
    queueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsAnnotationsRequest",
      format: "",
    },
    operationResponseType: "LLMObsAnnotationsResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsAnnotations": {
    queueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDeleteAnnotationsRequest",
      format: "",
    },
    operationResponseType: "LLMObsDeleteAnnotationsResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsAnnotationQueueInteractions": {
    queueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsAnnotationQueueInteractionsRequest",
      format: "",
    },
    operationResponseType: "LLMObsAnnotationQueueInteractionsResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsAnnotationQueueInteractions": {
    queueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDeleteAnnotationQueueInteractionsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.GetLLMObsAnnotationQueueLabelSchema": {
    queueId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsAnnotationQueueLabelSchemaResponse",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsAnnotationQueueLabelSchema": {
    queueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsAnnotationQueueLabelSchemaUpdateRequest",
      format: "",
    },
    operationResponseType: "LLMObsAnnotationQueueLabelSchemaResponse",
  },
  "AgentObservabilityApi.V2.AggregateLLMObsExperimentation": {
    body: {
      type: "LLMObsExperimentationAnalyticsRequest",
      format: "",
    },
    operationResponseType: "LLMObsExperimentationAnalyticsResponse",
  },
  "AgentObservabilityApi.V2.SearchLLMObsExperimentation": {
    body: {
      type: "LLMObsExperimentationSearchRequest",
      format: "",
    },
    operationResponseType: "LLMObsExperimentationSearchResponse",
  },
  "AgentObservabilityApi.V2.SimpleSearchLLMObsExperimentation": {
    body: {
      type: "LLMObsExperimentationSimpleSearchRequest",
      format: "",
    },
    operationResponseType: "LLMObsExperimentationSimpleSearchResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsExperiments": {
    filterProjectId: {
      type: "string",
      format: "",
    },
    filterDatasetId: {
      type: "string",
      format: "",
    },
    filterId: {
      type: "string",
      format: "",
    },
    filterName: {
      type: "string",
      format: "",
    },
    filterExperiment: {
      type: "string",
      format: "",
    },
    filterMetadata: {
      type: "string",
      format: "",
    },
    filterParentExperimentId: {
      type: "string",
      format: "",
    },
    filterIsDeleted: {
      type: "boolean",
      format: "",
    },
    includeUserData: {
      type: "boolean",
      format: "",
    },
    includeDatasetNames: {
      type: "boolean",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "LLMObsExperimentsResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsExperiment": {
    body: {
      type: "LLMObsExperimentRequest",
      format: "",
    },
    operationResponseType: "LLMObsExperimentResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsExperiments": {
    body: {
      type: "LLMObsDeleteExperimentsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsExperiment": {
    experimentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsExperimentUpdateRequest",
      format: "",
    },
    operationResponseType: "LLMObsExperimentResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsExperimentEventsV1": {
    experimentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsExperimentSpansResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsExperimentEvents": {
    experimentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsExperimentEventsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.ListLLMObsIntegrationAccounts": {
    integration: {
      type: "LLMObsIntegrationName",
      format: "",
    },
    operationResponseType: "Array<LLMObsIntegrationAccount>",
  },
  "AgentObservabilityApi.V2.CreateLLMObsIntegrationInference": {
    integration: {
      type: "LLMObsIntegrationName",
      format: "",
    },
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsIntegrationInferenceRequest",
      format: "",
    },
    operationResponseType: "LLMObsIntegrationInferenceResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsIntegrationModels": {
    integration: {
      type: "LLMObsIntegrationName",
      format: "",
    },
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "Array<LLMObsIntegrationModel>",
  },
  "AgentObservabilityApi.V2.ListLLMObsProjects": {
    filterId: {
      type: "string",
      format: "",
    },
    filterName: {
      type: "string",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "LLMObsProjectsResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsProject": {
    body: {
      type: "LLMObsProjectRequest",
      format: "",
    },
    operationResponseType: "LLMObsProjectResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsProjects": {
    body: {
      type: "LLMObsDeleteProjectsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsProject": {
    projectId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsProjectUpdateRequest",
      format: "",
    },
    operationResponseType: "LLMObsProjectResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsPrompts": {
    filterPromptId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsPromptsResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsPrompt": {
    body: {
      type: "LLMObsCreatePromptRequest",
      format: "",
    },
    operationResponseType: "LLMObsCreatePromptResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsPrompt": {
    promptId: {
      type: "string",
      format: "",
    },
    label: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsPromptSDKResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsPrompt": {
    promptId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsDeletedPromptResponse",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsPrompt": {
    promptId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsUpdatePromptRequest",
      format: "",
    },
    operationResponseType: "LLMObsPromptResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsPromptVersions": {
    promptId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsPromptVersionsResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsPromptVersion": {
    promptId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsCreatePromptVersionRequest",
      format: "",
    },
    operationResponseType: "LLMObsPromptVersionResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsPromptVersion": {
    promptId: {
      type: "string",
      format: "",
    },
    version: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "LLMObsPromptVersionResponse",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsPromptVersion": {
    promptId: {
      type: "string",
      format: "",
    },
    version: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "LLMObsUpdatePromptVersionRequest",
      format: "",
    },
    operationResponseType: "LLMObsPromptVersionResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsSpans": {
    filterFrom: {
      type: "string",
      format: "",
    },
    filterTo: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterSpanId: {
      type: "string",
      format: "",
    },
    filterTraceId: {
      type: "string",
      format: "",
    },
    filterSpanKind: {
      type: "string",
      format: "",
    },
    filterSpanName: {
      type: "string",
      format: "",
    },
    filterMlApp: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    includeAttachments: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "LLMObsSpansResponse",
  },
  "AgentObservabilityApi.V2.SearchLLMObsSpans": {
    body: {
      type: "LLMObsSearchSpansRequest",
      format: "",
    },
    operationResponseType: "LLMObsSpansResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsPatternsClusteredPoints": {
    topicId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageToken: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsPatternsClusteredPointsResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsPatternsConfigs": {
    operationResponseType: "LLMObsPatternsConfigsResponse",
  },
  "AgentObservabilityApi.V2.UpsertLLMObsPatternsConfig": {
    body: {
      type: "LLMObsPatternsConfigUpsertRequest",
      format: "",
    },
    operationResponseType: "LLMObsPatternsConfigResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsPatternsConfig": {
    operationResponseType: "LLMObsPatternsConfigResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsPatternsConfig": {
    configId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.ListLLMObsPatternsRuns": {
    configId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsPatternsRunsResponse",
  },
  "AgentObservabilityApi.V2.TriggerLLMObsPatterns": {
    body: {
      type: "LLMObsPatternsTriggerRequest",
      format: "",
    },
    operationResponseType: "LLMObsPatternsTriggerResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsPatternsRunStatus": {
    configId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsPatternsRunStatusResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsPatternsTemplates": {
    operationResponseType: "LLMObsPatternsTemplatesResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsPatternsTopics": {
    configId: {
      type: "string",
      format: "",
    },
    runId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsPatternsTopicsResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsPatternsTopicsWithClusteredPoints": {
    configId: {
      type: "string",
      format: "",
    },
    runId: {
      type: "string",
      format: "",
    },
    includeMetrics: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "LLMObsPatternsTopicsWithClusteredPointsResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsDatasets": {
    projectId: {
      type: "string",
      format: "",
    },
    filterName: {
      type: "string",
      format: "",
    },
    filterId: {
      type: "string",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "LLMObsDatasetsResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsDataset": {
    projectId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDatasetRequest",
      format: "",
    },
    operationResponseType: "LLMObsDatasetResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsDatasets": {
    projectId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDeleteDatasetsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsDataset": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDatasetUpdateRequest",
      format: "",
    },
    operationResponseType: "LLMObsDatasetResponse",
  },
  "AgentObservabilityApi.V2.BatchUpdateLLMObsDataset": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDatasetBatchUpdateRequest",
      format: "",
    },
    operationResponseType: "LLMObsDatasetRecordsMutationResponse",
  },
  "AgentObservabilityApi.V2.CloneLLMObsDataset": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDatasetCloneRequest",
      format: "",
    },
    operationResponseType: "LLMObsDatasetResponse",
  },
  "AgentObservabilityApi.V2.GetLLMObsDatasetDraftState": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsDatasetDraftStateResponse",
  },
  "AgentObservabilityApi.V2.LockLLMObsDatasetDraftState": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsDatasetDraftStateResponse",
  },
  "AgentObservabilityApi.V2.UnlockLLMObsDatasetDraftState": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.ExportLLMObsDataset": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    format: {
      type: "LLMObsDatasetExportFormat",
      format: "",
    },
    version: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "string",
  },
  "AgentObservabilityApi.V2.ListLLMObsDatasetRecords": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    filterVersion: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "LLMObsDatasetRecordsListResponse",
  },
  "AgentObservabilityApi.V2.CreateLLMObsDatasetRecords": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDatasetRecordsRequest",
      format: "",
    },
    operationResponseType: "LLMObsDatasetRecordsMutationResponse",
  },
  "AgentObservabilityApi.V2.UpdateLLMObsDatasetRecords": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDatasetRecordsUpdateRequest",
      format: "",
    },
    operationResponseType: "LLMObsDatasetRecordsMutationResponse",
  },
  "AgentObservabilityApi.V2.DeleteLLMObsDatasetRecords": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDeleteDatasetRecordsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.RestoreLLMObsDatasetVersion": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LLMObsDatasetRestoreVersionRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.ListLLMObsDatasetVersions": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsDatasetVersionsResponse",
  },
  "AgentObservabilityApi.V2.ListLLMObsExperimentEventsV2": {
    experimentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsExperimentEventsV2Response",
  },
  "AgentObservabilityApi.V2.UploadLLMObsDatasetRecordsFile": {
    projectId: {
      type: "string",
      format: "",
    },
    datasetId: {
      type: "string",
      format: "",
    },
    deduplicate: {
      type: "boolean",
      format: "",
    },
    overwrite: {
      type: "boolean",
      format: "",
    },
    tags: {
      type: "Array<string>",
      format: "",
    },
    includeUserData: {
      type: "boolean",
      format: "",
    },
    file: {
      type: "HttpFile",
      format: "binary",
    },
    operationResponseType: "{}",
  },
  "AgentObservabilityApi.V2.ListLLMObsExperimentEvents": {
    experimentId: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "LLMObsExperimentEventsV2Response",
  },
  "ActionsDatastoresApi.V2.ListDatastores": {
    operationResponseType: "DatastoreArray",
  },
  "ActionsDatastoresApi.V2.CreateDatastore": {
    body: {
      type: "CreateAppsDatastoreRequest",
      format: "",
    },
    operationResponseType: "CreateAppsDatastoreResponse",
  },
  "ActionsDatastoresApi.V2.GetDatastore": {
    datastoreId: {
      type: "string",
      format: "",
    },
    operationResponseType: "Datastore",
  },
  "ActionsDatastoresApi.V2.DeleteDatastore": {
    datastoreId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ActionsDatastoresApi.V2.UpdateDatastore": {
    datastoreId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateAppsDatastoreRequest",
      format: "",
    },
    operationResponseType: "Datastore",
  },
  "ActionsDatastoresApi.V2.ListDatastoreItems": {
    datastoreId: {
      type: "string",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    itemKey: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ItemApiPayloadArray",
  },
  "ActionsDatastoresApi.V2.DeleteDatastoreItem": {
    datastoreId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DeleteAppsDatastoreItemRequest",
      format: "",
    },
    operationResponseType: "DeleteAppsDatastoreItemResponse",
  },
  "ActionsDatastoresApi.V2.UpdateDatastoreItem": {
    datastoreId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateAppsDatastoreItemRequest",
      format: "",
    },
    operationResponseType: "ItemApiPayload",
  },
  "ActionsDatastoresApi.V2.BulkWriteDatastoreItems": {
    datastoreId: {
      type: "string",
      format: "",
    },
    body: {
      type: "BulkPutAppsDatastoreItemsRequest",
      format: "",
    },
    operationResponseType: "PutAppsDatastoreItemResponseArray",
  },
  "ActionsDatastoresApi.V2.BulkDeleteDatastoreItems": {
    datastoreId: {
      type: "string",
      format: "",
    },
    body: {
      type: "BulkDeleteAppsDatastoreItemsRequest",
      format: "",
    },
    operationResponseType: "DeleteAppsDatastoreItemResponseArray",
  },
  "ActionConnectionApi.V2.ListAppKeyRegistrations": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListAppKeyRegistrationsResponse",
  },
  "ActionConnectionApi.V2.GetAppKeyRegistration": {
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetAppKeyRegistrationResponse",
  },
  "ActionConnectionApi.V2.RegisterAppKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RegisterAppKeyResponse",
  },
  "ActionConnectionApi.V2.UnregisterAppKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ActionConnectionApi.V2.CreateActionConnection": {
    body: {
      type: "CreateActionConnectionRequest",
      format: "",
    },
    operationResponseType: "CreateActionConnectionResponse",
  },
  "ActionConnectionApi.V2.GetActionConnection": {
    connectionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetActionConnectionResponse",
  },
  "ActionConnectionApi.V2.DeleteActionConnection": {
    connectionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ActionConnectionApi.V2.UpdateActionConnection": {
    connectionId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateActionConnectionRequest",
      format: "",
    },
    operationResponseType: "UpdateActionConnectionResponse",
  },
  "ExecutionPolicyApi.V2.ListExecutionPolicies": {
    pageSize: {
      type: "number",
      format: "int32",
    },
    pageNumber: {
      type: "number",
      format: "int32",
    },
    filterName: {
      type: "string",
      format: "",
    },
    filterIds: {
      type: "Array<string>",
      format: "",
    },
    filterIntegration: {
      type: "Array<ExecutionPolicyIntegration>",
      format: "",
    },
    filterEffects: {
      type: "Array<ExecutionPolicyEffect>",
      format: "",
    },
    filterCreatorIds: {
      type: "Array<string>",
      format: "",
    },
    sort: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "ExecutionPolicyListResponse",
  },
  "ExecutionPolicyApi.V2.CreateExecutionPolicy": {
    body: {
      type: "ExecutionPolicyCreateRequest",
      format: "",
    },
    operationResponseType: "ExecutionPolicyResponse",
  },
  "ExecutionPolicyApi.V2.GetExecutionPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExecutionPolicyResponse",
  },
  "ExecutionPolicyApi.V2.UpdateExecutionPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ExecutionPolicyUpdateRequest",
      format: "",
    },
    operationResponseType: "ExecutionPolicyResponse",
  },
  "ExecutionPolicyApi.V2.DeleteExecutionPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentHealthApi.V2.ListAgentHealthHostIssues": {
    resourceId: {
      type: "string",
      format: "",
    },
    agentType: {
      type: "AgentHealthAgentType",
      format: "",
    },
    operationResponseType: "AgentHealthHostIssuesResponse",
  },
  "AgentHealthApi.V2.ListAgentHealthIssues": {
    countBy: {
      type: "AgentHealthIssuesCountBy",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    filterSeverity: {
      type: "string",
      format: "",
    },
    filterCategory: {
      type: "string",
      format: "",
    },
    filterIssueType: {
      type: "string",
      format: "",
    },
    filterResourceKind: {
      type: "string",
      format: "",
    },
    filterResourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AgentHealthIssuesResponse",
  },
  "AgentHealthApi.V2.GetAgentHealthIssue": {
    issueId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AgentHealthIssueResponse",
  },
  "AgentlessScanningApi.V2.ListAwsScanOptions": {
    operationResponseType: "AwsScanOptionsListResponse",
  },
  "AgentlessScanningApi.V2.CreateAwsScanOptions": {
    body: {
      type: "AwsScanOptionsCreateRequest",
      format: "",
    },
    operationResponseType: "AwsScanOptionsResponse",
  },
  "AgentlessScanningApi.V2.GetAwsScanOptions": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AwsScanOptionsResponse",
  },
  "AgentlessScanningApi.V2.DeleteAwsScanOptions": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentlessScanningApi.V2.UpdateAwsScanOptions": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AwsScanOptionsUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentlessScanningApi.V2.ListAzureScanOptions": {
    operationResponseType: "AzureScanOptionsArray",
  },
  "AgentlessScanningApi.V2.CreateAzureScanOptions": {
    body: {
      type: "AzureScanOptions",
      format: "",
    },
    operationResponseType: "AzureScanOptions",
  },
  "AgentlessScanningApi.V2.GetAzureScanOptions": {
    subscriptionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AzureScanOptions",
  },
  "AgentlessScanningApi.V2.DeleteAzureScanOptions": {
    subscriptionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentlessScanningApi.V2.UpdateAzureScanOptions": {
    subscriptionId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AzureScanOptionsInputUpdate",
      format: "",
    },
    operationResponseType: "AzureScanOptions",
  },
  "AgentlessScanningApi.V2.ListGcpScanOptions": {
    operationResponseType: "GcpScanOptionsArray",
  },
  "AgentlessScanningApi.V2.CreateGcpScanOptions": {
    body: {
      type: "GcpScanOptions",
      format: "",
    },
    operationResponseType: "GcpScanOptions",
  },
  "AgentlessScanningApi.V2.GetGcpScanOptions": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GcpScanOptions",
  },
  "AgentlessScanningApi.V2.DeleteGcpScanOptions": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AgentlessScanningApi.V2.UpdateGcpScanOptions": {
    projectId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GcpScanOptionsInputUpdate",
      format: "",
    },
    operationResponseType: "GcpScanOptions",
  },
  "AgentlessScanningApi.V2.ListAwsOnDemandTasks": {
    operationResponseType: "AwsOnDemandListResponse",
  },
  "AgentlessScanningApi.V2.CreateAwsOnDemandTask": {
    body: {
      type: "AwsOnDemandCreateRequest",
      format: "",
    },
    operationResponseType: "AwsOnDemandResponse",
  },
  "AgentlessScanningApi.V2.GetAwsOnDemandTask": {
    taskId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AwsOnDemandResponse",
  },
  "AIGuardApi.V2.EvaluateAIGuardRequest": {
    body: {
      type: "AIGuardEvaluateRequest",
      format: "",
    },
    operationResponseType: "AIGuardEvaluateResponse",
  },
  "DeliveryPerformanceApi.V2.CreateAIImpactUserActivity": {
    body: {
      type: "AIImpactUserActivityRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DeliveryPerformanceApi.V2.CreateDORADeployment": {
    body: {
      type: "DORADeploymentRequest",
      format: "",
    },
    operationResponseType: "DORADeploymentResponse",
  },
  "DeliveryPerformanceApi.V2.DeleteDORADeployment": {
    deploymentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DeliveryPerformanceApi.V2.ListDORADeployments": {
    body: {
      type: "DORAListDeploymentsRequest",
      format: "",
    },
    operationResponseType: "DORADeploymentsListResponse",
  },
  "DeliveryPerformanceApi.V2.PatchDORADeploymentByVersion": {
    body: {
      type: "DORADeploymentPatchByVersionRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DeliveryPerformanceApi.V2.GetDORADeployment": {
    deploymentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DORADeploymentFetchResponse",
  },
  "DeliveryPerformanceApi.V2.PatchDORADeployment": {
    deploymentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DORADeploymentPatchRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DeliveryPerformanceApi.V2.CreateDORAFailure": {
    body: {
      type: "DORAFailureRequest",
      format: "",
    },
    operationResponseType: "DORAFailureResponse",
  },
  "DeliveryPerformanceApi.V2.DeleteDORAFailure": {
    failureId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DeliveryPerformanceApi.V2.ListDORAFailures": {
    body: {
      type: "DORAListFailuresRequest",
      format: "",
    },
    operationResponseType: "DORAFailuresListResponse",
  },
  "DeliveryPerformanceApi.V2.GetDORAFailure": {
    failureId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DORAFailureFetchResponse",
  },
  "DeliveryPerformanceApi.V2.CreateDORAIncident": {
    body: {
      type: "DORAFailureRequest",
      format: "",
    },
    operationResponseType: "DORAFailureResponse",
  },
  "AnnotationsApi.V2.ListAnnotations": {
    pageId: {
      type: "string",
      format: "",
    },
    startTime: {
      type: "number",
      format: "int64",
    },
    endTime: {
      type: "number",
      format: "int64",
    },
    widgetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AnnotationsResponse",
  },
  "AnnotationsApi.V2.CreateAnnotation": {
    body: {
      type: "AnnotationCreateRequest",
      format: "",
    },
    operationResponseType: "AnnotationResponse",
  },
  "AnnotationsApi.V2.GetPageAnnotations": {
    pageId: {
      type: "string",
      format: "",
    },
    startTime: {
      type: "number",
      format: "int64",
    },
    endTime: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "PageAnnotationsResponse",
  },
  "AnnotationsApi.V2.UpdateAnnotation": {
    annotationId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AnnotationUpdateRequest",
      format: "",
    },
    operationResponseType: "AnnotationResponse",
  },
  "AnnotationsApi.V2.DeleteAnnotation": {
    annotationId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "UsersApi.V2.AnonymizeUsers": {
    body: {
      type: "AnonymizeUsersRequest",
      format: "",
    },
    operationResponseType: "AnonymizeUsersResponse",
  },
  "UsersApi.V2.GetCurrentUser": {
    operationResponseType: "UserResponse",
  },
  "UsersApi.V2.UpdateCurrentUser": {
    body: {
      type: "UserUpdateRequest",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V2.SendInvitations": {
    body: {
      type: "UserInvitationsRequest",
      format: "",
    },
    operationResponseType: "UserInvitationsResponse",
  },
  "UsersApi.V2.GetInvitation": {
    userInvitationUuid: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserInvitationResponse",
  },
  "UsersApi.V2.ListUsers": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    sortDir: {
      type: "QuerySortOrder",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsersResponse",
  },
  "UsersApi.V2.CreateUser": {
    body: {
      type: "UserCreateRequest",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V2.GetUser": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V2.DisableUser": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "UsersApi.V2.UpdateUser": {
    userId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UserUpdateRequest",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V2.GetUserIdentityProviders": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserOverrideIdentityProvidersResponse",
  },
  "UsersApi.V2.DeleteUserInvitations": {
    userId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "UsersApi.V2.ListUserOrganizations": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "UsersApi.V2.ListUserPermissions": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "PermissionsResponse",
  },
  "UsersApi.V2.UpdateUserIdentityProviders": {
    userId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateUserIdentityProvidersRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "KeyManagementApi.V2.ListAPIKeys": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "APIKeysSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterCreatedAtStart: {
      type: "string",
      format: "",
    },
    filterCreatedAtEnd: {
      type: "string",
      format: "",
    },
    filterModifiedAtStart: {
      type: "string",
      format: "",
    },
    filterModifiedAtEnd: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    filterRemoteConfigReadEnabled: {
      type: "boolean",
      format: "",
    },
    filterCategory: {
      type: "string",
      format: "",
    },
    operationResponseType: "APIKeysResponse",
  },
  "KeyManagementApi.V2.CreateAPIKey": {
    body: {
      type: "APIKeyCreateRequest",
      format: "",
    },
    operationResponseType: "APIKeyResponse",
  },
  "KeyManagementApi.V2.GetAPIKey": {
    apiKeyId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "APIKeyResponse",
  },
  "KeyManagementApi.V2.DeleteAPIKey": {
    apiKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "KeyManagementApi.V2.UpdateAPIKey": {
    apiKeyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "APIKeyUpdateRequest",
      format: "",
    },
    operationResponseType: "APIKeyResponse",
  },
  "KeyManagementApi.V2.ListApplicationKeys": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "ApplicationKeysSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterCreatedAtStart: {
      type: "string",
      format: "",
    },
    filterCreatedAtEnd: {
      type: "string",
      format: "",
    },
    filterOwnedBy: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListApplicationKeysResponse",
  },
  "KeyManagementApi.V2.GetApplicationKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V2.DeleteApplicationKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "KeyManagementApi.V2.UpdateApplicationKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationKeyUpdateRequest",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V2.ListCurrentUserApplicationKeys": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "ApplicationKeysSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterCreatedAtStart: {
      type: "string",
      format: "",
    },
    filterCreatedAtEnd: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListApplicationKeysResponse",
  },
  "KeyManagementApi.V2.CreateCurrentUserApplicationKey": {
    body: {
      type: "ApplicationKeyCreateRequest",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V2.GetCurrentUserApplicationKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V2.DeleteCurrentUserApplicationKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "KeyManagementApi.V2.UpdateCurrentUserApplicationKey": {
    appKeyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationKeyUpdateRequest",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "KeyManagementApi.V2.ListPersonalAccessTokens": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "PersonalAccessTokensSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterOwnedBy: {
      type: "Array<string>",
      format: "",
    },
    filterLeaked: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "Array<PersonalAccessTokensIncludeQueryParameterItem>",
      format: "",
    },
    operationResponseType: "ListPersonalAccessTokensResponse",
  },
  "KeyManagementApi.V2.CreatePersonalAccessToken": {
    body: {
      type: "PersonalAccessTokenCreateRequest",
      format: "",
    },
    operationResponseType: "PersonalAccessTokenCreateResponse",
  },
  "KeyManagementApi.V2.GetPersonalAccessToken": {
    tokenId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<PersonalAccessTokensIncludeQueryParameterItem>",
      format: "",
    },
    operationResponseType: "PersonalAccessTokenResponse",
  },
  "KeyManagementApi.V2.RevokePersonalAccessToken": {
    tokenId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "KeyManagementApi.V2.UpdatePersonalAccessToken": {
    tokenId: {
      type: "string",
      format: "",
    },
    body: {
      type: "PersonalAccessTokenUpdateRequest",
      format: "",
    },
    operationResponseType: "UpdatedPersonalAccessTokenResponse",
  },
  "KeyManagementApi.V2.Validate": {
    operationResponseType: "ValidateV2Response",
  },
  "KeyManagementApi.V2.ValidateAPIKey": {
    operationResponseType: "ValidateAPIKeyResponse",
  },
  "APIManagementApi.V2.ListAPIs": {
    query: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListAPIsResponse",
  },
  "APIManagementApi.V2.DeleteOpenAPI": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "APIManagementApi.V2.GetOpenAPI": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "HttpFile",
  },
  "APIManagementApi.V2.UpdateOpenAPI": {
    id: {
      type: "string",
      format: "",
    },
    openapiSpecFile: {
      type: "HttpFile",
      format: "binary",
    },
    operationResponseType: "UpdateOpenAPIResponse",
  },
  "APIManagementApi.V2.CreateOpenAPI": {
    openapiSpecFile: {
      type: "HttpFile",
      format: "binary",
    },
    operationResponseType: "CreateOpenAPIResponse",
  },
  "SpansMetricsApi.V2.ListSpansMetrics": {
    operationResponseType: "SpansMetricsResponse",
  },
  "SpansMetricsApi.V2.CreateSpansMetric": {
    body: {
      type: "SpansMetricCreateRequest",
      format: "",
    },
    operationResponseType: "SpansMetricResponse",
  },
  "SpansMetricsApi.V2.GetSpansMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SpansMetricResponse",
  },
  "SpansMetricsApi.V2.DeleteSpansMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SpansMetricsApi.V2.UpdateSpansMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SpansMetricUpdateRequest",
      format: "",
    },
    operationResponseType: "SpansMetricResponse",
  },
  "APMRetentionFiltersApi.V2.ListApmRetentionFilters": {
    operationResponseType: "RetentionFiltersResponse",
  },
  "APMRetentionFiltersApi.V2.CreateApmRetentionFilter": {
    body: {
      type: "RetentionFilterCreateRequest",
      format: "",
    },
    operationResponseType: "RetentionFilterCreateResponse",
  },
  "APMRetentionFiltersApi.V2.ReorderApmRetentionFilters": {
    body: {
      type: "ReorderRetentionFiltersRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "APMRetentionFiltersApi.V2.GetApmRetentionFilter": {
    filterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RetentionFilterResponse",
  },
  "APMRetentionFiltersApi.V2.UpdateApmRetentionFilter": {
    filterId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RetentionFilterUpdateRequest",
      format: "",
    },
    operationResponseType: "RetentionFilterResponse",
  },
  "APMRetentionFiltersApi.V2.DeleteApmRetentionFilter": {
    filterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "APMApi.V2.GetServiceList": {
    filterEnv: {
      type: "string",
      format: "",
    },
    operationResponseType: "ServiceList",
  },
  "AppBuilderApi.V2.ListApps": {
    limit: {
      type: "number",
      format: "int64",
    },
    page: {
      type: "number",
      format: "int64",
    },
    filterUserName: {
      type: "string",
      format: "",
    },
    filterUserUuid: {
      type: "string",
      format: "uuid",
    },
    filterName: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterDeployed: {
      type: "boolean",
      format: "",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterFavorite: {
      type: "boolean",
      format: "",
    },
    filterSelfService: {
      type: "boolean",
      format: "",
    },
    sort: {
      type: "Array<AppsSortField>",
      format: "",
    },
    operationResponseType: "ListAppsResponse",
  },
  "AppBuilderApi.V2.CreateApp": {
    body: {
      type: "CreateAppRequest",
      format: "",
    },
    operationResponseType: "CreateAppResponse",
  },
  "AppBuilderApi.V2.DeleteApps": {
    body: {
      type: "DeleteAppsRequest",
      format: "",
    },
    operationResponseType: "DeleteAppsResponse",
  },
  "AppBuilderApi.V2.GetApp": {
    appId: {
      type: "string",
      format: "uuid",
    },
    version: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetAppResponse",
  },
  "AppBuilderApi.V2.DeleteApp": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "DeleteAppResponse",
  },
  "AppBuilderApi.V2.UpdateApp": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateAppRequest",
      format: "",
    },
    operationResponseType: "UpdateAppResponse",
  },
  "AppBuilderApi.V2.PublishApp": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "PublishAppResponse",
  },
  "AppBuilderApi.V2.UnpublishApp": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "UnpublishAppResponse",
  },
  "AppBuilderApi.V2.UpdateAppFavorite": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateAppFavoriteRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AppBuilderApi.V2.UpdateProtectionLevel": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateAppProtectionLevelRequest",
      format: "",
    },
    operationResponseType: "UpdateAppResponse",
  },
  "AppBuilderApi.V2.CreatePublishRequest": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CreatePublishRequestRequest",
      format: "",
    },
    operationResponseType: "PublishAppResponse",
  },
  "AppBuilderApi.V2.RevertApp": {
    appId: {
      type: "string",
      format: "uuid",
    },
    version: {
      type: "string",
      format: "",
    },
    operationResponseType: "UpdateAppResponse",
  },
  "AppBuilderApi.V2.UpdateAppSelfService": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateAppSelfServiceRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AppBuilderApi.V2.UpdateAppTags": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateAppTagsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AppBuilderApi.V2.UpdateAppVersionName": {
    appId: {
      type: "string",
      format: "uuid",
    },
    version: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateAppVersionNameRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AppBuilderApi.V2.ListAppVersions": {
    appId: {
      type: "string",
      format: "uuid",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    page: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListAppVersionsResponse",
  },
  "AppBuilderApi.V2.GetBlueprint": {
    blueprintId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "GetBlueprintResponse",
  },
  "AppBuilderApi.V2.ListBlueprints": {
    limit: {
      type: "number",
      format: "int64",
    },
    page: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListBlueprintsResponse",
  },
  "AppBuilderApi.V2.GetBlueprintsByIntegrationId": {
    integrationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetBlueprintsResponse",
  },
  "AppBuilderApi.V2.GetBlueprintsBySlugs": {
    slugs: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetBlueprintsResponse",
  },
  "AppBuilderApi.V2.ListTags": {
    operationResponseType: "AppBuilderListTagsResponse",
  },
  "AuditApi.V2.ListAuditLogs": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    sort: {
      type: "AuditLogsSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "AuditLogsEventsResponse",
  },
  "AuditApi.V2.SearchAuditLogs": {
    body: {
      type: "AuditLogsSearchEventsRequest",
      format: "",
    },
    operationResponseType: "AuditLogsEventsResponse",
  },
  "AuthNMappingsApi.V2.ListAuthNMappings": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "AuthNMappingsSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    resourceType: {
      type: "AuthNMappingResourceType",
      format: "",
    },
    operationResponseType: "AuthNMappingsResponse",
  },
  "AuthNMappingsApi.V2.CreateAuthNMapping": {
    body: {
      type: "AuthNMappingCreateRequest",
      format: "",
    },
    operationResponseType: "AuthNMappingResponse",
  },
  "AuthNMappingsApi.V2.GetAuthNMapping": {
    authnMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AuthNMappingResponse",
  },
  "AuthNMappingsApi.V2.DeleteAuthNMapping": {
    authnMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AuthNMappingsApi.V2.UpdateAuthNMapping": {
    authnMappingId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AuthNMappingUpdateRequest",
      format: "",
    },
    operationResponseType: "AuthNMappingResponse",
  },
  "BitsAIApi.V2.ListInvestigations": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    filterMonitorId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListInvestigationsResponse",
  },
  "BitsAIApi.V2.TriggerInvestigation": {
    body: {
      type: "TriggerInvestigationRequest",
      format: "",
    },
    operationResponseType: "TriggerInvestigationResponse",
  },
  "BitsAIApi.V2.GetInvestigation": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetInvestigationResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayBudgets": {
    operationResponseType: "AiGatewayBudgetListResponse",
  },
  "AIGatewayApi.V2.CreateAiGatewayBudget": {
    body: {
      type: "AiGatewayBudgetCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayBudgetResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayBudget": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AiGatewayBudgetResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayBudget": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.UpdateAiGatewayBudget": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AiGatewayBudgetUpdateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayBudgetResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayBudgetCurrentPeriod": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AiGatewayBudgetPeriodResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayBudgetInstances": {
    id: {
      type: "string",
      format: "uuid",
    },
    window: {
      type: "Date",
      format: "date-time",
    },
    splitDim: {
      type: "Array<string>",
      format: "",
    },
    sort: {
      type: "AiGatewayBudgetInstanceSort",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AiGatewayBudgetInstanceListResponse",
  },
  "AIGatewayApi.V2.OverrideAiGatewayBudgetInstanceCapacity": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AiGatewayBudgetInstanceCapacityOverrideRequest",
      format: "",
    },
    operationResponseType: "AiGatewayBudgetInstanceResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayBudgetInstanceDimensions": {
    id: {
      type: "string",
      format: "uuid",
    },
    window: {
      type: "Date",
      format: "date-time",
    },
    splitDim: {
      type: "Array<string>",
      format: "",
    },
    dim: {
      type: "Array<string>",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    value: {
      type: "Array<string>",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AiGatewayBudgetInstanceDimensionListResponse",
  },
  "AIGatewayApi.V2.ResetAiGatewayBudgetInstanceSpend": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AiGatewayBudgetInstanceResetRequest",
      format: "",
    },
    operationResponseType: "AiGatewayBudgetInstanceResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayBudgetInstancesSummary": {
    id: {
      type: "string",
      format: "uuid",
    },
    window: {
      type: "Date",
      format: "date-time",
    },
    splitDim: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "AiGatewayBudgetInstancesSummaryResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayDataCaptureConfiguration": {
    operationResponseType: "AiGatewayCaptureConfigurationResponse",
  },
  "AIGatewayApi.V2.CreateAiGatewayDataCaptureOverride": {
    body: {
      type: "AiGatewayCaptureCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayCaptureOverrideResponse",
  },
  "AIGatewayApi.V2.UpdateAiGatewayDataCaptureOverride": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AiGatewayCaptureUpdateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayCaptureOverrideResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayDataCaptureOverride": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AiGatewayCaptureDeleteRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.GetAiGatewayGovernance": {
    operationResponseType: "AiGatewayGovernanceResponse",
  },
  "AIGatewayApi.V2.UpdateAiGatewayGovernance": {
    body: {
      type: "AiGatewayGovernanceReplaceRequest",
      format: "",
    },
    operationResponseType: "AiGatewayGovernanceResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayModelGroups": {
    operationResponseType: "AiGatewayModelGroupListResponse",
  },
  "AIGatewayApi.V2.CreateAiGatewayModelGroup": {
    body: {
      type: "AiGatewayModelGroupCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelGroupResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayModelGroup": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiGatewayModelGroupResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayModelGroup": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.UpdateAiGatewayModelGroup": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiGatewayModelGroupUpdateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelGroupResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayModelsByCanonical": {
    operationResponseType: "AiGatewayModelsByCanonicalListResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayPolicies": {
    userId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AiGatewayPolicyListResponse",
  },
  "AIGatewayApi.V2.UpsertAiGatewayPolicy": {
    userId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AiGatewayPolicyRequest",
      format: "",
    },
    operationResponseType: "AiGatewayPolicyResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayPolicy": {
    inbound: {
      type: "string",
      format: "",
    },
    userId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AiGatewayPolicyResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayPolicy": {
    inbound: {
      type: "string",
      format: "",
    },
    userId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.ListAiGatewayProviderModels": {
    integrationType: {
      type: "string",
      format: "",
    },
    integrationAccountId: {
      type: "string",
      format: "",
    },
    projectId: {
      type: "string",
      format: "",
    },
    location: {
      type: "string",
      format: "",
    },
    bedrockRegion: {
      type: "string",
      format: "",
    },
    foundryResourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiGatewayDiscoveredModelListResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayProviders": {
    operationResponseType: "AiGatewayProviderListResponse",
  },
  "AIGatewayApi.V2.CreateAiGatewayProvider": {
    body: {
      type: "AiGatewayProviderCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayProviderResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayProvider": {
    id: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AiGatewayProviderResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayProvider": {
    id: {
      type: "number",
      format: "int64",
    },
    force: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.UpdateAiGatewayProvider": {
    id: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "AiGatewayProviderUpdateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayProviderResponse",
  },
  "AIGatewayApi.V2.DeleteAIGatewayModelByCanonical": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.UpdateAIGatewayModelByCanonical": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiGatewayModelUpdateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelCatalogEntryResponse",
  },
  "AIGatewayApi.V2.GetAIGatewayModelPricingByCanonical": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiGatewayModelPricingResponse",
  },
  "AIGatewayApi.V2.UpdateAIGatewayModelPricingByCanonical": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiGatewayModelPricingRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelPricingResponse",
  },
  "AIGatewayApi.V2.DeleteAIGatewayModelPricingByCanonical": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.ListAiGatewayModels": {
    providerId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AiGatewayModelCatalogEntryListResponse",
  },
  "AIGatewayApi.V2.CreateAiGatewayModel": {
    providerId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "AiGatewayModelCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelCatalogEntryResponse",
  },
  "AIGatewayApi.V2.BulkCreateAiGatewayModels": {
    providerId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "AiGatewayModelsBulkCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelCatalogEntryListResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayModel": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.UpdateAiGatewayModel": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiGatewayModelUpdateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelCatalogEntryResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayModelPricing": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiGatewayModelPricingResponse",
  },
  "AIGatewayApi.V2.UpdateAiGatewayModelPricing": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiGatewayModelPricingRequest",
      format: "",
    },
    operationResponseType: "AiGatewayModelPricingResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayModelPricing": {
    providerId: {
      type: "number",
      format: "int64",
    },
    canonical: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.ListAiGatewayRateLimits": {
    operationResponseType: "AiGatewayRateLimitListResponse",
  },
  "AIGatewayApi.V2.CreateAiGatewayRateLimit": {
    body: {
      type: "AiGatewayRateLimitCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayRateLimitResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayRateLimitInstancesSummaries": {
    operationResponseType: "AiGatewayRateLimitInstancesSummaryListResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayRateLimitUsage": {
    operationResponseType: "AiGatewayRateLimitUsageListResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayRateLimit": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AiGatewayRateLimitResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayRateLimit": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.UpdateAiGatewayRateLimit": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "AiGatewayRateLimitUpdateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayRateLimitResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayRateLimitInstances": {
    id: {
      type: "string",
      format: "uuid",
    },
    splitDim: {
      type: "Array<string>",
      format: "",
    },
    sort: {
      type: "AiGatewayRateLimitInstanceSort",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AiGatewayRateLimitInstanceListResponse",
  },
  "AIGatewayApi.V2.GetAiGatewayRateLimitInstancesSummary": {
    id: {
      type: "string",
      format: "uuid",
    },
    splitDim: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "AiGatewayRateLimitInstancesSummaryResponse",
  },
  "AIGatewayApi.V2.ListAiGatewayRoutingRules": {
    operationResponseType: "AiGatewayRoutingRuleListResponse",
  },
  "AIGatewayApi.V2.UpdateAiGatewayRoutingRule": {
    slug: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiGatewayRoutingRuleReplaceRequest",
      format: "",
    },
    operationResponseType: "AiGatewayRoutingRuleResponse",
  },
  "AIGatewayApi.V2.CreateAiGatewayRoutingRule": {
    body: {
      type: "AiGatewayRoutingRuleCreateRequest",
      format: "",
    },
    operationResponseType: "AiGatewayRoutingRuleResponse",
  },
  "AIGatewayApi.V2.DeleteAiGatewayRoutingRule": {
    slug: {
      type: "string",
      format: "",
    },
    force: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AIGatewayApi.V2.GetAiGatewayRoutingRule": {
    slug: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiGatewayRoutingRuleResponse",
  },
  "CaseManagementApi.V2.SearchCases": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sortField: {
      type: "CaseSortableField",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    sortAsc: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "CasesResponse",
  },
  "CaseManagementApi.V2.CreateCase": {
    body: {
      type: "CaseCreateRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.AggregateCases": {
    body: {
      type: "CaseAggregateRequest",
      format: "",
    },
    operationResponseType: "CaseAggregateResponse",
  },
  "CaseManagementApi.V2.BulkUpdateCases": {
    body: {
      type: "CaseBulkUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.CountCases": {
    queryFilter: {
      type: "string",
      format: "",
    },
    groupBys: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "CaseCountResponse",
  },
  "CaseManagementApi.V2.ListCaseLinks": {
    entityType: {
      type: "string",
      format: "",
    },
    entityId: {
      type: "string",
      format: "",
    },
    relationship: {
      type: "string",
      format: "",
    },
    operationResponseType: "CaseLinksResponse",
  },
  "CaseManagementApi.V2.CreateCaseLink": {
    body: {
      type: "CaseLinkCreateRequest",
      format: "",
    },
    operationResponseType: "CaseLinkResponse",
  },
  "CaseManagementApi.V2.DeleteCaseLink": {
    linkId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.GetProjects": {
    operationResponseType: "ProjectsResponse",
  },
  "CaseManagementApi.V2.CreateProject": {
    body: {
      type: "ProjectCreateRequest",
      format: "",
    },
    operationResponseType: "ProjectResponse",
  },
  "CaseManagementApi.V2.ListUserCaseProjectFavorites": {
    operationResponseType: "ProjectFavoritesResponse",
  },
  "CaseManagementApi.V2.GetProject": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ProjectResponse",
  },
  "CaseManagementApi.V2.DeleteProject": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.UpdateProject": {
    projectId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ProjectUpdateRequest",
      format: "",
    },
    operationResponseType: "ProjectResponse",
  },
  "CaseManagementApi.V2.FavoriteCaseProject": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.UnfavoriteCaseProject": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.GetProjectNotificationRules": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CaseNotificationRulesResponse",
  },
  "CaseManagementApi.V2.CreateProjectNotificationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseNotificationRuleCreateRequest",
      format: "",
    },
    operationResponseType: "CaseNotificationRuleResponse",
  },
  "CaseManagementApi.V2.UpdateProjectNotificationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    notificationRuleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseNotificationRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.DeleteProjectNotificationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    notificationRuleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.ListCaseAutomationRules": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AutomationRulesResponse",
  },
  "CaseManagementApi.V2.CreateCaseAutomationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AutomationRuleCreateRequest",
      format: "",
    },
    operationResponseType: "AutomationRuleResponse",
  },
  "CaseManagementApi.V2.GetCaseAutomationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AutomationRuleResponse",
  },
  "CaseManagementApi.V2.UpdateCaseAutomationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AutomationRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "AutomationRuleResponse",
  },
  "CaseManagementApi.V2.DeleteCaseAutomationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.DisableCaseAutomationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AutomationRuleResponse",
  },
  "CaseManagementApi.V2.EnableCaseAutomationRule": {
    projectId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AutomationRuleResponse",
  },
  "CaseManagementApi.V2.ListCaseViews": {
    projectId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CaseViewsResponse",
  },
  "CaseManagementApi.V2.CreateCaseView": {
    body: {
      type: "CaseViewCreateRequest",
      format: "",
    },
    operationResponseType: "CaseViewResponse",
  },
  "CaseManagementApi.V2.GetCaseView": {
    viewId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CaseViewResponse",
  },
  "CaseManagementApi.V2.UpdateCaseView": {
    viewId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseViewUpdateRequest",
      format: "",
    },
    operationResponseType: "CaseViewResponse",
  },
  "CaseManagementApi.V2.DeleteCaseView": {
    viewId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.GetCase": {
    caseId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.ArchiveCase": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseEmptyRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.AssignCase": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseAssignRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.UpdateAttributes": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateAttributesRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.CommentCase": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseCommentRequest",
      format: "",
    },
    operationResponseType: "TimelineResponse",
  },
  "CaseManagementApi.V2.UpdateCaseComment": {
    caseId: {
      type: "string",
      format: "",
    },
    cellId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateCommentRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.DeleteCaseComment": {
    caseId: {
      type: "string",
      format: "",
    },
    cellId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.UpdateCaseCustomAttribute": {
    caseId: {
      type: "string",
      format: "",
    },
    customAttributeKey: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateCustomAttributeRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.DeleteCaseCustomAttribute": {
    caseId: {
      type: "string",
      format: "",
    },
    customAttributeKey: {
      type: "string",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.UpdateCaseDescription": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateDescriptionRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.UpdateCaseDueDate": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateDueDateRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.AddCaseInsights": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseInsightsRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.RemoveCaseInsights": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseInsightsRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.UpdatePriority": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdatePriorityRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.LinkIncident": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToIncidentRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.CreateCaseJiraIssue": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "JiraIssueCreateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.UnlinkJiraIssue": {
    caseId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.LinkJiraIssueToCase": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "JiraIssueLinkRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.CreateCaseNotebook": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseInvestigationNotebookCreateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.MoveCaseToProject": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ProjectRelationship",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.CreateCaseServiceNowTicket": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ServiceNowTicketCreateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.UpdateCaseResolvedReason": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateResolvedReasonRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.UpdateStatus": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateStatusRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.ListCaseTimeline": {
    caseId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sortAscending: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "TimelineResponse",
  },
  "CaseManagementApi.V2.UpdateCaseTitle": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseUpdateTitleRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.UnarchiveCase": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseEmptyRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.UnassignCase": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseEmptyRequest",
      format: "",
    },
    operationResponseType: "CaseResponse",
  },
  "CaseManagementApi.V2.ListCaseWatchers": {
    caseId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CaseWatchersResponse",
  },
  "CaseManagementApi.V2.WatchCase": {
    caseId: {
      type: "string",
      format: "",
    },
    userUuid: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.UnwatchCase": {
    caseId: {
      type: "string",
      format: "",
    },
    userUuid: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementApi.V2.ListMaintenanceWindows": {
    operationResponseType: "MaintenanceWindowsResponse",
  },
  "CaseManagementApi.V2.CreateMaintenanceWindow": {
    body: {
      type: "MaintenanceWindowCreateRequest",
      format: "",
    },
    operationResponseType: "MaintenanceWindowResponse",
  },
  "CaseManagementApi.V2.UpdateMaintenanceWindow": {
    maintenanceWindowId: {
      type: "string",
      format: "",
    },
    body: {
      type: "MaintenanceWindowUpdateRequest",
      format: "",
    },
    operationResponseType: "MaintenanceWindowResponse",
  },
  "CaseManagementApi.V2.DeleteMaintenanceWindow": {
    maintenanceWindowId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementTypeApi.V2.GetAllCaseTypes": {
    operationResponseType: "CaseTypesResponse",
  },
  "CaseManagementTypeApi.V2.CreateCaseType": {
    body: {
      type: "CaseTypeCreateRequest",
      format: "",
    },
    operationResponseType: "CaseTypeResponse",
  },
  "CaseManagementTypeApi.V2.UpdateCaseType": {
    caseTypeId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CaseTypeUpdateRequest",
      format: "",
    },
    operationResponseType: "CaseTypeResponse",
  },
  "CaseManagementTypeApi.V2.DeleteCaseType": {
    caseTypeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CaseManagementAttributeApi.V2.GetAllCustomAttributes": {
    operationResponseType: "CustomAttributeConfigsResponse",
  },
  "CaseManagementAttributeApi.V2.GetAllCustomAttributeConfigsByCaseType": {
    caseTypeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomAttributeConfigsResponse",
  },
  "CaseManagementAttributeApi.V2.CreateCustomAttributeConfig": {
    caseTypeId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CustomAttributeConfigCreateRequest",
      format: "",
    },
    operationResponseType: "CustomAttributeConfigResponse",
  },
  "CaseManagementAttributeApi.V2.UpdateCustomAttributeConfig": {
    caseTypeId: {
      type: "string",
      format: "",
    },
    customAttributeId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CustomAttributeConfigUpdateRequest",
      format: "",
    },
    operationResponseType: "CustomAttributeConfigResponse",
  },
  "CaseManagementAttributeApi.V2.DeleteCustomAttributeConfig": {
    caseTypeId: {
      type: "string",
      format: "",
    },
    customAttributeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SoftwareCatalogApi.V2.ListCatalogEntity": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    filterId: {
      type: "string",
      format: "",
    },
    filterRef: {
      type: "string",
      format: "",
    },
    filterName: {
      type: "string",
      format: "",
    },
    filterKind: {
      type: "string",
      format: "",
    },
    filterOwner: {
      type: "string",
      format: "",
    },
    filterRelationType: {
      type: "RelationType",
      format: "",
    },
    filterExcludeSnapshot: {
      type: "string",
      format: "",
    },
    include: {
      type: "IncludeType",
      format: "",
    },
    includeDiscovered: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ListEntityCatalogResponse",
  },
  "SoftwareCatalogApi.V2.UpsertCatalogEntity": {
    body: {
      type: "UpsertCatalogEntityRequest",
      format: "",
    },
    operationResponseType: "UpsertCatalogEntityResponse",
  },
  "SoftwareCatalogApi.V2.PreviewCatalogEntities": {
    operationResponseType: "EntityResponseArray",
  },
  "SoftwareCatalogApi.V2.DeleteCatalogEntity": {
    entityId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SoftwareCatalogApi.V2.ListCatalogKind": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    filterId: {
      type: "string",
      format: "",
    },
    filterName: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListKindCatalogResponse",
  },
  "SoftwareCatalogApi.V2.UpsertCatalogKind": {
    body: {
      type: "UpsertCatalogKindRequest",
      format: "",
    },
    operationResponseType: "UpsertCatalogKindResponse",
  },
  "SoftwareCatalogApi.V2.DeleteCatalogKind": {
    kindId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SoftwareCatalogApi.V2.ListCatalogRelation": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    filterType: {
      type: "RelationType",
      format: "",
    },
    filterFromRef: {
      type: "string",
      format: "",
    },
    filterToRef: {
      type: "string",
      format: "",
    },
    include: {
      type: "RelationIncludeType",
      format: "",
    },
    includeDiscovered: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ListRelationCatalogResponse",
  },
  "ChangeManagementApi.V2.CreateChangeRequest": {
    body: {
      type: "ChangeRequestCreateRequest",
      format: "",
    },
    operationResponseType: "ChangeRequestResponse",
  },
  "ChangeManagementApi.V2.GetChangeRequest": {
    changeRequestId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ChangeRequestResponse",
  },
  "ChangeManagementApi.V2.UpdateChangeRequest": {
    changeRequestId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ChangeRequestUpdateRequest",
      format: "",
    },
    operationResponseType: "ChangeRequestResponse",
  },
  "ChangeManagementApi.V2.CreateChangeRequestBranch": {
    changeRequestId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ChangeRequestBranchCreateRequest",
      format: "",
    },
    operationResponseType: "ChangeRequestResponse",
  },
  "ChangeManagementApi.V2.DeleteChangeRequestDecision": {
    changeRequestId: {
      type: "string",
      format: "",
    },
    decisionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ChangeRequestResponse",
  },
  "ChangeManagementApi.V2.UpdateChangeRequestDecision": {
    changeRequestId: {
      type: "string",
      format: "",
    },
    decisionId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ChangeRequestDecisionUpdateRequest",
      format: "",
    },
    operationResponseType: "ChangeRequestResponse",
  },
  "CIVisibilityGitHubAccountsApi.V2.ListCIAppGitHubAccounts": {
    operationResponseType: "CIAppGitHubAccountsResponse",
  },
  "CIVisibilityGitHubAccountsApi.V2.UpdateCIAppGitHubAccount": {
    body: {
      type: "CIAppGitHubAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "CIAppGitHubAccountResponse",
  },
  "CIVisibilityPipelinesApi.V2.CreateCIAppPipelineEvent": {
    body: {
      type: "CIAppCreatePipelineEventRequest",
      format: "",
    },
    operationResponseType: "any",
  },
  "CIVisibilityPipelinesApi.V2.AggregateCIAppPipelineEvents": {
    body: {
      type: "CIAppPipelinesAggregateRequest",
      format: "",
    },
    operationResponseType: "CIAppPipelinesAnalyticsAggregateResponse",
  },
  "CIVisibilityPipelinesApi.V2.ListCIAppPipelineEvents": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    sort: {
      type: "CIAppSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "CIAppPipelineEventsResponse",
  },
  "CIVisibilityPipelinesApi.V2.SearchCIAppPipelineEvents": {
    body: {
      type: "CIAppPipelineEventsRequest",
      format: "",
    },
    operationResponseType: "CIAppPipelineEventsResponse",
  },
  "TestOptimizationApi.V2.GetFlakyTestsManagementPolicies": {
    body: {
      type: "TestOptimizationFlakyTestsManagementPoliciesGetRequest",
      format: "",
    },
    operationResponseType:
      "TestOptimizationFlakyTestsManagementPoliciesResponse",
  },
  "TestOptimizationApi.V2.UpdateFlakyTestsManagementPolicies": {
    body: {
      type: "TestOptimizationFlakyTestsManagementPoliciesUpdateRequest",
      format: "",
    },
    operationResponseType:
      "TestOptimizationFlakyTestsManagementPoliciesResponse",
  },
  "TestOptimizationApi.V2.GetTestOptimizationServiceSettings": {
    body: {
      type: "TestOptimizationGetServiceSettingsRequest",
      format: "",
    },
    operationResponseType: "TestOptimizationServiceSettingsResponse",
  },
  "TestOptimizationApi.V2.DeleteTestOptimizationServiceSettings": {
    body: {
      type: "TestOptimizationDeleteServiceSettingsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TestOptimizationApi.V2.UpdateTestOptimizationServiceSettings": {
    body: {
      type: "TestOptimizationUpdateServiceSettingsRequest",
      format: "",
    },
    operationResponseType: "TestOptimizationServiceSettingsResponse",
  },
  "TestOptimizationApi.V2.SearchFlakyTests": {
    body: {
      type: "FlakyTestsSearchRequest",
      format: "",
    },
    operationResponseType: "FlakyTestsSearchResponse",
  },
  "TestOptimizationApi.V2.UpdateFlakyTests": {
    body: {
      type: "UpdateFlakyTestsRequest",
      format: "",
    },
    operationResponseType: "UpdateFlakyTestsResponse",
  },
  "CIVisibilityTestsApi.V2.AggregateCIAppTestEvents": {
    body: {
      type: "CIAppTestsAggregateRequest",
      format: "",
    },
    operationResponseType: "CIAppTestsAnalyticsAggregateResponse",
  },
  "CIVisibilityTestsApi.V2.ListCIAppTestEvents": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    sort: {
      type: "CIAppSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "CIAppTestEventsResponse",
  },
  "CIVisibilityTestsApi.V2.SearchCIAppTestEvents": {
    body: {
      type: "CIAppTestEventsRequest",
      format: "",
    },
    operationResponseType: "CIAppTestEventsResponse",
  },
  "CIVisibilityLogsApi.V2.SubmitCILog": {
    contentEncoding: {
      type: "CILogContentEncoding",
      format: "",
    },
    body: {
      type: "Array<CILogItem>",
      format: "",
    },
    operationResponseType: "any",
  },
  "SecurityMonitoringApi.V2.CreateCustomFramework": {
    body: {
      type: "CreateCustomFrameworkRequest",
      format: "",
    },
    operationResponseType: "CreateCustomFrameworkResponse",
  },
  "SecurityMonitoringApi.V2.GetCustomFramework": {
    handle: {
      type: "string",
      format: "",
    },
    version: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetCustomFrameworkResponse",
  },
  "SecurityMonitoringApi.V2.UpdateCustomFramework": {
    handle: {
      type: "string",
      format: "",
    },
    version: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateCustomFrameworkRequest",
      format: "",
    },
    operationResponseType: "UpdateCustomFrameworkResponse",
  },
  "SecurityMonitoringApi.V2.DeleteCustomFramework": {
    handle: {
      type: "string",
      format: "",
    },
    version: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeleteCustomFrameworkResponse",
  },
  "SecurityMonitoringApi.V2.GetResourceEvaluationFilters": {
    cloudProvider: {
      type: "string",
      format: "",
    },
    accountId: {
      type: "string",
      format: "",
    },
    skipCache: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "GetResourceEvaluationFiltersResponse",
  },
  "SecurityMonitoringApi.V2.UpdateResourceEvaluationFilters": {
    body: {
      type: "UpdateResourceEvaluationFiltersRequest",
      format: "",
    },
    operationResponseType: "UpdateResourceEvaluationFiltersResponse",
  },
  "SecurityMonitoringApi.V2.ListFindings": {
    pageLimit: {
      type: "number",
      format: "int64",
    },
    snapshotTimestamp: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterEvaluationChangedAt: {
      type: "string",
      format: "",
    },
    filterMuted: {
      type: "boolean",
      format: "",
    },
    filterRuleId: {
      type: "string",
      format: "",
    },
    filterRuleName: {
      type: "string",
      format: "",
    },
    filterResourceType: {
      type: "string",
      format: "",
    },
    filterResourceId: {
      type: "string",
      format: "",
    },
    filterDiscoveryTimestamp: {
      type: "string",
      format: "",
    },
    filterEvaluation: {
      type: "FindingEvaluation",
      format: "",
    },
    filterStatus: {
      type: "FindingStatus",
      format: "",
    },
    filterVulnerabilityType: {
      type: "Array<FindingVulnerabilityType>",
      format: "",
    },
    detailedFindings: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ListFindingsResponse",
  },
  "SecurityMonitoringApi.V2.GetFinding": {
    findingId: {
      type: "string",
      format: "",
    },
    snapshotTimestamp: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "GetFindingResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityFindings": {
    filterQuery: {
      type: "string",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "SecurityFindingsSort",
      format: "",
    },
    operationResponseType: "ListSecurityFindingsResponse",
  },
  "SecurityMonitoringApi.V2.UpdateFindingsAssignee": {
    body: {
      type: "AssigneeRequest",
      format: "",
    },
    operationResponseType: "AssigneeResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityFindingsAutomationDefaultInboxRules": {
    operationResponseType: "DefaultInboxRulesResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityFindingsAutomationDefaultInboxRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DefaultInboxRuleResponse",
  },
  "SecurityMonitoringApi.V2.DisableSecurityFindingsAutomationDefaultInboxRule":
    {
      ruleId: {
        type: "string",
        format: "",
      },
      operationResponseType: "DefaultInboxRuleResponse",
    },
  "SecurityMonitoringApi.V2.EnableSecurityFindingsAutomationDefaultInboxRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DefaultInboxRuleResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityFindingsAutomationDueDateRules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "DueDateRulesResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityFindingsAutomationDueDateRule": {
    body: {
      type: "DueDateRuleCreateRequest",
      format: "",
    },
    operationResponseType: "DueDateRuleResponse",
  },
  "SecurityMonitoringApi.V2.ReorderSecurityFindingsAutomationDueDateRules": {
    body: {
      type: "DueDateRuleReorderRequest",
      format: "",
    },
    operationResponseType: "DueDateRuleReorderResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityFindingsAutomationDueDateRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "DueDateRuleResponse",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityFindingsAutomationDueDateRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "DueDateRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "DueDateRuleResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityFindingsAutomationDueDateRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.ListSecurityFindingsAutomationInboxRules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "InboxRulesResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityFindingsAutomationInboxRule": {
    body: {
      type: "InboxRuleCreateRequest",
      format: "",
    },
    operationResponseType: "InboxRuleResponse",
  },
  "SecurityMonitoringApi.V2.ReorderSecurityFindingsAutomationInboxRules": {
    body: {
      type: "InboxRuleReorderRequest",
      format: "",
    },
    operationResponseType: "InboxRuleReorderResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityFindingsAutomationInboxRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "InboxRuleResponse",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityFindingsAutomationInboxRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "InboxRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "InboxRuleResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityFindingsAutomationInboxRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.ListSecurityFindingsAutomationMuteRules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "MuteRulesResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityFindingsAutomationMuteRule": {
    body: {
      type: "MuteRuleCreateRequest",
      format: "",
    },
    operationResponseType: "MuteRuleResponse",
  },
  "SecurityMonitoringApi.V2.ReorderSecurityFindingsAutomationMuteRules": {
    body: {
      type: "MuteRuleReorderRequest",
      format: "",
    },
    operationResponseType: "MuteRuleReorderResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityFindingsAutomationMuteRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "MuteRuleResponse",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityFindingsAutomationMuteRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "MuteRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "MuteRuleResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityFindingsAutomationMuteRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.ListSecurityFindingsAutomationSeverityModifierRules":
    {
      pageSize: {
        type: "number",
        format: "int64",
      },
      pageNumber: {
        type: "number",
        format: "int64",
      },
      operationResponseType: "SeverityModifierRulesResponse",
    },
  "SecurityMonitoringApi.V2.CreateSecurityFindingsAutomationSeverityModifierRule":
    {
      body: {
        type: "SeverityModifierRuleCreateRequest",
        format: "",
      },
      operationResponseType: "SeverityModifierRuleResponse",
    },
  "SecurityMonitoringApi.V2.ReorderSecurityFindingsAutomationSeverityModifierRules":
    {
      body: {
        type: "SeverityModifierRuleReorderRequest",
        format: "",
      },
      operationResponseType: "SeverityModifierRuleReorderResponse",
    },
  "SecurityMonitoringApi.V2.GetSecurityFindingsAutomationSeverityModifierRule":
    {
      ruleId: {
        type: "string",
        format: "uuid",
      },
      operationResponseType: "SeverityModifierRuleResponse",
    },
  "SecurityMonitoringApi.V2.UpdateSecurityFindingsAutomationSeverityModifierRule":
    {
      ruleId: {
        type: "string",
        format: "uuid",
      },
      body: {
        type: "SeverityModifierRuleUpdateRequest",
        format: "",
      },
      operationResponseType: "SeverityModifierRuleResponse",
    },
  "SecurityMonitoringApi.V2.DeleteSecurityFindingsAutomationSeverityModifierRule":
    {
      ruleId: {
        type: "string",
        format: "uuid",
      },
      operationResponseType: "{}",
    },
  "SecurityMonitoringApi.V2.ListSecurityFindingsAutomationTicketCreationRules":
    {
      pageSize: {
        type: "number",
        format: "int64",
      },
      pageNumber: {
        type: "number",
        format: "int64",
      },
      operationResponseType: "TicketCreationRulesResponse",
    },
  "SecurityMonitoringApi.V2.CreateSecurityFindingsAutomationTicketCreationRule":
    {
      body: {
        type: "TicketCreationRuleCreateRequest",
        format: "",
      },
      operationResponseType: "TicketCreationRuleResponse",
    },
  "SecurityMonitoringApi.V2.ReorderSecurityFindingsAutomationTicketCreationRules":
    {
      body: {
        type: "TicketCreationRuleReorderRequest",
        format: "",
      },
      operationResponseType: "TicketCreationRuleReorderResponse",
    },
  "SecurityMonitoringApi.V2.GetSecurityFindingsAutomationTicketCreationRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "TicketCreationRuleResponse",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityFindingsAutomationTicketCreationRule":
    {
      ruleId: {
        type: "string",
        format: "uuid",
      },
      body: {
        type: "TicketCreationRuleUpdateRequest",
        format: "",
      },
      operationResponseType: "TicketCreationRuleResponse",
    },
  "SecurityMonitoringApi.V2.DeleteSecurityFindingsAutomationTicketCreationRule":
    {
      ruleId: {
        type: "string",
        format: "uuid",
      },
      operationResponseType: "{}",
    },
  "SecurityMonitoringApi.V2.CreateCases": {
    body: {
      type: "CreateCaseRequestArray",
      format: "",
    },
    operationResponseType: "FindingCaseResponseArray",
  },
  "SecurityMonitoringApi.V2.DetachCase": {
    body: {
      type: "DetachCaseRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.AttachCase": {
    caseId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AttachCaseRequest",
      format: "",
    },
    operationResponseType: "FindingCaseResponse",
  },
  "SecurityMonitoringApi.V2.CreateJiraIssues": {
    body: {
      type: "CreateJiraIssueRequestArray",
      format: "",
    },
    operationResponseType: "FindingCaseResponseArray",
  },
  "SecurityMonitoringApi.V2.AttachJiraIssue": {
    body: {
      type: "AttachJiraIssueRequest",
      format: "",
    },
    operationResponseType: "FindingCaseResponse",
  },
  "SecurityMonitoringApi.V2.CreateLinearIssues": {
    body: {
      type: "CreateLinearIssueRequestArray",
      format: "",
    },
    operationResponseType: "FindingCaseResponseArray",
  },
  "SecurityMonitoringApi.V2.AttachLinearIssue": {
    body: {
      type: "AttachLinearIssueRequest",
      format: "",
    },
    operationResponseType: "FindingCaseResponse",
  },
  "SecurityMonitoringApi.V2.MuteSecurityFindings": {
    body: {
      type: "MuteFindingsRequest",
      format: "",
    },
    operationResponseType: "MuteFindingsResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityFindingsNotificationRules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "FindingNotificationRuleListResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityFindingsNotificationRule": {
    body: {
      type: "CreateFindingNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "FindingNotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.SendSecurityFindingsNotificationPreview": {
    body: {
      type: "PreviewFindingNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "FindingNotificationPreviewResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityFindingsNotificationRule": {
    notificationRuleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "FindingNotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityFindingsNotificationRule": {
    notificationRuleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateFindingNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "FindingNotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityFindingsNotificationRule": {
    notificationRuleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.SearchSecurityFindings": {
    body: {
      type: "SecurityFindingsSearchRequest",
      format: "",
    },
    operationResponseType: "ListSecurityFindingsResponse",
  },
  "SecurityMonitoringApi.V2.CreateServiceNowTickets": {
    body: {
      type: "CreateServiceNowTicketRequestArray",
      format: "",
    },
    operationResponseType: "FindingCaseResponseArray",
  },
  "SecurityMonitoringApi.V2.AttachServiceNowTicket": {
    body: {
      type: "AttachServiceNowTicketRequest",
      format: "",
    },
    operationResponseType: "FindingCaseResponse",
  },
  "SecurityMonitoringApi.V2.UpdateFindingsSeverity": {
    body: {
      type: "SeverityOverrideRequest",
      format: "",
    },
    operationResponseType: "SeverityOverrideResponse",
  },
  "SecurityMonitoringApi.V2.SearchRemediationGroups": {
    filterFindingType: {
      type: "Array<RemediationGroupFindingType>",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "Array<RemediationGroupStatus>",
      format: "",
    },
    filterAssigneeId: {
      type: "Array<string>",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    include: {
      type: "RemediationGroupInclude",
      format: "",
    },
    operationResponseType: "SearchRemediationGroupsResponse",
  },
  "SecurityMonitoringApi.V2.ListAssetsSBOMs": {
    pageToken: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterAssetType: {
      type: "AssetType",
      format: "",
    },
    filterAssetName: {
      type: "string",
      format: "",
    },
    filterPackageName: {
      type: "string",
      format: "",
    },
    filterPackageVersion: {
      type: "string",
      format: "",
    },
    filterLicenseName: {
      type: "string",
      format: "",
    },
    filterLicenseType: {
      type: "SBOMComponentLicenseType",
      format: "",
    },
    operationResponseType: "ListAssetsSBOMsResponse",
  },
  "SecurityMonitoringApi.V2.GetSBOM": {
    assetType: {
      type: "AssetType",
      format: "",
    },
    filterAssetName: {
      type: "string",
      format: "",
    },
    filterRepoDigest: {
      type: "string",
      format: "",
    },
    extFormat: {
      type: "SBOMFormat",
      format: "",
    },
    operationResponseType: "GetSBOMResponse",
  },
  "SecurityMonitoringApi.V2.ListScannedAssetsMetadata": {
    pageToken: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterAssetType: {
      type: "CloudAssetType",
      format: "",
    },
    filterAssetName: {
      type: "string",
      format: "",
    },
    filterLastSuccessOrigin: {
      type: "string",
      format: "",
    },
    filterLastSuccessEnv: {
      type: "string",
      format: "",
    },
    operationResponseType: "ScannedAssetsMetadata",
  },
  "SecurityMonitoringApi.V2.ListIndicatorsOfCompromise": {
    limit: {
      type: "number",
      format: "int32",
    },
    offset: {
      type: "number",
      format: "int32",
    },
    query: {
      type: "string",
      format: "",
    },
    sortColumn: {
      type: "string",
      format: "",
    },
    sortOrder: {
      type: "string",
      format: "",
    },
    ocsf: {
      type: "boolean",
      format: "",
    },
    workedBy: {
      type: "string",
      format: "",
    },
    triageState: {
      type: "IoCTriageState",
      format: "",
    },
    operationResponseType: "IoCExplorerListResponse",
  },
  "SecurityMonitoringApi.V2.GetIndicatorOfCompromise": {
    indicator: {
      type: "string",
      format: "",
    },
    ocsf: {
      type: "boolean",
      format: "",
    },
    includeTriageHistory: {
      type: "boolean",
      format: "",
    },
    triageHistoryLimit: {
      type: "number",
      format: "int32",
    },
    triageHistoryOffset: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "GetIoCIndicatorResponse",
  },
  "SecurityMonitoringApi.V2.CreateIoCTriageState": {
    body: {
      type: "IoCTriageWriteRequest",
      format: "",
    },
    operationResponseType: "IoCTriageWriteResponse",
  },
  "SecurityMonitoringApi.V2.GetSignalNotificationRules": {
    operationResponseType: "NotificationRulesListResponse",
  },
  "SecurityMonitoringApi.V2.CreateSignalNotificationRule": {
    body: {
      type: "CreateNotificationRuleParameters",
      format: "",
    },
    operationResponseType: "NotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.GetSignalNotificationRule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "NotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSignalNotificationRule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.PatchSignalNotificationRule": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchNotificationRuleParameters",
      format: "",
    },
    operationResponseType: "NotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.ListVulnerabilities": {
    pageToken: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterType: {
      type: "VulnerabilityType",
      format: "",
    },
    filterCvssBaseScoreOp: {
      type: "number",
      format: "double",
    },
    filterCvssBaseSeverity: {
      type: "VulnerabilitySeverity",
      format: "",
    },
    filterCvssBaseVector: {
      type: "string",
      format: "",
    },
    filterCvssDatadogScoreOp: {
      type: "number",
      format: "double",
    },
    filterCvssDatadogSeverity: {
      type: "VulnerabilitySeverity",
      format: "",
    },
    filterCvssDatadogVector: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "VulnerabilityStatus",
      format: "",
    },
    filterTool: {
      type: "VulnerabilityTool",
      format: "",
    },
    filterLibraryName: {
      type: "string",
      format: "",
    },
    filterLibraryVersion: {
      type: "string",
      format: "",
    },
    filterAdvisoryId: {
      type: "string",
      format: "",
    },
    filterRisksExploitationProbability: {
      type: "boolean",
      format: "",
    },
    filterRisksPocExploitAvailable: {
      type: "boolean",
      format: "",
    },
    filterRisksExploitAvailable: {
      type: "boolean",
      format: "",
    },
    filterRisksEpssScoreOp: {
      type: "number",
      format: "double",
    },
    filterRisksEpssSeverity: {
      type: "VulnerabilitySeverity",
      format: "",
    },
    filterLanguage: {
      type: "string",
      format: "",
    },
    filterEcosystem: {
      type: "VulnerabilityEcosystem",
      format: "",
    },
    filterCodeLocationLocation: {
      type: "string",
      format: "",
    },
    filterCodeLocationFilePath: {
      type: "string",
      format: "",
    },
    filterCodeLocationMethod: {
      type: "string",
      format: "",
    },
    filterFixAvailable: {
      type: "boolean",
      format: "",
    },
    filterRepoDigests: {
      type: "string",
      format: "",
    },
    filterOrigin: {
      type: "string",
      format: "",
    },
    filterRunningKernel: {
      type: "boolean",
      format: "",
    },
    filterAssetName: {
      type: "string",
      format: "",
    },
    filterAssetType: {
      type: "AssetType",
      format: "",
    },
    filterAssetVersionFirst: {
      type: "string",
      format: "",
    },
    filterAssetVersionLast: {
      type: "string",
      format: "",
    },
    filterAssetRepositoryUrl: {
      type: "string",
      format: "",
    },
    filterAssetRisksInProduction: {
      type: "boolean",
      format: "",
    },
    filterAssetRisksUnderAttack: {
      type: "boolean",
      format: "",
    },
    filterAssetRisksIsPubliclyAccessible: {
      type: "boolean",
      format: "",
    },
    filterAssetRisksHasPrivilegedAccess: {
      type: "boolean",
      format: "",
    },
    filterAssetRisksHasAccessToSensitiveData: {
      type: "boolean",
      format: "",
    },
    filterAssetEnvironments: {
      type: "string",
      format: "",
    },
    filterAssetTeams: {
      type: "string",
      format: "",
    },
    filterAssetArch: {
      type: "string",
      format: "",
    },
    filterAssetOperatingSystemName: {
      type: "string",
      format: "",
    },
    filterAssetOperatingSystemVersion: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListVulnerabilitiesResponse",
  },
  "SecurityMonitoringApi.V2.ImportSecurityVulnerabilities": {
    body: {
      type: "CycloneDXBom",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.GetVulnerabilityNotificationRules": {
    operationResponseType: "NotificationRulesListResponse",
  },
  "SecurityMonitoringApi.V2.CreateVulnerabilityNotificationRule": {
    body: {
      type: "CreateNotificationRuleParameters",
      format: "",
    },
    operationResponseType: "NotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.GetVulnerabilityNotificationRule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "NotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.DeleteVulnerabilityNotificationRule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.PatchVulnerabilityNotificationRule": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchNotificationRuleParameters",
      format: "",
    },
    operationResponseType: "NotificationRuleResponse",
  },
  "SecurityMonitoringApi.V2.ListVulnerableAssets": {
    pageToken: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterName: {
      type: "string",
      format: "",
    },
    filterType: {
      type: "AssetType",
      format: "",
    },
    filterVersionFirst: {
      type: "string",
      format: "",
    },
    filterVersionLast: {
      type: "string",
      format: "",
    },
    filterRepositoryUrl: {
      type: "string",
      format: "",
    },
    filterRisksInProduction: {
      type: "boolean",
      format: "",
    },
    filterRisksUnderAttack: {
      type: "boolean",
      format: "",
    },
    filterRisksIsPubliclyAccessible: {
      type: "boolean",
      format: "",
    },
    filterRisksHasPrivilegedAccess: {
      type: "boolean",
      format: "",
    },
    filterRisksHasAccessToSensitiveData: {
      type: "boolean",
      format: "",
    },
    filterEnvironments: {
      type: "string",
      format: "",
    },
    filterTeams: {
      type: "string",
      format: "",
    },
    filterArch: {
      type: "string",
      format: "",
    },
    filterOperatingSystemName: {
      type: "string",
      format: "",
    },
    filterOperatingSystemVersion: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListVulnerableAssetsResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringBatchMigrations": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringBatchMigrationsListResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityMonitoringBatchMigration": {
    body: {
      type: "SecurityMonitoringBatchMigrationCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringBatchMigrationResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityMonitoringBatchMigration": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityMonitoringBatchMigration": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "SecurityMonitoringBatchMigrationUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringBatchMigrationResponse",
  },
  "SecurityMonitoringApi.V2.CancelSecurityMonitoringBatchMigration": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.PublishSecurityMonitoringBatchMigration": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "SecurityMonitoringBatchMigrationPublishRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringBatchMigrationPublishResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringBatchMigrationResources": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    operationResponseType:
      "SecurityMonitoringBatchMigrationResourcesListResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityMonitoringBatchMigrationResources": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "SecurityMonitoringBatchMigrationResourcesCreateRequest",
      format: "",
    },
    operationResponseType:
      "SecurityMonitoringBatchMigrationResourcesCreateResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityMonitoringBatchMigrationResources": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "SecurityMonitoringBatchMigrationResourcesDeleteRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityMonitoringBatchMigrationResource": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    resourceId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "SecurityMonitoringBatchMigrationResourceUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringBatchMigrationResourceResponse",
  },
  "SecurityMonitoringApi.V2.StartSecurityMonitoringBatchMigration": {
    batchId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringCriticalAssets": {
    operationResponseType: "SecurityMonitoringCriticalAssetsResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityMonitoringCriticalAsset": {
    body: {
      type: "SecurityMonitoringCriticalAssetCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringCriticalAssetResponse",
  },
  "SecurityMonitoringApi.V2.GetCriticalAssetsAffectingRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringCriticalAssetsResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringCriticalAsset": {
    criticalAssetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringCriticalAssetResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityMonitoringCriticalAsset": {
    criticalAssetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityMonitoringCriticalAsset": {
    criticalAssetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringCriticalAssetUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringCriticalAssetResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringIntegrationConfigs": {
    filterIntegrationType: {
      type: "SecurityMonitoringIntegrationType",
      format: "",
    },
    operationResponseType: "SecurityMonitoringIntegrationConfigsResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityMonitoringIntegrationConfig": {
    body: {
      type: "SecurityMonitoringIntegrationConfigCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringIntegrationConfigResponse",
  },
  "SecurityMonitoringApi.V2.GetAWSIdentityCenterAWSAccounts": {
    operationResponseType:
      "SecurityMonitoringAWSIdentityCenterAWSAccountsResponse",
  },
  "SecurityMonitoringApi.V2.GetEntraIdAzureAppRegistrations": {
    operationResponseType:
      "SecurityMonitoringEntraIdAzureAppRegistrationsResponse",
  },
  "SecurityMonitoringApi.V2.ValidateSecurityMonitoringIntegrationCredentials": {
    body: {
      type: "SecurityMonitoringIntegrationCredentialsValidateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringIntegrationConfig": {
    integrationConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringIntegrationConfigResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityMonitoringIntegrationConfig": {
    integrationConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityMonitoringIntegrationConfig": {
    integrationConfigId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringIntegrationConfigUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringIntegrationConfigResponse",
  },
  "SecurityMonitoringApi.V2.ValidateSecurityMonitoringIntegrationConfig": {
    integrationConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.ActivateIntegration": {
    integrationType: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringIntegrationActivateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringIntegrationConfigResponse",
  },
  "SecurityMonitoringApi.V2.DeactivateIntegration": {
    integrationType: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringIntegrationConfigResponse",
  },
  "SecurityMonitoringApi.V2.SendSecurityMonitoringNotificationPreview": {
    body: {
      type: "CreateNotificationRuleParameters",
      format: "",
    },
    operationResponseType: "NotificationRulePreviewResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityFilters": {
    operationResponseType: "SecurityFiltersResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityFilter": {
    body: {
      type: "SecurityFilterCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityFilterResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityFilterVersions": {
    operationResponseType: "SecurityFilterVersionsResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityFilter": {
    securityFilterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityFilterResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityFilter": {
    securityFilterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityFilter": {
    securityFilterId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityFilterUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityFilterResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringSuppressions": {
    query: {
      type: "string",
      format: "",
    },
    sort: {
      type: "SecurityMonitoringSuppressionSort",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SecurityMonitoringPaginatedSuppressionsResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityMonitoringSuppression": {
    body: {
      type: "SecurityMonitoringSuppressionCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSuppressionResponse",
  },
  "SecurityMonitoringApi.V2.GetSuppressionsAffectingFutureRule": {
    body: {
      type: "SecurityMonitoringRuleCreatePayload",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSuppressionsResponse",
  },
  "SecurityMonitoringApi.V2.GetSuppressionsAffectingRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSuppressionsResponse",
  },
  "SecurityMonitoringApi.V2.ValidateSecurityMonitoringSuppression": {
    body: {
      type: "SecurityMonitoringSuppressionCreateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringSuppression": {
    suppressionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSuppressionResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityMonitoringSuppression": {
    suppressionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityMonitoringSuppression": {
    suppressionId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringSuppressionUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSuppressionResponse",
  },
  "SecurityMonitoringApi.V2.GetSuppressionVersionHistory": {
    suppressionId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "GetSuppressionVersionHistoryResponse",
  },
  "SecurityMonitoringApi.V2.GetContentPacksStates": {
    operationResponseType: "SecurityMonitoringContentPackStatesResponse",
  },
  "SecurityMonitoringApi.V2.ActivateContentPack": {
    contentPackId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.DeactivateContentPack": {
    contentPackId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringDatasets": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringDatasetsListResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityMonitoringDataset": {
    body: {
      type: "SecurityMonitoringDatasetCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringDatasetCreateResponse",
  },
  "SecurityMonitoringApi.V2.BatchGetSecurityMonitoringDatasetDependencies": {
    body: {
      type: "SecurityMonitoringDatasetDependenciesRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringDatasetDependenciesResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringDataset": {
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringDatasetResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityMonitoringDataset": {
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityMonitoringDataset": {
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringDatasetUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringDatasetByVersion": {
    datasetId: {
      type: "string",
      format: "",
    },
    version: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SecurityMonitoringDatasetResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringDatasetVersionHistory": {
    datasetId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SecurityMonitoringDatasetVersionHistoryResponse",
  },
  "SecurityMonitoringApi.V2.GetEntityContext": {
    query: {
      type: "string",
      format: "",
    },
    entityType: {
      type: "EntityContextEntityType",
      format: "",
    },
    from: {
      type: "string",
      format: "",
    },
    to: {
      type: "string",
      format: "",
    },
    asOf: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    pageToken: {
      type: "string",
      format: "",
    },
    operationResponseType: "EntityContextResponse",
  },
  "SecurityMonitoringApi.V2.GetEntityContextRecentlyUpdated": {
    query: {
      type: "string",
      format: "",
    },
    entityType: {
      type: "EntityContextEntityType",
      format: "",
    },
    from: {
      type: "string",
      format: "",
    },
    to: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    revisions: {
      type: "EntityContextRevisionsMode",
      format: "",
    },
    operationResponseType: "RecentlyUpdatedEntitiesResponse",
  },
  "SecurityMonitoringApi.V2.GetSingleEntityContext": {
    id: {
      type: "string",
      format: "",
    },
    entityType: {
      type: "EntityContextEntityType",
      format: "",
    },
    from: {
      type: "string",
      format: "",
    },
    to: {
      type: "string",
      format: "",
    },
    asOf: {
      type: "string",
      format: "",
    },
    operationResponseType: "SingleEntityContextResponse",
  },
  "SecurityMonitoringApi.V2.GetMatchingSignals": {
    eventId: {
      type: "string",
      format: "",
    },
    track: {
      type: "string",
      format: "",
    },
    operationResponseType: "MatchingSignalsResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringRules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    query: {
      type: "string",
      format: "",
    },
    sort: {
      type: "SecurityMonitoringRuleSort",
      format: "",
    },
    operationResponseType: "SecurityMonitoringListRulesResponse",
  },
  "SecurityMonitoringApi.V2.CreateSecurityMonitoringRule": {
    body: {
      type: "SecurityMonitoringRuleCreatePayload",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleResponse",
  },
  "SecurityMonitoringApi.V2.BulkDeleteSecurityMonitoringRules": {
    body: {
      type: "SecurityMonitoringRuleBulkDeletePayload",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleBulkDeleteResponse",
  },
  "SecurityMonitoringApi.V2.BulkExportSecurityMonitoringRules": {
    body: {
      type: "SecurityMonitoringRuleBulkExportPayload",
      format: "",
    },
    operationResponseType: "HttpFile",
  },
  "SecurityMonitoringApi.V2.ConvertSecurityMonitoringRuleFromJSONToTerraform": {
    body: {
      type: "SecurityMonitoringRuleConvertPayload",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleConvertResponse",
  },
  "SecurityMonitoringApi.V2.BulkConvertExistingSecurityMonitoringRules": {
    body: {
      type: "SecurityMonitoringRuleConvertBulkPayload",
      format: "",
    },
    operationResponseType: "HttpFile",
  },
  "SecurityMonitoringApi.V2.StartSecurityMonitoringRuleProposal": {
    body: {
      type: "SecurityMonitoringRuleProposalStartRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleProposalStartResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringRuleProposal": {
    proposalId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "SecurityMonitoringRuleProposalResponse",
  },
  "SecurityMonitoringApi.V2.TestSecurityMonitoringRule": {
    body: {
      type: "SecurityMonitoringRuleTestRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleTestResponse",
  },
  "SecurityMonitoringApi.V2.ValidateSecurityMonitoringRule": {
    body: {
      type: "SecurityMonitoringRuleValidatePayload",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleResponse",
  },
  "SecurityMonitoringApi.V2.UpdateSecurityMonitoringRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringRuleUpdatePayload",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSecurityMonitoringRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.ConvertExistingSecurityMonitoringRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleConvertResponse",
  },
  "SecurityMonitoringApi.V2.RestoreSecurityMonitoringRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    version: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SecurityMonitoringRuleResponse",
  },
  "SecurityMonitoringApi.V2.TestExistingSecurityMonitoringRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringRuleTestRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringRuleTestResponse",
  },
  "SecurityMonitoringApi.V2.GetRuleVersionHistory": {
    ruleId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "GetRuleVersionHistoryResponse",
  },
  "SecurityMonitoringApi.V2.ListSampleLogGenerationSubscriptions": {
    status: {
      type: "SampleLogGenerationSubscriptionsStatusFilter",
      format: "",
    },
    startTimestamp: {
      type: "Date",
      format: "date-time",
    },
    endTimestamp: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "SampleLogGenerationSubscriptionsResponse",
  },
  "SecurityMonitoringApi.V2.CreateSampleLogGenerationSubscription": {
    body: {
      type: "SampleLogGenerationSubscriptionCreateRequest",
      format: "",
    },
    operationResponseType: "SampleLogGenerationSubscriptionResponse",
  },
  "SecurityMonitoringApi.V2.BulkCreateSampleLogGenerationSubscriptions": {
    body: {
      type: "SampleLogGenerationBulkSubscriptionRequest",
      format: "",
    },
    operationResponseType: "SampleLogGenerationBulkSubscriptionResponse",
  },
  "SecurityMonitoringApi.V2.DeleteSampleLogGenerationSubscription": {
    contentPackId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SampleLogGenerationSubscriptionResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringSignals": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    sort: {
      type: "SecurityMonitoringSignalsSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "SecurityMonitoringSignalsListResponse",
  },
  "SecurityMonitoringApi.V2.BulkEditSecurityMonitoringSignalsAssignee": {
    body: {
      type: "SecurityMonitoringSignalsBulkAssigneeUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalsBulkTriageUpdateResponse",
  },
  "SecurityMonitoringApi.V2.BulkEditSecurityMonitoringSignalsState": {
    body: {
      type: "SecurityMonitoringSignalsBulkStateUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalsBulkTriageUpdateResponse",
  },
  "SecurityMonitoringApi.V2.BulkEditSecurityMonitoringSignals": {
    body: {
      type: "SecurityMonitoringSignalsBulkUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalsBulkTriageUpdateResponse",
  },
  "SecurityMonitoringApi.V2.SearchSecurityMonitoringSignals": {
    body: {
      type: "SecurityMonitoringSignalListRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalsListResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringSignal": {
    signalId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalResponse",
  },
  "SecurityMonitoringApi.V2.EditSecurityMonitoringSignalAssignee": {
    signalId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringSignalAssigneeUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalTriageUpdateResponse",
  },
  "SecurityMonitoringApi.V2.GetSignalEntities": {
    signalId: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "SignalEntitiesResponse",
  },
  "SecurityMonitoringApi.V2.EditSecurityMonitoringSignalIncidents": {
    signalId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringSignalIncidentsUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalTriageUpdateResponse",
  },
  "SecurityMonitoringApi.V2.GetInvestigationLogQueriesMatchingSignal": {
    signalId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalSuggestedActionsResponse",
  },
  "SecurityMonitoringApi.V2.EditSecurityMonitoringSignalState": {
    signalId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringSignalStateUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalTriageUpdateResponse",
  },
  "SecurityMonitoringApi.V2.GetSuggestedActionsMatchingSignal": {
    signalId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalSuggestedActionsResponse",
  },
  "SecurityMonitoringApi.V2.EditSecurityMonitoringSignal": {
    signalId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityMonitoringSignalUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalTriageUpdateResponse",
  },
  "SecurityMonitoringApi.V2.BulkExportSecurityMonitoringTerraformResources": {
    resourceType: {
      type: "SecurityMonitoringTerraformResourceType",
      format: "",
    },
    body: {
      type: "SecurityMonitoringTerraformBulkExportRequest",
      format: "",
    },
    operationResponseType: "HttpFile",
  },
  "SecurityMonitoringApi.V2.ConvertSecurityMonitoringTerraformResource": {
    resourceType: {
      type: "SecurityMonitoringTerraformResourceType",
      format: "",
    },
    body: {
      type: "SecurityMonitoringTerraformConvertRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringTerraformExportResponse",
  },
  "SecurityMonitoringApi.V2.ExportSecurityMonitoringTerraformResource": {
    resourceType: {
      type: "SecurityMonitoringTerraformResourceType",
      format: "",
    },
    resourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringTerraformExportResponse",
  },
  "SecurityMonitoringApi.V2.ListSecurityMonitoringHistsignals": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    sort: {
      type: "SecurityMonitoringSignalsSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "SecurityMonitoringSignalsListResponse",
  },
  "SecurityMonitoringApi.V2.SearchSecurityMonitoringHistsignals": {
    body: {
      type: "SecurityMonitoringSignalListRequest",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalsListResponse",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringHistsignal": {
    histsignalId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityMonitoringSignalResponse",
  },
  "SecurityMonitoringApi.V2.ListHistoricalJobs": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListHistoricalJobsResponse",
  },
  "SecurityMonitoringApi.V2.RunHistoricalJob": {
    body: {
      type: "RunHistoricalJobRequest",
      format: "",
    },
    operationResponseType: "JobCreateResponse",
  },
  "SecurityMonitoringApi.V2.ConvertJobResultToSignal": {
    body: {
      type: "ConvertJobResultsToSignalsRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.GetHistoricalJob": {
    jobId: {
      type: "string",
      format: "",
    },
    operationResponseType: "HistoricalJobResponse",
  },
  "SecurityMonitoringApi.V2.DeleteHistoricalJob": {
    jobId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.CancelHistoricalJob": {
    jobId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SecurityMonitoringApi.V2.GetSecurityMonitoringHistsignalsByJobId": {
    jobId: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    sort: {
      type: "SecurityMonitoringSignalsSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "SecurityMonitoringSignalsListResponse",
  },
  "SecurityMonitoringApi.V2.ListStaticAnalysisCodegenRulesets": {
    operationResponseType: "SastRulesetsResponse",
  },
  "SecurityMonitoringApi.V2.GetStaticAnalysisDefaultRulesets": {
    language: {
      type: "string",
      format: "",
    },
    operationResponseType: "DefaultRulesetsPerLanguageResponse",
  },
  "SecurityMonitoringApi.V2.ListMultipleRulesets": {
    body: {
      type: "GetMultipleRulesetsRequest",
      format: "",
    },
    operationResponseType: "GetMultipleRulesetsResponse",
  },
  "SecurityMonitoringApi.V2.GetStaticAnalysisRuleset": {
    rulesetName: {
      type: "string",
      format: "",
    },
    includeTests: {
      type: "boolean",
      format: "",
    },
    includeTestingRules: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SastRulesetResponse",
  },
  "SecurityMonitoringApi.V2.GetSecretsRules": {
    operationResponseType: "SecretRuleArray",
  },
  "SecurityMonitoringApi.V2.CreateStaticAnalysisServerAnalysis": {
    body: {
      type: "AnalysisRequest",
      format: "",
    },
    operationResponseType: "AnalysisResponse",
  },
  "SecurityMonitoringApi.V2.CreateStaticAnalysisAst": {
    body: {
      type: "GetAstRequest",
      format: "",
    },
    operationResponseType: "GetAstResponse",
  },
  "SecurityMonitoringApi.V2.GetStaticAnalysisNodeTypes": {
    language: {
      type: "string",
      format: "",
    },
    operationResponseType: "NodeTypesResponse",
  },
  "SecurityMonitoringApi.V2.GetStaticAnalysisTreeSitterWasm": {
    file: {
      type: "string",
      format: "",
    },
    operationResponseType: "HttpFile",
  },
  "StorageManagementApi.V2.UpsertSyncConfig": {
    body: {
      type: "UpsertCloudInventorySyncConfigRequest",
      format: "",
    },
    operationResponseType: "CloudInventorySyncConfigResponse",
  },
  "StorageManagementApi.V2.DeleteSyncConfig": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CodeCoverageApi.V2.GetCodeCoverageBranchSummary": {
    body: {
      type: "BranchCoverageSummaryRequest",
      format: "",
    },
    operationResponseType: "CoverageSummaryResponse",
  },
  "CodeCoverageApi.V2.GetCodeCoverageCommitSummary": {
    body: {
      type: "CommitCoverageSummaryRequest",
      format: "",
    },
    operationResponseType: "CoverageSummaryResponse",
  },
  "CodeCoverageApi.V2.GetCodeCoverageFiles": {
    body: {
      type: "FilesCoverageRequest",
      format: "",
    },
    operationResponseType: "FilesCoverageResponse",
  },
  "CodeCoverageApi.V2.GetCodeCoveragePRSummary": {
    body: {
      type: "PRCoverageSummaryRequest",
      format: "",
    },
    operationResponseType: "CoverageSummaryResponse",
  },
  "ComplianceApi.V2.GetRuleBasedView": {
    to: {
      type: "number",
      format: "int64",
    },
    framework: {
      type: "string",
      format: "",
    },
    version: {
      type: "string",
      format: "",
    },
    queryFindingsWithoutFrameworkVersion: {
      type: "boolean",
      format: "",
    },
    includeRulesWithoutFindings: {
      type: "boolean",
      format: "",
    },
    isCustom: {
      type: "boolean",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    operationResponseType: "RuleBasedViewResponse",
  },
  "ContainerImagesApi.V2.ListContainerImages": {
    filterTags: {
      type: "string",
      format: "",
    },
    groupBy: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "ContainerImagesResponse",
  },
  "ContainersApi.V2.ListContainers": {
    filterTags: {
      type: "string",
      format: "",
    },
    groupBy: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "ContainersResponse",
  },
  "CloudCostManagementApi.V2.GetCostAccountFilters": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AccountFiltersResponse",
  },
  "CloudCostManagementApi.V2.UpdateCostAccountFilters": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "AccountFiltersPatchRequest",
      format: "",
    },
    operationResponseType: "AccountFiltersResponse",
  },
  "CloudCostManagementApi.V2.ListCostAnomalies": {
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filter: {
      type: "string",
      format: "",
    },
    minAnomalousThreshold: {
      type: "string",
      format: "",
    },
    minCostThreshold: {
      type: "string",
      format: "",
    },
    dismissalCause: {
      type: "string",
      format: "",
    },
    orderBy: {
      type: "string",
      format: "",
    },
    order: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    providerIds: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "CostAnomaliesResponse",
  },
  "CloudCostManagementApi.V2.GetCostAnomaly": {
    anomalyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostAnomalyResponse",
  },
  "CloudCostManagementApi.V2.ListCustomAllocationRules": {
    operationResponseType: "ArbitraryRuleResponseArray",
  },
  "CloudCostManagementApi.V2.CreateCustomAllocationRule": {
    body: {
      type: "ArbitraryCostUpsertRequest",
      format: "",
    },
    operationResponseType: "ArbitraryRuleResponse",
  },
  "CloudCostManagementApi.V2.ReorderCustomAllocationRules": {
    body: {
      type: "ReorderRuleResourceArray",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.ListCustomAllocationRulesStatus": {
    operationResponseType: "ArbitraryRuleStatusResponseArray",
  },
  "CloudCostManagementApi.V2.GetCustomAllocationRule": {
    ruleId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ArbitraryRuleResponse",
  },
  "CloudCostManagementApi.V2.DeleteCustomAllocationRule": {
    ruleId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.UpdateCustomAllocationRule": {
    ruleId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "ArbitraryCostUpsertRequest",
      format: "",
    },
    operationResponseType: "ArbitraryRuleResponse",
  },
  "CloudCostManagementApi.V2.ListCostAWSCURConfigs": {
    operationResponseType: "AwsCURConfigsResponse",
  },
  "CloudCostManagementApi.V2.CreateCostAWSCURConfig": {
    body: {
      type: "AwsCURConfigPostRequest",
      format: "",
    },
    operationResponseType: "AwsCurConfigResponse",
  },
  "CloudCostManagementApi.V2.GetCostAWSCURConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AwsCurConfigResponse",
  },
  "CloudCostManagementApi.V2.DeleteCostAWSCURConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.UpdateCostAWSCURConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "AwsCURConfigPatchRequest",
      format: "",
    },
    operationResponseType: "AwsCURConfigsResponse",
  },
  "CloudCostManagementApi.V2.ListCostAzureUCConfigs": {
    operationResponseType: "AzureUCConfigsResponse",
  },
  "CloudCostManagementApi.V2.CreateCostAzureUCConfigs": {
    body: {
      type: "AzureUCConfigPostRequest",
      format: "",
    },
    operationResponseType: "AzureUCConfigPairsResponse",
  },
  "CloudCostManagementApi.V2.GetCostAzureUCConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "UCConfigPair",
  },
  "CloudCostManagementApi.V2.DeleteCostAzureUCConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.UpdateCostAzureUCConfigs": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "AzureUCConfigPatchRequest",
      format: "",
    },
    operationResponseType: "AzureUCConfigPairsResponse",
  },
  "CloudCostManagementApi.V2.UpsertBudget": {
    body: {
      type: "BudgetWithEntries",
      format: "",
    },
    operationResponseType: "BudgetWithEntries",
  },
  "CloudCostManagementApi.V2.ValidateCsvBudget": {
    operationResponseType: "ValidationResponse",
  },
  "CloudCostManagementApi.V2.UpsertCustomForecast": {
    body: {
      type: "CustomForecastUpsertRequest",
      format: "",
    },
    operationResponseType: "CustomForecastResponse",
  },
  "CloudCostManagementApi.V2.ValidateBudget": {
    body: {
      type: "BudgetValidationRequest",
      format: "",
    },
    operationResponseType: "BudgetValidationResponse",
  },
  "CloudCostManagementApi.V2.GetBudget": {
    budgetId: {
      type: "string",
      format: "",
    },
    actual: {
      type: "boolean",
      format: "",
    },
    forecast: {
      type: "boolean",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "BudgetWithEntries",
  },
  "CloudCostManagementApi.V2.DeleteBudget": {
    budgetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.GetCustomForecast": {
    budgetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomForecastResponse",
  },
  "CloudCostManagementApi.V2.DeleteCustomForecast": {
    budgetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.ListBudgets": {
    operationResponseType: "BudgetArray",
  },
  "CloudCostManagementApi.V2.ListCostCloudAccountsV2": {
    filterCloud: {
      type: "string",
      format: "",
    },
    operationResponseType: "CloudCostAccountsResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsCommitmentList": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    commitmentType: {
      type: "CommitmentsCommitmentType",
      format: "",
    },
    operationResponseType: "CommitmentsListResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsCoverageScalar": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    operationResponseType: "CommitmentsCoverageScalarResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsCoverageTimeseries": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    operationResponseType: "CommitmentsCoverageTimeseriesResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsOnDemandHotspotsScalar": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    operationResponseType: "CommitmentsOnDemandHotspotsScalarResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsSavingsScalar": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    operationResponseType: "CommitmentsSavingsScalarResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsSavingsTimeseries": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    operationResponseType: "CommitmentsSavingsTimeseriesResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsUtilizationScalar": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    commitmentType: {
      type: "CommitmentsCommitmentType",
      format: "",
    },
    operationResponseType: "CommitmentsUtilizationScalarResponse",
  },
  "CloudCostManagementApi.V2.GetCommitmentsUtilizationTimeseries": {
    provider: {
      type: "CommitmentsProvider",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    end: {
      type: "number",
      format: "int64",
    },
    filterBy: {
      type: "string",
      format: "",
    },
    commitmentType: {
      type: "CommitmentsCommitmentType",
      format: "",
    },
    operationResponseType: "CommitmentsUtilizationTimeseriesResponse",
  },
  "CloudCostManagementApi.V2.ListCustomCostsFiles": {
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    filterStatus: {
      type: "string",
      format: "",
    },
    filterName: {
      type: "string",
      format: "",
    },
    filterProvider: {
      type: "Array<string>",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomCostsFileListResponse",
  },
  "CloudCostManagementApi.V2.UploadCustomCostsFile": {
    aiProvider: {
      type: "boolean",
      format: "",
    },
    body: {
      type: "Array<CustomCostsFileLineItem>",
      format: "",
    },
    operationResponseType: "CustomCostsFileUploadResponse",
  },
  "CloudCostManagementApi.V2.GetCustomCostsFile": {
    fileId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomCostsFileGetResponse",
  },
  "CloudCostManagementApi.V2.DeleteCustomCostsFile": {
    fileId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.UpdateCustomCostsFile": {
    fileId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CustomCostsFileUpdateRequest",
      format: "",
    },
    operationResponseType: "CustomCostsFileUploadResponse",
  },
  "CloudCostManagementApi.V2.ListCostGCPUsageCostConfigs": {
    operationResponseType: "GCPUsageCostConfigsResponse",
  },
  "CloudCostManagementApi.V2.CreateCostGCPUsageCostConfig": {
    body: {
      type: "GCPUsageCostConfigPostRequest",
      format: "",
    },
    operationResponseType: "GCPUsageCostConfigResponse",
  },
  "CloudCostManagementApi.V2.GetCostGCPUsageCostConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "GcpUcConfigResponse",
  },
  "CloudCostManagementApi.V2.DeleteCostGCPUsageCostConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.UpdateCostGCPUsageCostConfig": {
    cloudAccountId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "GCPUsageCostConfigPatchRequest",
      format: "",
    },
    operationResponseType: "GCPUsageCostConfigResponse",
  },
  "CloudCostManagementApi.V2.ListCostOCIConfigs": {
    operationResponseType: "OCIConfigsResponse",
  },
  "CloudCostManagementApi.V2.SearchCostRecommendations": {
    pageSize: {
      type: "number",
      format: "int32",
    },
    pageToken: {
      type: "string",
      format: "",
    },
    body: {
      type: "RecommendationsFilterRequest",
      format: "",
    },
    operationResponseType: "CostRecommendationArray",
  },
  "CloudCostManagementApi.V2.AggregateCostRecommendations": {
    body: {
      type: "RecommendationsAggregateRequest",
      format: "",
    },
    operationResponseType: "RecommendationsAggregateResponse",
  },
  "CloudCostManagementApi.V2.ListCostTagDescriptions": {
    filterCloud: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostTagDescriptionsResponse",
  },
  "CloudCostManagementApi.V2.GetCostTagDescriptionByKey": {
    tagKey: {
      type: "string",
      format: "",
    },
    filterCloud: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostTagDescriptionResponse",
  },
  "CloudCostManagementApi.V2.UpsertCostTagDescriptionByKey": {
    tagKey: {
      type: "string",
      format: "",
    },
    body: {
      type: "CostTagDescriptionUpsertRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.DeleteCostTagDescriptionByKey": {
    tagKey: {
      type: "string",
      format: "",
    },
    cloud: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.GenerateCostTagDescriptionByKey": {
    tagKey: {
      type: "string",
      format: "",
    },
    operationResponseType: "GenerateCostTagDescriptionResponse",
  },
  "CloudCostManagementApi.V2.ListCostTagKeys": {
    filterMetric: {
      type: "string",
      format: "",
    },
    filterTags: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "CostTagKeysResponse",
  },
  "CloudCostManagementApi.V2.GetCostTagKey": {
    tagKey: {
      type: "string",
      format: "",
    },
    filterMetric: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "CostTagKeyResponse",
  },
  "CloudCostManagementApi.V2.ListCostTagMetadata": {
    filterMonth: {
      type: "string",
      format: "",
    },
    filterProvider: {
      type: "string",
      format: "",
    },
    filterMetric: {
      type: "string",
      format: "",
    },
    filterTagKey: {
      type: "string",
      format: "",
    },
    filterDaily: {
      type: "CostTagMetadataDailyFilter",
      format: "",
    },
    operationResponseType: "CostTagKeyMetadataResponse",
  },
  "CloudCostManagementApi.V2.GetCostTagMetadataCurrency": {
    filterMonth: {
      type: "string",
      format: "",
    },
    filterProvider: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostCurrencyResponse",
  },
  "CloudCostManagementApi.V2.ListCostTagMetadataMetrics": {
    filterMonth: {
      type: "string",
      format: "",
    },
    filterProvider: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostMetricsResponse",
  },
  "CloudCostManagementApi.V2.ListCostTagMetadataMonths": {
    filterProvider: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostTagMetadataMonthsResponse",
  },
  "CloudCostManagementApi.V2.ListCostTagMetadataOrchestrators": {
    filterMonth: {
      type: "string",
      format: "",
    },
    filterProvider: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostOrchestratorsResponse",
  },
  "CloudCostManagementApi.V2.ListCostTagKeySources": {
    filterMonth: {
      type: "string",
      format: "",
    },
    filterProvider: {
      type: "string",
      format: "",
    },
    filterMetric: {
      type: "string",
      format: "",
    },
    operationResponseType: "CostTagKeySourcesResponse",
  },
  "CloudCostManagementApi.V2.ListCostTags": {
    filterMetric: {
      type: "string",
      format: "",
    },
    filterMatch: {
      type: "string",
      format: "",
    },
    filterTags: {
      type: "Array<string>",
      format: "",
    },
    filterTagKeys: {
      type: "Array<string>",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "CostTagsResponse",
  },
  "CloudCostManagementApi.V2.ListUnitCosts": {
    operationResponseType: "UnitCostsResponse",
  },
  "CloudCostManagementApi.V2.CreateUnitCost": {
    body: {
      type: "UnitCostCreateRequest",
      format: "",
    },
    operationResponseType: "UnitCostResponse",
  },
  "CloudCostManagementApi.V2.GetUnitCost": {
    unitCostId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "UnitCostResponse",
  },
  "CloudCostManagementApi.V2.UpdateUnitCost": {
    unitCostId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UnitCostUpdateRequest",
      format: "",
    },
    operationResponseType: "UnitCostResponse",
  },
  "CloudCostManagementApi.V2.DeleteUnitCost": {
    unitCostId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.ListTagPipelinesRulesets": {
    operationResponseType: "RulesetRespArray",
  },
  "CloudCostManagementApi.V2.CreateTagPipelinesRuleset": {
    body: {
      type: "CreateRulesetRequest",
      format: "",
    },
    operationResponseType: "RulesetResp",
  },
  "CloudCostManagementApi.V2.ReorderTagPipelinesRulesets": {
    body: {
      type: "ReorderRulesetResourceArray",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.ListTagPipelinesRulesetsStatus": {
    operationResponseType: "RulesetStatusRespArray",
  },
  "CloudCostManagementApi.V2.ValidateQuery": {
    body: {
      type: "RulesValidateQueryRequest",
      format: "",
    },
    operationResponseType: "RulesValidateQueryResponse",
  },
  "CloudCostManagementApi.V2.GetTagPipelinesRuleset": {
    rulesetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RulesetResp",
  },
  "CloudCostManagementApi.V2.DeleteTagPipelinesRuleset": {
    rulesetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudCostManagementApi.V2.UpdateTagPipelinesRuleset": {
    rulesetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateRulesetRequest",
      format: "",
    },
    operationResponseType: "RulesetResp",
  },
  "UsageMeteringApi.V2.GetActiveBillingDimensions": {
    operationResponseType: "ActiveBillingDimensionsResponse",
  },
  "UsageMeteringApi.V2.GetMonthlyCostAttribution": {
    startMonth: {
      type: "Date",
      format: "date-time",
    },
    endMonth: {
      type: "Date",
      format: "date-time",
    },
    fields: {
      type: "string",
      format: "",
    },
    sortDirection: {
      type: "SortDirection",
      format: "",
    },
    sortName: {
      type: "string",
      format: "",
    },
    tagBreakdownKeys: {
      type: "string",
      format: "",
    },
    nextRecordId: {
      type: "string",
      format: "",
    },
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "MonthlyCostAttributionResponse",
  },
  "UsageMeteringApi.V2.ListTemporaryGrantRequests": {
    filterStatus: {
      type: "TemporaryGrantRequestStatus",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "uuid",
    },
    filterRequestedByUserId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "TemporaryGrantRequestListResponse",
  },
  "UsageMeteringApi.V2.GetTemporaryGrantRequest": {
    requestId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "TemporaryGrantRequestResponse",
  },
  "UsageMeteringApi.V2.UpdateTemporaryGrantRequest": {
    requestId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "TemporaryGrantRequestDecisionRequest",
      format: "",
    },
    operationResponseType: "TemporaryGrantRequestResponse",
  },
  "UsageMeteringApi.V2.DeleteRequestedTemporaryGrant": {
    requestId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "UsageMeteringApi.V2.GetUsageApplicationSecurityMonitoring": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageApplicationSecurityMonitoringResponse",
  },
  "UsageMeteringApi.V2.GetBillingDimensionMapping": {
    filterMonth: {
      type: "Date",
      format: "date-time",
    },
    filterView: {
      type: "string",
      format: "",
    },
    operationResponseType: "BillingDimensionsMappingResponse",
  },
  "UsageMeteringApi.V2.GetCostByOrg": {
    startMonth: {
      type: "Date",
      format: "date-time",
    },
    endMonth: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "CostByOrgResponse",
  },
  "UsageMeteringApi.V2.GetEstimatedCostByOrg": {
    view: {
      type: "string",
      format: "",
    },
    startMonth: {
      type: "Date",
      format: "date-time",
    },
    endMonth: {
      type: "Date",
      format: "date-time",
    },
    startDate: {
      type: "Date",
      format: "date-time",
    },
    endDate: {
      type: "Date",
      format: "date-time",
    },
    costAggregation: {
      type: "CostAggregationType",
      format: "",
    },
    includeConnectedAccounts: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "CostByOrgResponse",
  },
  "UsageMeteringApi.V2.GetHistoricalCostByOrg": {
    startMonth: {
      type: "Date",
      format: "date-time",
    },
    view: {
      type: "string",
      format: "",
    },
    endMonth: {
      type: "Date",
      format: "date-time",
    },
    includeConnectedAccounts: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "CostByOrgResponse",
  },
  "UsageMeteringApi.V2.GetHourlyUsage": {
    filterTimestampStart: {
      type: "Date",
      format: "date-time",
    },
    filterTimestampEnd: {
      type: "Date",
      format: "date-time",
    },
    filterProductFamilies: {
      type: "string",
      format: "",
    },
    filterIncludeDescendants: {
      type: "boolean",
      format: "",
    },
    filterIncludeConnectedAccounts: {
      type: "boolean",
      format: "",
    },
    filterIncludeBreakdown: {
      type: "boolean",
      format: "",
    },
    filterVersions: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    pageNextRecordId: {
      type: "string",
      format: "",
    },
    operationResponseType: "HourlyUsageResponse",
  },
  "UsageMeteringApi.V2.GetUsageLambdaTracedInvocations": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageLambdaTracedInvocationsResponse",
  },
  "UsageMeteringApi.V2.GetUsageMonthlyResources": {
    filterBillingDimension: {
      type: "string",
      format: "",
    },
    filterMonth: {
      type: "string",
      format: "",
    },
    filterView: {
      type: "MonthlyResourcesView",
      format: "",
    },
    filterIncludeDescendants: {
      type: "boolean",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageNextRecordId: {
      type: "string",
      format: "",
    },
    operationResponseType: "MonthlyResourcesResponse",
  },
  "UsageMeteringApi.V2.GetUsageObservabilityPipelines": {
    startHr: {
      type: "Date",
      format: "date-time",
    },
    endHr: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "UsageObservabilityPipelinesResponse",
  },
  "UsageMeteringApi.V2.GetProjectedCost": {
    view: {
      type: "string",
      format: "",
    },
    includeConnectedAccounts: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ProjectedCostResponse",
  },
  "UsageMeteringApi.V2.ListQuotas": {
    quotaNamespace: {
      type: "string",
      format: "",
    },
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "UsageQuotasListResponse",
  },
  "UsageMeteringApi.V2.CreateQuotas": {
    quotaNamespace: {
      type: "string",
      format: "",
    },
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    createOnly: {
      type: "boolean",
      format: "",
    },
    body: {
      type: "UsageQuotasCreateRequest",
      format: "",
    },
    operationResponseType: "UsageQuotasBulkResponse",
  },
  "UsageMeteringApi.V2.GetQuota": {
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    quotaNamespace: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsageQuotaResponse",
  },
  "UsageMeteringApi.V2.DeleteQuota": {
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    quotaNamespace: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "UsageMeteringApi.V2.UpdateQuota": {
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    quotaNamespace: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "UsageQuotaUpdateRequest",
      format: "",
    },
    operationResponseType: "UsageQuotaResponse",
  },
  "UsageMeteringApi.V2.DeletePendingQuota": {
    includeDescendants: {
      type: "boolean",
      format: "",
    },
    quotaNamespace: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "UsageMeteringApi.V2.GetUsageSummaryAvailableFields": {
    operationResponseType: "UsageSummaryAvailableFieldsResponse",
  },
  "UsageMeteringApi.V2.ListMyTemporaryGrantRequests": {
    filterStatus: {
      type: "TemporaryGrantRequestStatus",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "TemporaryGrantRequestListResponse",
  },
  "UsageMeteringApi.V2.CreateTemporaryGrantRequest": {
    body: {
      type: "TemporaryGrantRequestCreateRequest",
      format: "",
    },
    operationResponseType: "TemporaryGrantRequestResponse",
  },
  "UsageMeteringApi.V2.GetMyTemporaryGrantRequest": {
    requestId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "TemporaryGrantRequestResponse",
  },
  "UsageMeteringApi.V2.DeleteTemporaryGrantRequest": {
    requestId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "UsageMeteringApi.V2.GetUsageAttributionTypes": {
    operationResponseType: "UsageAttributionTypesResponse",
  },
  "CSMAgentsApi.V2.ListAllCSMAgents": {
    page: {
      type: "number",
      format: "int32",
    },
    size: {
      type: "number",
      format: "int32",
    },
    query: {
      type: "string",
      format: "",
    },
    orderDirection: {
      type: "OrderDirection",
      format: "",
    },
    operationResponseType: "CsmAgentsResponse",
  },
  "CSMAgentsApi.V2.ListAllCSMServerlessAgents": {
    page: {
      type: "number",
      format: "int32",
    },
    size: {
      type: "number",
      format: "int32",
    },
    query: {
      type: "string",
      format: "",
    },
    orderDirection: {
      type: "OrderDirection",
      format: "",
    },
    operationResponseType: "CsmAgentsResponse",
  },
  "CSMCoverageAnalysisApi.V2.GetCSMCloudAccountsCoverageAnalysis": {
    operationResponseType: "CsmCloudAccountsCoverageAnalysisResponse",
  },
  "CSMCoverageAnalysisApi.V2.GetCSMHostsAndContainersCoverageAnalysis": {
    operationResponseType: "CsmHostsAndContainersCoverageAnalysisResponse",
  },
  "CSMCoverageAnalysisApi.V2.GetCSMServerlessCoverageAnalysis": {
    operationResponseType: "CsmServerlessCoverageAnalysisResponse",
  },
  "CSMOwnershipApi.V2.GetOwnershipSettings": {
    operationResponseType: "OwnershipSettingsResponse",
  },
  "CSMOwnershipApi.V2.PostOwnershipSettings": {
    body: {
      type: "OwnershipSettingsRequest",
      format: "",
    },
    operationResponseType: "OwnershipSettingsResponse",
  },
  "CSMOwnershipApi.V2.GetOwnershipUntaggedFindings": {
    operationResponseType: "OwnershipUntaggedFindingsResponse",
  },
  "CSMOwnershipApi.V2.ListOwnershipInferences": {
    resourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OwnershipInferenceListResponse",
  },
  "CSMOwnershipApi.V2.ListOwnershipHistory": {
    resourceId: {
      type: "string",
      format: "",
    },
    cursor: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "OwnershipHistoryResponse",
  },
  "CSMOwnershipApi.V2.GetOwnershipInference": {
    resourceId: {
      type: "string",
      format: "",
    },
    ownerType: {
      type: "OwnershipOwnerType",
      format: "",
    },
    ifNoneMatch: {
      type: "string",
      format: "",
    },
    operationResponseType: "OwnershipInferenceResponse",
  },
  "CSMOwnershipApi.V2.GetOwnershipEvidence": {
    resourceId: {
      type: "string",
      format: "",
    },
    ownerType: {
      type: "OwnershipOwnerType",
      format: "",
    },
    ifNoneMatch: {
      type: "string",
      format: "",
    },
    operationResponseType: "OwnershipEvidenceResponse",
  },
  "CSMOwnershipApi.V2.CreateOwnershipFeedback": {
    resourceId: {
      type: "string",
      format: "",
    },
    ownerType: {
      type: "OwnershipOwnerType",
      format: "",
    },
    body: {
      type: "OwnershipFeedbackRequest",
      format: "",
    },
    operationResponseType: "OwnershipFeedbackResponse",
  },
  "CSMOwnershipApi.V2.ListOwnershipHistoryByOwnerType": {
    resourceId: {
      type: "string",
      format: "",
    },
    ownerType: {
      type: "OwnershipOwnerType",
      format: "",
    },
    cursor: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "OwnershipHistoryResponse",
  },
  "CSMSettingsApi.V2.ListCSMAgentlessHosts": {
    page: {
      type: "number",
      format: "int32",
    },
    size: {
      type: "number",
      format: "int32",
    },
    query: {
      type: "string",
      format: "",
    },
    operationResponseType: "CsmAgentlessHostsResponse",
  },
  "CSMSettingsApi.V2.GetCSMAgentlessHostFacetInfo": {
    facet: {
      type: "string",
      format: "",
    },
    search: {
      type: "string",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    operationResponseType: "CsmHostFacetInfoResponse",
  },
  "CSMSettingsApi.V2.ListCSMAgentlessHostFacets": {
    operationResponseType: "CsmAgentlessHostFacetsResponse",
  },
  "CSMSettingsApi.V2.ListCSMUnifiedHosts": {
    page: {
      type: "number",
      format: "int32",
    },
    size: {
      type: "number",
      format: "int32",
    },
    query: {
      type: "string",
      format: "",
    },
    operationResponseType: "CsmUnifiedHostsResponse",
  },
  "CSMSettingsApi.V2.GetCSMUnifiedHostFacetInfo": {
    facet: {
      type: "string",
      format: "",
    },
    search: {
      type: "string",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    operationResponseType: "CsmHostFacetInfoResponse",
  },
  "CSMSettingsApi.V2.ListCSMUnifiedHostFacets": {
    operationResponseType: "CsmUnifiedHostFacetsResponse",
  },
  "DashboardListsApi.V2.GetDashboardListItems": {
    dashboardListId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "DashboardListItems",
  },
  "DashboardListsApi.V2.UpdateDashboardListItems": {
    dashboardListId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "DashboardListUpdateItemsRequest",
      format: "",
    },
    operationResponseType: "DashboardListUpdateItemsResponse",
  },
  "DashboardListsApi.V2.CreateDashboardListItems": {
    dashboardListId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "DashboardListAddItemsRequest",
      format: "",
    },
    operationResponseType: "DashboardListAddItemsResponse",
  },
  "DashboardListsApi.V2.DeleteDashboardListItems": {
    dashboardListId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "DashboardListDeleteItemsRequest",
      format: "",
    },
    operationResponseType: "DashboardListDeleteItemsResponse",
  },
  "DashboardSharingApi.V2.ListSharedDashboardsByDashboardId": {
    dashboardId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListSharedDashboardsResponse",
  },
  "DashboardSecureEmbedApi.V2.CreateDashboardSecureEmbed": {
    dashboardId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecureEmbedCreateRequest",
      format: "",
    },
    operationResponseType: "SecureEmbedCreateResponse",
  },
  "DashboardSecureEmbedApi.V2.GetDashboardSecureEmbed": {
    dashboardId: {
      type: "string",
      format: "",
    },
    token: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecureEmbedGetResponse",
  },
  "DashboardSecureEmbedApi.V2.DeleteDashboardSecureEmbed": {
    dashboardId: {
      type: "string",
      format: "",
    },
    token: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DashboardSecureEmbedApi.V2.UpdateDashboardSecureEmbed": {
    dashboardId: {
      type: "string",
      format: "",
    },
    token: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecureEmbedUpdateRequest",
      format: "",
    },
    operationResponseType: "SecureEmbedUpdateResponse",
  },
  "DashboardsApi.V2.ListDashboardsUsage": {
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    filterEditedBefore: {
      type: "string",
      format: "",
    },
    filterViewedBefore: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListDashboardsUsageResponse",
  },
  "DashboardsApi.V2.GetDashboardUsage": {
    dashboardId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DashboardUsageResponse",
  },
  "DataObservabilityApi.V2.GetDataObservabilityMonitorRunStatus": {
    runId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetDataObservabilityMonitorRunStatusResponse",
  },
  "DataObservabilityApi.V2.RunDataObservabilityMonitor": {
    monitorId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "RunDataObservabilityMonitorResponse",
  },
  "DatasetsApi.V2.GetAllDatasets": {
    operationResponseType: "DatasetResponseMulti",
  },
  "DatasetsApi.V2.CreateDataset": {
    body: {
      type: "DatasetCreateRequest",
      format: "",
    },
    operationResponseType: "DatasetResponseSingle",
  },
  "DatasetsApi.V2.GetDataset": {
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DatasetResponseSingle",
  },
  "DatasetsApi.V2.UpdateDataset": {
    datasetId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DatasetUpdateRequest",
      format: "",
    },
    operationResponseType: "DatasetResponseSingle",
  },
  "DatasetsApi.V2.DeleteDataset": {
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DDSQLApi.V2.ExecuteDdsqlTabularQuery": {
    body: {
      type: "DdsqlTabularQueryRequest",
      format: "",
    },
    operationResponseType: "DdsqlTabularQueryResponse",
  },
  "DDSQLApi.V2.FetchDdsqlTabularQuery": {
    body: {
      type: "DdsqlTabularQueryFetchRequest",
      format: "",
    },
    operationResponseType: "DdsqlTabularQueryResponse",
  },
  "DataDeletionApi.V2.CreateDataDeletionRequest": {
    product: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateDataDeletionRequestBody",
      format: "",
    },
    operationResponseType: "CreateDataDeletionResponseBody",
  },
  "DataDeletionApi.V2.GetDataDeletionRequests": {
    nextPage: {
      type: "string",
      format: "",
    },
    product: {
      type: "string",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    status: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "GetDataDeletionsResponseBody",
  },
  "DataDeletionApi.V2.CancelDataDeletionRequest": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "CancelDataDeletionResponseBody",
  },
  "DEMApi.V2.CreateJourney": {
    body: {
      type: "DemJourneyCreateRequest",
      format: "",
    },
    operationResponseType: "DemJourneyResponse",
  },
  "DEMApi.V2.DeleteIgnoredInferredJourney": {
    journeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DEMApi.V2.SearchInferredJourneys": {
    status: {
      type: "DemInferredJourneyStatus",
      format: "",
    },
    q: {
      type: "string",
      format: "",
    },
    appId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DemSearchInferredJourneysResponse",
  },
  "DEMApi.V2.IgnoreInferredJourney": {
    journeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DEMApi.V2.SearchJourneys": {
    query: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    creator: {
      type: "string",
      format: "",
    },
    team: {
      type: "string",
      format: "",
    },
    appId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DemJourneysListResponse",
  },
  "DEMApi.V2.BatchGetJourneysByTestSuiteIDs": {
    body: {
      type: "DemBatchGetJourneysRequest",
      format: "",
    },
    operationResponseType: "DemJourneysListResponse",
  },
  "DEMApi.V2.UpdateJourneyVariant": {
    variantId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DemVariantRequest",
      format: "",
    },
    operationResponseType: "DemVariantResponse",
  },
  "DEMApi.V2.DeleteJourneyVariant": {
    variantId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DEMApi.V2.GetJourney": {
    journeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DemJourneyResponse",
  },
  "DEMApi.V2.UpdateJourney": {
    journeyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DemJourneyCreateRequest",
      format: "",
    },
    operationResponseType: "DemJourneyResponse",
  },
  "DEMApi.V2.DeleteJourney": {
    journeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DEMApi.V2.GetJourneyRecommendedTests": {
    journeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DemRecommendedTestsResponse",
  },
  "DEMApi.V2.CreateJourneyVariant": {
    journeyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DemVariantRequest",
      format: "",
    },
    operationResponseType: "DemVariantResponse",
  },
  "DEMApi.V2.CreateTestSuiteForJourney": {
    publicJourneyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DemCreateJourneyTestSuiteRequest",
      format: "",
    },
    operationResponseType: "DemJourneyTestSuiteResponse",
  },
  "DeploymentGatesApi.V2.ListDeploymentGates": {
    filterService: {
      type: "string",
      format: "",
    },
    filterEnv: {
      type: "string",
      format: "",
    },
    filterIdentifier: {
      type: "string",
      format: "",
    },
    filterDryRun: {
      type: "boolean",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "DeploymentGatesListResponse",
  },
  "DeploymentGatesApi.V2.CreateDeploymentGate": {
    body: {
      type: "CreateDeploymentGateParams",
      format: "",
    },
    operationResponseType: "DeploymentGateResponse",
  },
  "DeploymentGatesApi.V2.ListDeploymentGateEvaluations": {
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    filterService: {
      type: "Array<string>",
      format: "",
    },
    filterEnv: {
      type: "Array<string>",
      format: "",
    },
    filterIdentifier: {
      type: "Array<string>",
      format: "",
    },
    filterStatus: {
      type: "Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>",
      format: "",
    },
    filterDryRun: {
      type: "boolean",
      format: "",
    },
    filterEvaluationId: {
      type: "string",
      format: "uuid",
    },
    filterGateId: {
      type: "string",
      format: "uuid",
    },
    filterVersion: {
      type: "Array<string>",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeploymentGateEvaluationsResponse",
  },
  "DeploymentGatesApi.V2.ListDeploymentRuleEvaluations": {
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    filterGateEvaluationId: {
      type: "string",
      format: "uuid",
    },
    filterEvaluationId: {
      type: "string",
      format: "uuid",
    },
    filterGateId: {
      type: "string",
      format: "uuid",
    },
    filterRuleId: {
      type: "string",
      format: "uuid",
    },
    filterService: {
      type: "Array<string>",
      format: "",
    },
    filterEnv: {
      type: "Array<string>",
      format: "",
    },
    filterIdentifier: {
      type: "Array<string>",
      format: "",
    },
    filterVersion: {
      type: "Array<string>",
      format: "",
    },
    filterStatus: {
      type: "Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>",
      format: "",
    },
    filterType: {
      type: "Array<DeploymentGateRuleEvaluationType>",
      format: "",
    },
    filterDryRun: {
      type: "boolean",
      format: "",
    },
    filterGateDryRun: {
      type: "boolean",
      format: "",
    },
    filterName: {
      type: "Array<string>",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeploymentGateRuleEvaluationsResponse",
  },
  "DeploymentGatesApi.V2.GetDeploymentGateRules": {
    gateId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeploymentGateRulesResponse",
  },
  "DeploymentGatesApi.V2.CreateDeploymentRule": {
    gateId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateDeploymentRuleParams",
      format: "",
    },
    operationResponseType: "DeploymentRuleResponse",
  },
  "DeploymentGatesApi.V2.GetDeploymentRule": {
    gateId: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeploymentRuleResponse",
  },
  "DeploymentGatesApi.V2.UpdateDeploymentRule": {
    gateId: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateDeploymentRuleParams",
      format: "",
    },
    operationResponseType: "DeploymentRuleResponse",
  },
  "DeploymentGatesApi.V2.DeleteDeploymentRule": {
    gateId: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DeploymentGatesApi.V2.GetDeploymentGate": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeploymentGateResponse",
  },
  "DeploymentGatesApi.V2.UpdateDeploymentGate": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateDeploymentGateParams",
      format: "",
    },
    operationResponseType: "DeploymentGateResponse",
  },
  "DeploymentGatesApi.V2.DeleteDeploymentGate": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DeploymentGatesApi.V2.TriggerDeploymentGatesEvaluation": {
    body: {
      type: "DeploymentGatesEvaluationRequest",
      format: "",
    },
    operationResponseType: "DeploymentGatesEvaluationResponse",
  },
  "DeploymentGatesApi.V2.GetDeploymentGatesEvaluationResult": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "DeploymentGatesEvaluationResultResponse",
  },
  "DomainAllowlistApi.V2.GetDomainAllowlist": {
    operationResponseType: "DomainAllowlistResponse",
  },
  "DomainAllowlistApi.V2.PatchDomainAllowlist": {
    body: {
      type: "DomainAllowlistRequest",
      format: "",
    },
    operationResponseType: "DomainAllowlistResponse",
  },
  "DowntimesApi.V2.ListDowntimes": {
    currentOnly: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListDowntimesResponse",
  },
  "DowntimesApi.V2.CreateDowntime": {
    body: {
      type: "DowntimeCreateRequest",
      format: "",
    },
    operationResponseType: "DowntimeResponse",
  },
  "DowntimesApi.V2.GetDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    withRunAs: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "DowntimeResponse",
  },
  "DowntimesApi.V2.CancelDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DowntimesApi.V2.UpdateDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DowntimeUpdateRequest",
      format: "",
    },
    operationResponseType: "DowntimeResponse",
  },
  "DowntimesApi.V2.ListMonitorDowntimes": {
    monitorId: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "MonitorDowntimeMatchResponse",
  },
  "ErrorTrackingApi.V2.ListErrorTrackingSkipReasons": {
    filterId: {
      type: "Array<string>",
      format: "",
    },
    filterSource: {
      type: "Array<ErrorTrackingIngestionSource>",
      format: "",
    },
    operationResponseType: "ErrorTrackingSkipReasonsResponse",
  },
  "ErrorTrackingApi.V2.GetErrorTrackingIngestionSummary": {
    filterFrom: {
      type: "number",
      format: "int64",
    },
    filterTo: {
      type: "number",
      format: "int64",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterSource: {
      type: "Array<ErrorTrackingIngestionSource>",
      format: "",
    },
    operationResponseType: "ErrorTrackingIngestionSummaryResponse",
  },
  "ErrorTrackingApi.V2.SearchIssues": {
    include: {
      type: "Array<SearchIssuesIncludeQueryParameterItem>",
      format: "",
    },
    body: {
      type: "IssuesSearchRequest",
      format: "",
    },
    operationResponseType: "IssuesSearchResponse",
  },
  "ErrorTrackingApi.V2.GetIssue": {
    issueId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<GetIssueIncludeQueryParameterItem>",
      format: "",
    },
    filterSamplesBiases: {
      type: "Array<IssueSampleBias>",
      format: "",
    },
    operationResponseType: "IssueResponse",
  },
  "ErrorTrackingApi.V2.UpdateIssueAssignee": {
    issueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IssueUpdateAssigneeRequest",
      format: "",
    },
    operationResponseType: "IssueResponse",
  },
  "ErrorTrackingApi.V2.DeleteIssueAssignee": {
    issueId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ErrorTrackingApi.V2.GetIssueImpact": {
    issueId: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "number",
      format: "int64",
    },
    filterTo: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "IssueImpactResponse",
  },
  "ErrorTrackingApi.V2.SnoozeIssue": {
    issueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IssueSnoozeRequest",
      format: "",
    },
    operationResponseType: "IssueResponse",
  },
  "ErrorTrackingApi.V2.UpdateIssueState": {
    issueId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IssueUpdateStateRequest",
      format: "",
    },
    operationResponseType: "IssueResponse",
  },
  "EndUserDeviceMonitoringApi.V2.GetEUDMDevices": {
    bssid: {
      type: "Array<string>",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeviceBaseArray",
  },
  "EndUserDeviceMonitoringApi.V2.GetEUDMDevice": {
    deviceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DeviceDetails",
  },
  "EventsApi.V2.ListEvents": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "string",
      format: "",
    },
    filterTo: {
      type: "string",
      format: "",
    },
    sort: {
      type: "EventsSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "EventsListResponse",
  },
  "EventsApi.V2.CreateEvent": {
    body: {
      type: "EventCreateRequestPayload",
      format: "",
    },
    operationResponseType: "EventCreateResponsePayload",
  },
  "EventsApi.V2.SearchEvents": {
    body: {
      type: "EventsListRequest",
      format: "",
    },
    operationResponseType: "EventsListResponse",
  },
  "EventsApi.V2.GetEvent": {
    eventId: {
      type: "string",
      format: "",
    },
    operationResponseType: "V2EventResponse",
  },
  "ExperimentsApi.V2.ListExperiments": {
    concludedSince: {
      type: "Date",
      format: "date-time",
    },
    createdSince: {
      type: "Date",
      format: "date-time",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    protocolId: {
      type: "Array<string>",
      format: "",
    },
    resultsUpdatedBefore: {
      type: "Date",
      format: "date-time",
    },
    resultsUpdatedSince: {
      type: "Date",
      format: "date-time",
    },
    search: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    status: {
      type: "Array<string>",
      format: "",
    },
    tags: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "ExperimentsExperimentV2ListDTOArray",
  },
  "ExperimentsApi.V2.CreateExperiment": {
    body: {
      type: "ExperimentsCreateExperimentV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsExperimentV2DTO",
  },
  "ExperimentsApi.V2.ListBandits": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "Array<string>",
      format: "",
    },
    filterSubjectTypeId: {
      type: "Array<string>",
      format: "",
    },
    filterTags: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "ExperimentsBanditV2ListDTOArray",
  },
  "ExperimentsApi.V2.CreateBandit": {
    body: {
      type: "ExperimentsCreateBanditV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsBanditV2DTO",
  },
  "ExperimentsApi.V2.GetBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsBanditV2DTO",
  },
  "ExperimentsApi.V2.DeleteBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.PatchBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsPatchBanditV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsBanditV2DTO",
  },
  "ExperimentsApi.V2.PauseBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.ListBanditPolicies": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsBanditPolicyHistoryV2DTOArray",
  },
  "ExperimentsApi.V2.RefreshBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    fullRefresh: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ExperimentsBanditRefreshV2DTO",
  },
  "ExperimentsApi.V2.GetBanditResults": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "ExperimentsBanditResultsV2DTO",
  },
  "ExperimentsApi.V2.ResumeBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.StartBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.StopBandit": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsStopBanditV2Request",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.GetBanditTrafficSummary": {
    banditId: {
      type: "string",
      format: "uuid",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    operationResponseType: "ExperimentsBanditTrafficSummaryV2DTO",
  },
  "ExperimentsApi.V2.ListExposureSQLModels": {
    include: {
      type: "Array<string>",
      format: "",
    },
    includeArchived: {
      type: "boolean",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    search: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsExposureSQLModelV2DTOArray",
  },
  "ExperimentsApi.V2.CreateExposureSQLModel": {
    body: {
      type: "ExperimentsCreateExposureSQLModelV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsExposureSQLModelV2DTO",
  },
  "ExperimentsApi.V2.GetExposureSQLModel": {
    exposureSqlModelId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "ExperimentsExposureSQLModelV2DTO",
  },
  "ExperimentsApi.V2.UpdateExposureSQLModel": {
    exposureSqlModelId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "Array<string>",
      format: "",
    },
    body: {
      type: "ExperimentsCreateExposureSQLModelV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsUpdateExposureSQLModelV2Response",
  },
  "ExperimentsApi.V2.ArchiveExposureSQLModel": {
    exposureSqlModelId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.UnarchiveExposureSQLModel": {
    exposureSqlModelId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.ListMetricCollections": {
    include: {
      type: "Array<string>",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    search: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsMetricCollectionV2DTOArray",
  },
  "ExperimentsApi.V2.CreateMetricCollection": {
    body: {
      type: "ExperimentsCreateMetricCollectionV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsMetricCollectionV2DTO",
  },
  "ExperimentsApi.V2.GetMetricCollection": {
    metricCollectionId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsMetricCollectionV2DTO",
  },
  "ExperimentsApi.V2.DeleteMetricCollection": {
    metricCollectionId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.UpdateMetricCollection": {
    metricCollectionId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsPatchMetricCollectionV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsMetricCollectionV2DTO",
  },
  "ExperimentsApi.V2.ListMetricSQLModels": {
    include: {
      type: "Array<string>",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsMetricSQLModelV2DTOArray",
  },
  "ExperimentsApi.V2.CreateMetricSQLModel": {
    body: {
      type: "ExperimentsCreateMetricSQLModelV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsMetricSQLModelV2DTO",
  },
  "ExperimentsApi.V2.GetMetricSQLModel": {
    include: {
      type: "Array<string>",
      format: "",
    },
    metricSqlModelId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsMetricSQLModelV2DTO",
  },
  "ExperimentsApi.V2.UpdateMetricSQLModel": {
    metricSqlModelId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsCreateMetricSQLModelV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsUpdateMetricSQLModelV2Response",
  },
  "ExperimentsApi.V2.ListMetrics": {
    include: {
      type: "Array<string>",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    search: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsMetricV2DTOArray",
  },
  "ExperimentsApi.V2.CreateMetric": {
    body: {
      type: "ExperimentsCreateMetricV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsMetricV2DTO",
  },
  "ExperimentsApi.V2.GetMetric": {
    include: {
      type: "Array<string>",
      format: "",
    },
    metricId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsMetricV2DTO",
  },
  "ExperimentsApi.V2.DeleteMetric": {
    metricId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.UpdateMetric": {
    metricId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsUpdateMetricV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsMetricV2DTO",
  },
  "ExperimentsApi.V2.ListExperimentProtocols": {
    filterStatus: {
      type: "Array<ExperimentsPublicProtocolResponseDataAttributesStatus>",
      format: "",
    },
    filterPrimaryMetricId: {
      type: "string",
      format: "uuid",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterSubjectTypeId: {
      type: "string",
      format: "uuid",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsPublicProtocolListResponseArray",
  },
  "ExperimentsApi.V2.CreateExperimentProtocol": {
    body: {
      type: "ExperimentsCreateExperimentProtocolRequest",
      format: "",
    },
    operationResponseType: "ExperimentsPublicProtocolResponse",
  },
  "ExperimentsApi.V2.GetExperimentProtocol": {
    protocolId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsPublicProtocolResponse",
  },
  "ExperimentsApi.V2.ReplaceExperimentProtocol": {
    protocolId: {
      type: "string",
      format: "uuid",
    },
    expectedUpdatedAt: {
      type: "string",
      format: "",
    },
    body: {
      type: "ExperimentsReplaceExperimentProtocolRequest",
      format: "",
    },
    operationResponseType: "ExperimentsPublicProtocolResponse",
  },
  "ExperimentsApi.V2.DeleteExperimentProtocol": {
    protocolId: {
      type: "string",
      format: "uuid",
    },
    expectedUpdatedAt: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.PatchExperimentProtocol": {
    protocolId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsPatchExperimentProtocolRequest",
      format: "",
    },
    operationResponseType: "ExperimentsPublicProtocolResponse",
  },
  "ExperimentsApi.V2.ArchiveExperimentProtocol": {
    protocolId: {
      type: "string",
      format: "uuid",
    },
    expectedUpdatedAt: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsPublicProtocolResponse",
  },
  "ExperimentsApi.V2.PublishExperimentProtocol": {
    protocolId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsPublicProtocolResponse",
  },
  "ExperimentsApi.V2.RefreshExperimentResultsForOrg": {
    fullRefresh: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ExperimentsRefreshExperimentResultsV2DTOArray",
  },
  "ExperimentsApi.V2.ListSubjectTypes": {
    include: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    search: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "ExperimentsSubjectTypeV2DTOArray",
  },
  "ExperimentsApi.V2.CreateSubjectType": {
    body: {
      type: "ExperimentsCreateSubjectTypeV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsSubjectTypeV2DTO",
  },
  "ExperimentsApi.V2.GetSubjectType": {
    include: {
      type: "string",
      format: "",
    },
    subjectTypeId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsSubjectTypeV2DTO",
  },
  "ExperimentsApi.V2.DeleteSubjectType": {
    subjectTypeId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.PatchSubjectType": {
    subjectTypeId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsPatchSubjectTypeV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsSubjectTypeV2DTO",
  },
  "ExperimentsApi.V2.SetDefaultSubjectType": {
    subjectTypeId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.GetExperiment": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsExperimentV2DTO",
  },
  "ExperimentsApi.V2.DeleteExperiment": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.PatchExperiment": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsPatchExperimentV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsPatchExperimentV2Response",
  },
  "ExperimentsApi.V2.GetExperimentAnalysisPlan": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsAnalysisPlanV2DTO",
  },
  "ExperimentsApi.V2.UpdateExperimentAnalysisPlanAttributes": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsAnalysisPlanWriteV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsAnalysisPlanV2MutationResponse",
  },
  "ExperimentsApi.V2.CancelExperiment": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsCancelExperimentV2Request",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.ConcludeExperiment": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsConcludeExperimentV2Request",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.GetExperimentDiagnostics": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsExperimentDiagnosticsV2DTO",
  },
  "ExperimentsApi.V2.ListExperimentHoldouts": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsExperimentHoldoutV2DTOArray",
  },
  "ExperimentsApi.V2.ListExperimentMetricGroups": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsExperimentMetricGroupV2DTOArray",
  },
  "ExperimentsApi.V2.CreateExperimentMetricGroup": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsCreateExperimentMetricGroupV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsExperimentMetricGroupMutationV2",
  },
  "ExperimentsApi.V2.CreateExperimentMetricGroupFromCollection": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    metricCollectionId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsExperimentMetricGroupMutationV2",
  },
  "ExperimentsApi.V2.DeleteExperimentMetricGroup": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    metricGroupId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.UpdateExperimentMetricGroup": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    metricGroupId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsPatchExperimentMetricGroupV2Request",
      format: "",
    },
    operationResponseType: "ExperimentsExperimentMetricGroupMutationV2",
  },
  "ExperimentsApi.V2.GetExperimentResults": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsVariantResultsV2DTOArray",
  },
  "ExperimentsApi.V2.RefreshExperimentResults": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    fullRefresh: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ExperimentsRefreshExperimentResultsV2DTO",
  },
  "ExperimentsApi.V2.StartExperiment": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ExperimentsStartExperimentV2Request",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ExperimentsApi.V2.GetExperimentTrafficSummary": {
    experimentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ExperimentsTrafficSummaryV2DTO",
  },
  "FeatureFlagsApi.V2.ListFeatureFlags": {
    key: {
      type: "string",
      format: "",
    },
    isArchived: {
      type: "boolean",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    tags: {
      type: "Array<string>",
      format: "",
    },
    teams: {
      type: "Array<string>",
      format: "",
    },
    productionStatus: {
      type: "Array<FeatureFlagProductionStatus>",
      format: "",
    },
    distributionChannel: {
      type: "FeatureFlagDistributionChannel",
      format: "",
    },
    search: {
      type: "string",
      format: "",
    },
    valueType: {
      type: "Array<ValueType>",
      format: "",
    },
    createdBy: {
      type: "Array<string>",
      format: "",
    },
    flagIds: {
      type: "Array<string>",
      format: "",
    },
    stalenessStatus: {
      type: "FeatureFlagStalenessStatus",
      format: "",
    },
    savedFilterId: {
      type: "string",
      format: "uuid",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListFeatureFlagsResponse",
  },
  "FeatureFlagsApi.V2.CreateFeatureFlag": {
    creationSource: {
      type: "FeatureFlagCreationSource",
      format: "",
    },
    body: {
      type: "CreateFeatureFlagRequest",
      format: "",
    },
    operationResponseType: "FeatureFlagResponse",
  },
  "FeatureFlagsApi.V2.ListFeatureFlagsEnvironments": {
    name: {
      type: "string",
      format: "",
    },
    key: {
      type: "string",
      format: "",
    },
    ddEnv: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListEnvironmentsResponse",
  },
  "FeatureFlagsApi.V2.CreateFeatureFlagsEnvironment": {
    body: {
      type: "CreateEnvironmentRequest",
      format: "",
    },
    operationResponseType: "EnvironmentResponse",
  },
  "FeatureFlagsApi.V2.GetFeatureFlagsEnvironment": {
    environmentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "EnvironmentResponse",
  },
  "FeatureFlagsApi.V2.UpdateFeatureFlagsEnvironment": {
    environmentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateEnvironmentRequest",
      format: "",
    },
    operationResponseType: "EnvironmentResponse",
  },
  "FeatureFlagsApi.V2.DeleteFeatureFlagsEnvironment": {
    environmentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "FeatureFlagsApi.V2.PauseExposureSchedule": {
    exposureScheduleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AllocationExposureScheduleResponse",
  },
  "FeatureFlagsApi.V2.ResumeExposureSchedule": {
    exposureScheduleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AllocationExposureScheduleResponse",
  },
  "FeatureFlagsApi.V2.StartExposureSchedule": {
    exposureScheduleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AllocationExposureScheduleResponse",
  },
  "FeatureFlagsApi.V2.StopExposureSchedule": {
    exposureScheduleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "AllocationExposureScheduleResponse",
  },
  "FeatureFlagsApi.V2.ListFeatureFlagHistory": {
    startDate: {
      type: "Date",
      format: "date-time",
    },
    endDate: {
      type: "Date",
      format: "date-time",
    },
    teams: {
      type: "Array<string>",
      format: "",
    },
    tags: {
      type: "Array<string>",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    environmentId: {
      type: "string",
      format: "uuid",
    },
    includeSuggestionEvents: {
      type: "boolean",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListFeatureFlagHistoryResponse",
  },
  "FeatureFlagsApi.V2.ExportFeatureFlagHistory": {
    startDate: {
      type: "Date",
      format: "date-time",
    },
    endDate: {
      type: "Date",
      format: "date-time",
    },
    teams: {
      type: "Array<string>",
      format: "",
    },
    tags: {
      type: "Array<string>",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    environmentId: {
      type: "string",
      format: "uuid",
    },
    includeSuggestionEvents: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "string",
  },
  "FeatureFlagsApi.V2.ListSavedFilters": {
    search: {
      type: "string",
      format: "",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    includeArchived: {
      type: "boolean",
      format: "",
    },
    includeRules: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SavedFiltersListResponse",
  },
  "FeatureFlagsApi.V2.CreateSavedFilter": {
    body: {
      type: "CreateSavedFilterRequest",
      format: "",
    },
    operationResponseType: "SavedFilterResponse",
  },
  "FeatureFlagsApi.V2.GetSavedFilter": {
    savedFilterId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "SavedFilterResponse",
  },
  "FeatureFlagsApi.V2.UpdateSavedFilterAttributes": {
    savedFilterId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "PatchSavedFilterRequest",
      format: "",
    },
    operationResponseType: "SavedFilterResponse",
  },
  "FeatureFlagsApi.V2.GetFlagSuggestion": {
    suggestionId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "FeatureFlagSuggestionResponse",
  },
  "FeatureFlagsApi.V2.DeleteFlagSuggestion": {
    suggestionId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "FeatureFlagsApi.V2.ApplyFlagSuggestion": {
    suggestionId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "FeatureFlagSuggestionResponse",
  },
  "FeatureFlagsApi.V2.ApproveFlagSuggestion": {
    suggestionId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ApproveFlagSuggestionRequest",
      format: "",
    },
    operationResponseType: "FeatureFlagSuggestionResponse",
  },
  "FeatureFlagsApi.V2.RejectFlagSuggestion": {
    suggestionId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RejectFlagSuggestionRequest",
      format: "",
    },
    operationResponseType: "FeatureFlagSuggestionResponse",
  },
  "FeatureFlagsApi.V2.GetFeatureFlag": {
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "FeatureFlagResponse",
  },
  "FeatureFlagsApi.V2.UpdateFeatureFlag": {
    creationSource: {
      type: "FeatureFlagCreationSource",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateFeatureFlagRequest",
      format: "",
    },
    operationResponseType: "FeatureFlagResponse",
  },
  "FeatureFlagsApi.V2.ArchiveFeatureFlag": {
    creationSource: {
      type: "FeatureFlagCreationSource",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "FeatureFlagResponse",
  },
  "FeatureFlagsApi.V2.UpdateAllocationsForFeatureFlagInEnvironment": {
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    environmentId: {
      type: "string",
      format: "uuid",
    },
    defaultVariantKey: {
      type: "string",
      format: "",
    },
    body: {
      type: "OverwriteAllocationsRequest",
      format: "",
    },
    operationResponseType: "ListAllocationsResponse",
  },
  "FeatureFlagsApi.V2.CreateAllocationsForFeatureFlagInEnvironment": {
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    environmentId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CreateAllocationsRequest",
      format: "",
    },
    operationResponseType: "AllocationResponse",
  },
  "FeatureFlagsApi.V2.DisableFeatureFlagEnvironment": {
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    environmentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "FeatureFlagsApi.V2.EnableFeatureFlagEnvironment": {
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    environmentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "FeatureFlagsApi.V2.UpdateFeatureFlagApprovals": {
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateFeatureFlagApprovalsRequest",
      format: "",
    },
    operationResponseType: "FeatureFlagResponse",
  },
  "FeatureFlagsApi.V2.CreateFlagSuggestion": {
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CreateFlagSuggestionRequest",
      format: "",
    },
    operationResponseType: "FeatureFlagSuggestionResponse",
  },
  "FeatureFlagsApi.V2.UnarchiveFeatureFlag": {
    creationSource: {
      type: "FeatureFlagCreationSource",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "FeatureFlagResponse",
  },
  "FeatureFlagsApi.V2.CreateVariantForFeatureFlag": {
    creationSource: {
      type: "FeatureFlagCreationSource",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CreateVariantRequest",
      format: "",
    },
    operationResponseType: "VariantResponse",
  },
  "FeatureFlagsApi.V2.UpdateVariantForFeatureFlag": {
    creationSource: {
      type: "FeatureFlagCreationSource",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    variantId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateVariantRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "FeatureFlagsApi.V2.DeleteVariantFromFeatureFlag": {
    creationSource: {
      type: "FeatureFlagCreationSource",
      format: "",
    },
    featureFlagId: {
      type: "string",
      format: "uuid",
    },
    variantId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "FormsApi.V2.ListForms": {
    operationResponseType: "FormsResponse",
  },
  "FormsApi.V2.CreateForm": {
    body: {
      type: "CreateFormRequest",
      format: "",
    },
    operationResponseType: "FormResponse",
  },
  "FormsApi.V2.CreateAndPublishForm": {
    body: {
      type: "CreateFormRequest",
      format: "",
    },
    operationResponseType: "FormResponse",
  },
  "FormsApi.V2.GetForm": {
    formId: {
      type: "string",
      format: "uuid",
    },
    version: {
      type: "string",
      format: "",
    },
    operationResponseType: "FormResponse",
  },
  "FormsApi.V2.DeleteForm": {
    formId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "DeleteFormResponse",
  },
  "FormsApi.V2.UpdateForm": {
    formId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpdateFormRequest",
      format: "",
    },
    operationResponseType: "FormResponse",
  },
  "FormsApi.V2.CloneForm": {
    formId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CloneFormRequest",
      format: "",
    },
    operationResponseType: "FormResponse",
  },
  "FormsApi.V2.PublishForm": {
    formId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "PublishFormRequest",
      format: "",
    },
    operationResponseType: "FormPublicationResponse",
  },
  "FormsApi.V2.UpsertFormVersion": {
    formId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpsertFormVersionRequest",
      format: "",
    },
    operationResponseType: "FormVersionResponse",
  },
  "FormsApi.V2.UpsertAndPublishFormVersion": {
    formId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpsertAndPublishFormVersionRequest",
      format: "",
    },
    operationResponseType: "FormResponse",
  },
  "OrganizationsApi.V2.ListGlobalOrgs": {
    userHandle: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "GlobalOrgsResponse",
  },
  "OrganizationsApi.V2.UpdateLoginOrgConfigsMaxSessionDuration": {
    body: {
      type: "MaxSessionDurationUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OrganizationsApi.V2.ListOrgs": {
    filterName: {
      type: "string",
      format: "",
    },
    operationResponseType: "ManagedOrgsResponse",
  },
  "OrganizationsApi.V2.UpdateOrgSamlConfigurations": {
    body: {
      type: "OrgSAMLPreferencesUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OrganizationsApi.V2.ListOrgConfigs": {
    operationResponseType: "OrgConfigListResponse",
  },
  "OrganizationsApi.V2.GetOrgConfig": {
    orgConfigName: {
      type: "string",
      format: "",
    },
    operationResponseType: "OrgConfigGetResponse",
  },
  "OrganizationsApi.V2.UpdateOrgConfig": {
    orgConfigName: {
      type: "string",
      format: "",
    },
    body: {
      type: "OrgConfigWriteRequest",
      format: "",
    },
    operationResponseType: "OrgConfigGetResponse",
  },
  "OrganizationsApi.V2.ListSAMLConfigurations": {
    operationResponseType: "SAMLConfigurationsResponse",
  },
  "OrganizationsApi.V2.UploadIdPMetadata": {
    idpFile: {
      type: "HttpFile",
      format: "binary",
    },
    operationResponseType: "{}",
  },
  "OrganizationsApi.V2.GetSAMLConfiguration": {
    samlConfigUuid: {
      type: "string",
      format: "",
    },
    operationResponseType: "SAMLConfigurationResponse",
  },
  "OrganizationsApi.V2.UpdateSAMLConfiguration": {
    samlConfigUuid: {
      type: "string",
      format: "",
    },
    body: {
      type: "SAMLConfigurationUpdateRequest",
      format: "",
    },
    operationResponseType: "SAMLConfigurationResponse",
  },
  "GovernanceConsoleApi.V2.GetGovernanceConfig": {
    operationResponseType: "GovernanceConfigResponse",
  },
  "GovernanceConsoleApi.V2.ListGovernanceControls": {
    operationResponseType: "GovernanceControlsResponse",
  },
  "GovernanceConsoleApi.V2.GetGovernanceControl": {
    detectionType: {
      type: "string",
      format: "",
    },
    operationResponseType: "GovernanceControlResponse",
  },
  "GovernanceConsoleApi.V2.UpdateGovernanceControl": {
    detectionType: {
      type: "string",
      format: "",
    },
    body: {
      type: "GovernanceControlUpdateRequest",
      format: "",
    },
    operationResponseType: "GovernanceControlResponse",
  },
  "GovernanceConsoleApi.V2.ListGovernanceControlDetections": {
    detectionType: {
      type: "string",
      format: "",
    },
    filterState: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "GovernanceControlDetectionsResponse",
  },
  "GovernanceConsoleApi.V2.GetGovernanceControlNotificationSettings": {
    detectionType: {
      type: "string",
      format: "",
    },
    operationResponseType: "ControlNotificationSettingsResponse",
  },
  "GovernanceConsoleApi.V2.UpdateGovernanceControlNotificationSettings": {
    detectionType: {
      type: "string",
      format: "",
    },
    body: {
      type: "ControlNotificationSettingsUpdateRequest",
      format: "",
    },
    operationResponseType: "ControlNotificationSettingsResponse",
  },
  "GovernanceConsoleApi.V2.MitigateGovernanceDetections": {
    body: {
      type: "GovernanceMitigationRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "GovernanceConsoleApi.V2.GetGovernanceDetection": {
    detectionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GovernanceControlDetectionResponse",
  },
  "GovernanceConsoleApi.V2.UpdateGovernanceDetection": {
    detectionId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GovernanceControlDetectionUpdateRequest",
      format: "",
    },
    operationResponseType: "GovernanceControlDetectionResponse",
  },
  "GovernanceConsoleApi.V2.ListGovernanceInsights": {
    filterProduct: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "GovernanceInsightsResponse",
  },
  "GovernanceConsoleApi.V2.GetGovernanceNotificationSettings": {
    operationResponseType: "GovernanceNotificationSettingsResponse",
  },
  "GovernanceConsoleApi.V2.UpdateGovernanceNotificationSettings": {
    body: {
      type: "GovernanceNotificationSettingsUpdateRequest",
      format: "",
    },
    operationResponseType: "GovernanceNotificationSettingsResponse",
  },
  "TagRulesApi.V2.ListTagRules": {
    includeDisabled: {
      type: "boolean",
      format: "",
    },
    includeDeleted: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "TagRuleInclude",
      format: "",
    },
    filterSource: {
      type: "TagRuleSource",
      format: "",
    },
    tsStart: {
      type: "number",
      format: "int64",
    },
    tsEnd: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "TagRulesListResponse",
  },
  "TagRulesApi.V2.CreateTagRule": {
    body: {
      type: "TagRuleCreateRequest",
      format: "",
    },
    operationResponseType: "TagRuleResponse",
  },
  "TagRulesApi.V2.GetTagRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    include: {
      type: "TagRuleInclude",
      format: "",
    },
    tsStart: {
      type: "number",
      format: "int64",
    },
    tsEnd: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "TagRuleResponse",
  },
  "TagRulesApi.V2.DeleteTagRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    hardDelete: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TagRulesApi.V2.UpdateTagRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "TagRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "TagRuleResponse",
  },
  "TagRulesApi.V2.GetTagRuleScore": {
    ruleId: {
      type: "string",
      format: "",
    },
    tsStart: {
      type: "number",
      format: "int64",
    },
    tsEnd: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "TagRuleScoreResponse",
  },
  "HighAvailabilityMultiRegionApi.V2.GetHamrOrgConnection": {
    operationResponseType: "HamrOrgConnectionResponse",
  },
  "HighAvailabilityMultiRegionApi.V2.CreateHamrOrgConnection": {
    body: {
      type: "HamrOrgConnectionRequest",
      format: "",
    },
    operationResponseType: "HamrOrgConnectionResponse",
  },
  "IdentityProvidersApi.V2.ListIdentityProviders": {
    operationResponseType: "IdentityProvidersResponse",
  },
  "IdentityProvidersApi.V2.UpdateIdentityProvider": {
    idpId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IdentityProviderUpdateRequest",
      format: "",
    },
    operationResponseType: "IdentityProviderResponse",
  },
  "IdentityProvidersApi.V2.ListIdentityProviderUsers": {
    idpId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    sortDir: {
      type: "QuerySortOrder",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsersResponse",
  },
  "EntityIntegrationConfigsApi.V2.GetEntityIntegrationConfig": {
    integrationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "EntityIntegrationConfigResponse",
  },
  "EntityIntegrationConfigsApi.V2.UpdateEntityIntegrationConfig": {
    integrationId: {
      type: "string",
      format: "",
    },
    body: {
      type: "EntityIntegrationConfigRequest",
      format: "",
    },
    operationResponseType: "EntityIntegrationConfigResponse",
  },
  "EntityIntegrationConfigsApi.V2.DeleteEntityIntegrationConfig": {
    integrationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.ListIncidents": {
    include: {
      type: "Array<IncidentRelatedObject>",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "IncidentsResponse",
  },
  "IncidentsApi.V2.CreateIncident": {
    body: {
      type: "IncidentCreateRequest",
      format: "",
    },
    operationResponseType: "IncidentResponse",
  },
  "IncidentsApi.V2.ListGlobalIncidentHandles": {
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentHandlesResponse",
  },
  "IncidentsApi.V2.UpdateGlobalIncidentHandle": {
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentHandleRequest",
      format: "",
    },
    operationResponseType: "IncidentHandleResponse",
  },
  "IncidentsApi.V2.CreateGlobalIncidentHandle": {
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentHandleRequest",
      format: "",
    },
    operationResponseType: "IncidentHandleResponse",
  },
  "IncidentsApi.V2.DeleteGlobalIncidentHandle": {
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.GetGlobalIncidentSettings": {
    operationResponseType: "GlobalIncidentSettingsResponse",
  },
  "IncidentsApi.V2.UpdateGlobalIncidentSettings": {
    body: {
      type: "GlobalIncidentSettingsRequest",
      format: "",
    },
    operationResponseType: "GlobalIncidentSettingsResponse",
  },
  "IncidentsApi.V2.CreateIncidentGoogleChatConfiguration": {
    body: {
      type: "IncidentGoogleChatConfigurationRequest",
      format: "",
    },
    operationResponseType: "IncidentGoogleChatConfigurationResponse",
  },
  "IncidentsApi.V2.UpdateIncidentGoogleChatConfiguration": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "IncidentGoogleChatConfigurationPatchRequest",
      format: "",
    },
    operationResponseType: "IncidentGoogleChatConfigurationResponse",
  },
  "IncidentsApi.V2.CreateIncidentGoogleMeetConfiguration": {
    body: {
      type: "IncidentGoogleMeetConfigurationRequest",
      format: "",
    },
    operationResponseType: "IncidentGoogleMeetConfigurationResponse",
  },
  "IncidentsApi.V2.UpdateIncidentGoogleMeetConfiguration": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "IncidentGoogleMeetConfigurationPatchRequest",
      format: "",
    },
    operationResponseType: "IncidentGoogleMeetConfigurationResponse",
  },
  "IncidentsApi.V2.ListIncidentImpactFields": {
    operationResponseType: "IncidentImpactFieldsResponse",
  },
  "IncidentsApi.V2.CreateIncidentImpactField": {
    body: {
      type: "IncidentImpactFieldRequest",
      format: "",
    },
    operationResponseType: "IncidentImpactFieldResponse",
  },
  "IncidentsApi.V2.UpdateIncidentImpactField": {
    fieldId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "IncidentImpactFieldRequest",
      format: "",
    },
    operationResponseType: "IncidentImpactFieldResponse",
  },
  "IncidentsApi.V2.DeleteIncidentImpactField": {
    fieldId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.ListIncidentNotificationRules": {
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentNotificationRuleArray",
  },
  "IncidentsApi.V2.CreateIncidentNotificationRule": {
    body: {
      type: "CreateIncidentNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "IncidentNotificationRule",
  },
  "IncidentsApi.V2.GetIncidentNotificationRule": {
    id: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentNotificationRule",
  },
  "IncidentsApi.V2.UpdateIncidentNotificationRule": {
    id: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PutIncidentNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "IncidentNotificationRule",
  },
  "IncidentsApi.V2.DeleteIncidentNotificationRule": {
    id: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.ListIncidentNotificationTemplates": {
    filterIncidentType: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentNotificationTemplateArray",
  },
  "IncidentsApi.V2.CreateIncidentNotificationTemplate": {
    body: {
      type: "CreateIncidentNotificationTemplateRequest",
      format: "",
    },
    operationResponseType: "IncidentNotificationTemplate",
  },
  "IncidentsApi.V2.GetIncidentNotificationTemplate": {
    id: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentNotificationTemplate",
  },
  "IncidentsApi.V2.DeleteIncidentNotificationTemplate": {
    id: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentNotificationTemplate": {
    id: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchIncidentNotificationTemplateRequest",
      format: "",
    },
    operationResponseType: "IncidentNotificationTemplate",
  },
  "IncidentsApi.V2.ListIncidentPostmortemTemplates": {
    filterIncidentType: {
      type: "string",
      format: "uuid",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "PostmortemTemplatesResponse",
  },
  "IncidentsApi.V2.CreateIncidentPostmortemTemplate": {
    body: {
      type: "PostmortemTemplateRequest",
      format: "",
    },
    operationResponseType: "PostmortemTemplateResponse",
  },
  "IncidentsApi.V2.GetIncidentPostmortemTemplate": {
    templateId: {
      type: "string",
      format: "",
    },
    operationResponseType: "PostmortemTemplateResponse",
  },
  "IncidentsApi.V2.DeleteIncidentPostmortemTemplate": {
    templateId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentPostmortemTemplate": {
    templateId: {
      type: "string",
      format: "",
    },
    body: {
      type: "PostmortemTemplateRequest",
      format: "",
    },
    operationResponseType: "PostmortemTemplateResponse",
  },
  "IncidentsApi.V2.ListIncidentRules": {
    filterTaskId: {
      type: "string",
      format: "",
    },
    filterTrigger: {
      type: "string",
      format: "",
    },
    incidentTypeUuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "IncidentRulesResponse",
  },
  "IncidentsApi.V2.CreateIncidentRule": {
    body: {
      type: "IncidentRuleRequest",
      format: "",
    },
    operationResponseType: "IncidentRuleResponse",
  },
  "IncidentsApi.V2.GetIncidentRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "IncidentRuleResponse",
  },
  "IncidentsApi.V2.DeleteIncidentRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentRule": {
    ruleId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "IncidentRulePatchRequest",
      format: "",
    },
    operationResponseType: "IncidentRuleResponse",
  },
  "IncidentsApi.V2.ListIncidentTypes": {
    includeDeleted: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "IncidentTypeListResponse",
  },
  "IncidentsApi.V2.CreateIncidentType": {
    body: {
      type: "IncidentTypeCreateRequest",
      format: "",
    },
    operationResponseType: "IncidentTypeResponse",
  },
  "IncidentsApi.V2.ListOrgSettings": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    includeDeleted: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentOrgSettingsListResponse",
  },
  "IncidentsApi.V2.GetIncidentType": {
    incidentTypeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentTypeResponse",
  },
  "IncidentsApi.V2.DeleteIncidentType": {
    incidentTypeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentType": {
    incidentTypeId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentTypePatchRequest",
      format: "",
    },
    operationResponseType: "IncidentTypeResponse",
  },
  "IncidentsApi.V2.GetOrgSettingsByIncidentType": {
    incidentTypeId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentOrgSettingsResponse",
  },
  "IncidentsApi.V2.ListIncidentUserDefinedFields": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    includeDeleted: {
      type: "boolean",
      format: "",
    },
    filterIncidentType: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedFieldListResponse",
  },
  "IncidentsApi.V2.CreateIncidentUserDefinedField": {
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentUserDefinedFieldCreateRequest",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedFieldResponse",
  },
  "IncidentsApi.V2.GetIncidentUserDefinedField": {
    fieldId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedFieldResponse",
  },
  "IncidentsApi.V2.DeleteIncidentUserDefinedField": {
    fieldId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentUserDefinedField": {
    fieldId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentUserDefinedFieldUpdateRequest",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedFieldResponse",
  },
  "IncidentsApi.V2.ListIncidentUserDefinedRoles": {
    filterIncidentType: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedRolesResponse",
  },
  "IncidentsApi.V2.CreateIncidentUserDefinedRole": {
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentUserDefinedRoleRequest",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedRoleResponse",
  },
  "IncidentsApi.V2.GetIncidentUserDefinedRole": {
    roleId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedRoleResponse",
  },
  "IncidentsApi.V2.DeleteIncidentUserDefinedRole": {
    roleId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentUserDefinedRole": {
    roleId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentUserDefinedRolePatchRequest",
      format: "",
    },
    operationResponseType: "IncidentUserDefinedRoleResponse",
  },
  "IncidentsApi.V2.ImportIncident": {
    include: {
      type: "Array<IncidentImportRelatedObject>",
      format: "",
    },
    body: {
      type: "IncidentImportRequest",
      format: "",
    },
    operationResponseType: "IncidentImportResponse",
  },
  "IncidentsApi.V2.SearchIncidents": {
    include: {
      type: "IncidentRelatedObject",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    sort: {
      type: "IncidentSearchSortOrder",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "IncidentSearchResponse",
  },
  "IncidentsApi.V2.GetIncident": {
    incidentId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<IncidentRelatedObject>",
      format: "",
    },
    operationResponseType: "IncidentResponse",
  },
  "IncidentsApi.V2.DeleteIncident": {
    incidentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncident": {
    incidentId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<IncidentRelatedObject>",
      format: "",
    },
    body: {
      type: "IncidentUpdateRequest",
      format: "",
    },
    operationResponseType: "IncidentResponse",
  },
  "IncidentsApi.V2.GetIncidentAIPostmortem": {
    incidentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentAIPostmortemResponse",
  },
  "IncidentsApi.V2.ListIncidentAttachments": {
    incidentId: {
      type: "string",
      format: "",
    },
    filterAttachmentType: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "AttachmentArray",
  },
  "IncidentsApi.V2.CreateIncidentAttachment": {
    incidentId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateAttachmentRequest",
      format: "",
    },
    operationResponseType: "Attachment",
  },
  "IncidentsApi.V2.CreateIncidentPostmortemAttachment": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "PostmortemAttachmentRequest",
      format: "",
    },
    operationResponseType: "Attachment",
  },
  "IncidentsApi.V2.DeleteIncidentAttachment": {
    incidentId: {
      type: "string",
      format: "",
    },
    attachmentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentAttachment": {
    incidentId: {
      type: "string",
      format: "",
    },
    attachmentId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchAttachmentRequest",
      format: "",
    },
    operationResponseType: "Attachment",
  },
  "IncidentsApi.V2.CreatePageFromIncident": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentCreatePageFromIncidentRequest",
      format: "",
    },
    operationResponseType: "IncidentPageUUIDResponse",
  },
  "IncidentsApi.V2.CreateIncidentConfiguration": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentConfigurationRequest",
      format: "",
    },
    operationResponseType: "IncidentConfigurationResponse",
  },
  "IncidentsApi.V2.UpdateIncidentConfiguration": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentConfigurationPatchRequest",
      format: "",
    },
    operationResponseType: "IncidentConfigurationResponse",
  },
  "IncidentsApi.V2.ListIncidentImpacts": {
    incidentId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<IncidentImpactRelatedObject>",
      format: "",
    },
    operationResponseType: "IncidentImpactsResponse",
  },
  "IncidentsApi.V2.CreateIncidentImpact": {
    incidentId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<IncidentImpactRelatedObject>",
      format: "",
    },
    body: {
      type: "IncidentImpactCreateRequest",
      format: "",
    },
    operationResponseType: "IncidentImpactResponse",
  },
  "IncidentsApi.V2.DeleteIncidentImpact": {
    incidentId: {
      type: "string",
      format: "",
    },
    impactId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.PatchIncidentImpact": {
    incidentId: {
      type: "string",
      format: "",
    },
    impactId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<IncidentImpactRelatedObject>",
      format: "",
    },
    body: {
      type: "IncidentImpactPatchRequest",
      format: "",
    },
    operationResponseType: "IncidentImpactResponse",
  },
  "IncidentsApi.V2.CreateOnCallPageFromIncident": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentCreateOnCallPageRequest",
      format: "",
    },
    operationResponseType: "IncidentPageUUIDResponse",
  },
  "IncidentsApi.V2.LinkPageToIncident": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentOnCallPageLinkRequest",
      format: "",
    },
    operationResponseType: "IncidentIntegrationMetadataResponse",
  },
  "IncidentsApi.V2.ListIncidentIntegrations": {
    incidentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentIntegrationMetadataListResponse",
  },
  "IncidentsApi.V2.CreateIncidentIntegration": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentIntegrationMetadataCreateRequest",
      format: "",
    },
    operationResponseType: "IncidentIntegrationMetadataResponse",
  },
  "IncidentsApi.V2.GetIncidentIntegration": {
    incidentId: {
      type: "string",
      format: "",
    },
    integrationMetadataId: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentIntegrationMetadataResponse",
  },
  "IncidentsApi.V2.DeleteIncidentIntegration": {
    incidentId: {
      type: "string",
      format: "",
    },
    integrationMetadataId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentIntegration": {
    incidentId: {
      type: "string",
      format: "",
    },
    integrationMetadataId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentIntegrationMetadataPatchRequest",
      format: "",
    },
    operationResponseType: "IncidentIntegrationMetadataResponse",
  },
  "IncidentsApi.V2.ListIncidentTodos": {
    incidentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentTodoListResponse",
  },
  "IncidentsApi.V2.CreateIncidentTodo": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentTodoCreateRequest",
      format: "",
    },
    operationResponseType: "IncidentTodoResponse",
  },
  "IncidentsApi.V2.GetIncidentTodo": {
    incidentId: {
      type: "string",
      format: "",
    },
    todoId: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentTodoResponse",
  },
  "IncidentsApi.V2.DeleteIncidentTodo": {
    incidentId: {
      type: "string",
      format: "",
    },
    todoId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateIncidentTodo": {
    incidentId: {
      type: "string",
      format: "",
    },
    todoId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentTodoPatchRequest",
      format: "",
    },
    operationResponseType: "IncidentTodoResponse",
  },
  "IncidentsApi.V2.ListIncidentResponders": {
    incidentId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<IncidentResponderRelatedObject>",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "IncidentRespondersResponse",
  },
  "IncidentsApi.V2.CreateIncidentResponder": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentResponderRequest",
      format: "",
    },
    operationResponseType: "IncidentResponderResponse",
  },
  "IncidentsApi.V2.GetIncidentResponder": {
    incidentId: {
      type: "string",
      format: "",
    },
    responderId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "IncidentResponderResponse",
  },
  "IncidentsApi.V2.DeleteIncidentResponder": {
    incidentId: {
      type: "string",
      format: "",
    },
    responderId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.CreateIncidentServiceNowRecord": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentServiceNowRecordRequest",
      format: "",
    },
    operationResponseType: "IncidentIntegrationMetadataResponse",
  },
  "IncidentsApi.V2.ListTimestampOverrides": {
    incidentId: {
      type: "string",
      format: "",
    },
    operationResponseType: "IncidentTimestampOverridesResponse",
  },
  "IncidentsApi.V2.CreateTimestampOverride": {
    incidentId: {
      type: "string",
      format: "",
    },
    body: {
      type: "IncidentTimestampOverrideRequest",
      format: "",
    },
    operationResponseType: "IncidentTimestampOverrideResponse",
  },
  "IncidentsApi.V2.DeleteTimestampOverride": {
    incidentId: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "IncidentsApi.V2.UpdateTimestampOverride": {
    incidentId: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "IncidentTimestampOverridePatchRequest",
      format: "",
    },
    operationResponseType: "IncidentTimestampOverrideResponse",
  },
  "AnthropicUsageAndCostsIntegrationApi.V2.ListAnthropicUsageAndCostsIntegrationAccounts":
    {
      operationResponseType:
        "AnthropicUsageAndCostsIntegrationAccountsResponse",
    },
  "AnthropicUsageAndCostsIntegrationApi.V2.CreateAnthropicUsageAndCostsIntegrationAccount":
    {
      body: {
        type: "AnthropicUsageAndCostsIntegrationAccountCreateRequest",
        format: "",
      },
      operationResponseType: "AnthropicUsageAndCostsIntegrationAccountResponse",
    },
  "AnthropicUsageAndCostsIntegrationApi.V2.GetAnthropicUsageAndCostsIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      operationResponseType: "AnthropicUsageAndCostsIntegrationAccountResponse",
    },
  "AnthropicUsageAndCostsIntegrationApi.V2.DeleteAnthropicUsageAndCostsIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      operationResponseType: "{}",
    },
  "AnthropicUsageAndCostsIntegrationApi.V2.UpdateAnthropicUsageAndCostsIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      body: {
        type: "AnthropicUsageAndCostsIntegrationAccountUpdateRequest",
        format: "",
      },
      operationResponseType: "AnthropicUsageAndCostsIntegrationAccountResponse",
    },
  "ChatGPTEnterpriseIntegrationApi.V2.ListChatGPTEnterpriseIntegrationAccounts":
    {
      operationResponseType: "ChatGPTEnterpriseIntegrationAccountsResponse",
    },
  "ChatGPTEnterpriseIntegrationApi.V2.CreateChatGPTEnterpriseIntegrationAccount":
    {
      body: {
        type: "ChatGPTEnterpriseIntegrationAccountCreateRequest",
        format: "",
      },
      operationResponseType: "ChatGPTEnterpriseIntegrationAccountResponse",
    },
  "ChatGPTEnterpriseIntegrationApi.V2.GetChatGPTEnterpriseIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ChatGPTEnterpriseIntegrationAccountResponse",
  },
  "ChatGPTEnterpriseIntegrationApi.V2.DeleteChatGPTEnterpriseIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      operationResponseType: "{}",
    },
  "ChatGPTEnterpriseIntegrationApi.V2.UpdateChatGPTEnterpriseIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      body: {
        type: "ChatGPTEnterpriseIntegrationAccountUpdateRequest",
        format: "",
      },
      operationResponseType: "ChatGPTEnterpriseIntegrationAccountResponse",
    },
  "ClaudeComplianceIntegrationApi.V2.ListClaudeComplianceIntegrationAccounts": {
    operationResponseType: "ClaudeComplianceIntegrationAccountsResponse",
  },
  "ClaudeComplianceIntegrationApi.V2.CreateClaudeComplianceIntegrationAccount":
    {
      body: {
        type: "ClaudeComplianceIntegrationAccountCreateRequest",
        format: "",
      },
      operationResponseType: "ClaudeComplianceIntegrationAccountResponse",
    },
  "ClaudeComplianceIntegrationApi.V2.GetClaudeComplianceIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ClaudeComplianceIntegrationAccountResponse",
  },
  "ClaudeComplianceIntegrationApi.V2.DeleteClaudeComplianceIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      operationResponseType: "{}",
    },
  "ClaudeComplianceIntegrationApi.V2.UpdateClaudeComplianceIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      body: {
        type: "ClaudeComplianceIntegrationAccountUpdateRequest",
        format: "",
      },
      operationResponseType: "ClaudeComplianceIntegrationAccountResponse",
    },
  "CoreWeaveIntegrationApi.V2.ListCoreWeaveCloudIntegrationAccounts": {
    operationResponseType: "CoreWeaveCloudIntegrationAccountsResponse",
  },
  "CoreWeaveIntegrationApi.V2.CreateCoreWeaveCloudIntegrationAccount": {
    body: {
      type: "CoreWeaveCloudIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "CoreWeaveCloudIntegrationAccountResponse",
  },
  "CoreWeaveIntegrationApi.V2.GetCoreWeaveCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CoreWeaveCloudIntegrationAccountResponse",
  },
  "CoreWeaveIntegrationApi.V2.DeleteCoreWeaveCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CoreWeaveIntegrationApi.V2.UpdateCoreWeaveCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CoreWeaveCloudIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "CoreWeaveCloudIntegrationAccountResponse",
  },
  "DatabricksIntegrationApi.V2.ListDatabricksIntegrationAccounts": {
    operationResponseType: "DatabricksIntegrationAccountsResponse",
  },
  "DatabricksIntegrationApi.V2.CreateDatabricksIntegrationAccount": {
    body: {
      type: "DatabricksIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "DatabricksIntegrationAccountResponse",
  },
  "DatabricksIntegrationApi.V2.GetDatabricksIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DatabricksIntegrationAccountResponse",
  },
  "DatabricksIntegrationApi.V2.DeleteDatabricksIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "DatabricksIntegrationApi.V2.UpdateDatabricksIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "DatabricksIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "DatabricksIntegrationAccountResponse",
  },
  "ElasticCloudIntegrationApi.V2.ListElasticCloudIntegrationAccounts": {
    operationResponseType: "ElasticCloudIntegrationAccountsResponse",
  },
  "ElasticCloudIntegrationApi.V2.CreateElasticCloudIntegrationAccount": {
    body: {
      type: "ElasticCloudIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "ElasticCloudIntegrationAccountResponse",
  },
  "ElasticCloudIntegrationApi.V2.GetElasticCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ElasticCloudIntegrationAccountResponse",
  },
  "ElasticCloudIntegrationApi.V2.DeleteElasticCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ElasticCloudIntegrationApi.V2.UpdateElasticCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ElasticCloudIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "ElasticCloudIntegrationAccountResponse",
  },
  "GitHubCostsIntegrationApi.V2.ListGitHubCostsIntegrationAccounts": {
    operationResponseType: "GitHubCostsIntegrationAccountsResponse",
  },
  "GitHubCostsIntegrationApi.V2.CreateGitHubCostsIntegrationAccount": {
    body: {
      type: "GitHubCostsIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "GitHubCostsIntegrationAccountResponse",
  },
  "GitHubCostsIntegrationApi.V2.GetGitHubCostsIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GitHubCostsIntegrationAccountResponse",
  },
  "GitHubCostsIntegrationApi.V2.DeleteGitHubCostsIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "GitHubCostsIntegrationApi.V2.UpdateGitHubCostsIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GitHubCostsIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "GitHubCostsIntegrationAccountResponse",
  },
  "NebiusCloudIntegrationApi.V2.ListNebiusCloudIntegrationAccounts": {
    operationResponseType: "NebiusCloudIntegrationAccountsResponse",
  },
  "NebiusCloudIntegrationApi.V2.CreateNebiusCloudIntegrationAccount": {
    body: {
      type: "NebiusCloudIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "NebiusCloudIntegrationAccountResponse",
  },
  "NebiusCloudIntegrationApi.V2.GetNebiusCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "NebiusCloudIntegrationAccountResponse",
  },
  "NebiusCloudIntegrationApi.V2.DeleteNebiusCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "NebiusCloudIntegrationApi.V2.UpdateNebiusCloudIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "NebiusCloudIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "NebiusCloudIntegrationAccountResponse",
  },
  "OpenAICodexIntegrationApi.V2.ListOpenAICodexIntegrationAccounts": {
    operationResponseType: "OpenAICodexIntegrationAccountsResponse",
  },
  "OpenAICodexIntegrationApi.V2.CreateOpenAICodexIntegrationAccount": {
    body: {
      type: "OpenAICodexIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "OpenAICodexIntegrationAccountResponse",
  },
  "OpenAICodexIntegrationApi.V2.GetOpenAICodexIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OpenAICodexIntegrationAccountResponse",
  },
  "OpenAICodexIntegrationApi.V2.DeleteOpenAICodexIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OpenAICodexIntegrationApi.V2.UpdateOpenAICodexIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "OpenAICodexIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "OpenAICodexIntegrationAccountResponse",
  },
  "SnowflakeIntegrationApi.V2.ListSnowflakeIntegrationAccounts": {
    operationResponseType: "SnowflakeIntegrationAccountsResponse",
  },
  "SnowflakeIntegrationApi.V2.CreateSnowflakeIntegrationAccount": {
    body: {
      type: "SnowflakeIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "SnowflakeIntegrationAccountResponse",
  },
  "SnowflakeIntegrationApi.V2.GetSnowflakeIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SnowflakeIntegrationAccountResponse",
  },
  "SnowflakeIntegrationApi.V2.DeleteSnowflakeIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SnowflakeIntegrationApi.V2.UpdateSnowflakeIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SnowflakeIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "SnowflakeIntegrationAccountResponse",
  },
  "TemporalCloudOpenMetricsIntegrationApi.V2.ListTemporalCloudOpenMetricsIntegrationAccounts":
    {
      operationResponseType:
        "TemporalCloudOpenMetricsIntegrationAccountsResponse",
    },
  "TemporalCloudOpenMetricsIntegrationApi.V2.CreateTemporalCloudOpenMetricsIntegrationAccount":
    {
      body: {
        type: "TemporalCloudOpenMetricsIntegrationAccountCreateRequest",
        format: "",
      },
      operationResponseType:
        "TemporalCloudOpenMetricsIntegrationAccountResponse",
    },
  "TemporalCloudOpenMetricsIntegrationApi.V2.GetTemporalCloudOpenMetricsIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      operationResponseType:
        "TemporalCloudOpenMetricsIntegrationAccountResponse",
    },
  "TemporalCloudOpenMetricsIntegrationApi.V2.DeleteTemporalCloudOpenMetricsIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      operationResponseType: "{}",
    },
  "TemporalCloudOpenMetricsIntegrationApi.V2.UpdateTemporalCloudOpenMetricsIntegrationAccount":
    {
      accountId: {
        type: "string",
        format: "",
      },
      body: {
        type: "TemporalCloudOpenMetricsIntegrationAccountUpdateRequest",
        format: "",
      },
      operationResponseType:
        "TemporalCloudOpenMetricsIntegrationAccountResponse",
    },
  "TwilioIntegrationApi.V2.ListTwilioIntegrationAccounts": {
    operationResponseType: "TwilioIntegrationAccountsResponse",
  },
  "TwilioIntegrationApi.V2.CreateTwilioIntegrationAccount": {
    body: {
      type: "TwilioIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "TwilioIntegrationAccountResponse",
  },
  "TwilioIntegrationApi.V2.GetTwilioIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TwilioIntegrationAccountResponse",
  },
  "TwilioIntegrationApi.V2.DeleteTwilioIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TwilioIntegrationApi.V2.UpdateTwilioIntegrationAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "TwilioIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "TwilioIntegrationAccountResponse",
  },
  "AWSIntegrationApi.V2.ListAWSAccounts": {
    awsAccountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSAccountsResponse",
  },
  "AWSIntegrationApi.V2.CreateAWSAccount": {
    body: {
      type: "AWSAccountCreateRequest",
      format: "",
    },
    operationResponseType: "AWSAccountResponse",
  },
  "AWSIntegrationApi.V2.GetAWSAccount": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSAccountResponse",
  },
  "AWSIntegrationApi.V2.DeleteAWSAccount": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AWSIntegrationApi.V2.UpdateAWSAccount": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AWSAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "AWSAccountResponse",
  },
  "AWSIntegrationApi.V2.GetAWSAccountCCMConfig": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSCcmConfigResponse",
  },
  "AWSIntegrationApi.V2.CreateAWSAccountCCMConfig": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AWSCcmConfigRequest",
      format: "",
    },
    operationResponseType: "AWSCcmConfigResponse",
  },
  "AWSIntegrationApi.V2.DeleteAWSAccountCCMConfig": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "AWSIntegrationApi.V2.UpdateAWSAccountCCMConfig": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AWSCcmConfigRequest",
      format: "",
    },
    operationResponseType: "AWSCcmConfigResponse",
  },
  "AWSIntegrationApi.V2.GetAWSMetricNameFilterPreview": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSMetricNameFilterPreviewResponse",
  },
  "AWSIntegrationApi.V2.PreviewAWSMetricNameFilter": {
    awsAccountConfigId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AWSMetricNameFilterPreviewRequest",
      format: "",
    },
    operationResponseType: "AWSMetricNameFilterPreviewResponse",
  },
  "AWSIntegrationApi.V2.ListAWSNamespaces": {
    operationResponseType: "AWSNamespacesResponse",
  },
  "AWSIntegrationApi.V2.ListAWSEventBridgeSources": {
    operationResponseType: "AWSEventBridgeListResponse",
  },
  "AWSIntegrationApi.V2.CreateAWSEventBridgeSource": {
    body: {
      type: "AWSEventBridgeCreateRequest",
      format: "",
    },
    operationResponseType: "AWSEventBridgeCreateResponse",
  },
  "AWSIntegrationApi.V2.DeleteAWSEventBridgeSource": {
    body: {
      type: "AWSEventBridgeDeleteRequest",
      format: "",
    },
    operationResponseType: "AWSEventBridgeDeleteResponse",
  },
  "AWSIntegrationApi.V2.CreateNewAWSExternalID": {
    operationResponseType: "AWSNewExternalIDResponse",
  },
  "AWSIntegrationApi.V2.GetAWSIntegrationIAMPermissions": {
    operationResponseType: "AWSIntegrationIamPermissionsResponse",
  },
  "AWSIntegrationApi.V2.GetAWSIntegrationIAMPermissionsResourceCollection": {
    operationResponseType: "AWSIntegrationIamPermissionsResponse",
  },
  "AWSIntegrationApi.V2.GetAWSIntegrationIAMPermissionsStandard": {
    operationResponseType: "AWSIntegrationIamPermissionsResponse",
  },
  "AWSIntegrationApi.V2.ValidateAWSCCMConfig": {
    body: {
      type: "AWSCcmConfigValidationRequest",
      format: "",
    },
    operationResponseType: "AWSCcmConfigValidationResponse",
  },
  "AWSIntegrationApi.V2.ValidateAWSManagedPolicy": {
    body: {
      type: "AWSManagedPolicyValidationRequest",
      format: "",
    },
    operationResponseType: "AWSManagedPolicyValidationResponse",
  },
  "AWSLogsIntegrationApi.V2.ListAWSLogsServices": {
    operationResponseType: "AWSLogsServicesResponse",
  },
  "GCPIntegrationApi.V2.ListGCPSTSAccounts": {
    operationResponseType: "GCPSTSServiceAccountsResponse",
  },
  "GCPIntegrationApi.V2.CreateGCPSTSAccount": {
    body: {
      type: "GCPSTSServiceAccountCreateRequest",
      format: "",
    },
    operationResponseType: "GCPSTSServiceAccountResponse",
  },
  "GCPIntegrationApi.V2.DeleteGCPSTSAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "GCPIntegrationApi.V2.UpdateGCPSTSAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GCPSTSServiceAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "GCPSTSServiceAccountResponse",
  },
  "GCPIntegrationApi.V2.GetGCPSTSDelegate": {
    operationResponseType: "GCPSTSDelegateAccountResponse",
  },
  "GCPIntegrationApi.V2.MakeGCPSTSDelegate": {
    body: {
      type: "any",
      format: "",
    },
    operationResponseType: "GCPSTSDelegateAccountResponse",
  },
  "GoogleChatIntegrationApi.V2.ListGoogleChatOrganizations": {
    operationResponseType: "GoogleChatOrganizationsResponse",
  },
  "GoogleChatIntegrationApi.V2.GetSpaceByDisplayName": {
    domainName: {
      type: "string",
      format: "",
    },
    spaceDisplayName: {
      type: "string",
      format: "",
    },
    operationResponseType: "GoogleChatAppNamedSpaceResponse",
  },
  "GoogleChatIntegrationApi.V2.GetGoogleChatOrganization": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GoogleChatOrganizationResponse",
  },
  "GoogleChatIntegrationApi.V2.DeleteGoogleChatOrganization": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "GoogleChatIntegrationApi.V2.GetGoogleChatDelegatedUser": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GoogleChatDelegatedUserResponse",
  },
  "GoogleChatIntegrationApi.V2.DeleteGoogleChatDelegatedUser": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "GoogleChatIntegrationApi.V2.ListOrganizationHandles": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GoogleChatOrganizationHandlesResponse",
  },
  "GoogleChatIntegrationApi.V2.CreateOrganizationHandle": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GoogleChatCreateOrganizationHandleRequest",
      format: "",
    },
    operationResponseType: "GoogleChatOrganizationHandleResponse",
  },
  "GoogleChatIntegrationApi.V2.GetOrganizationHandle": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    handleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GoogleChatOrganizationHandleResponse",
  },
  "GoogleChatIntegrationApi.V2.DeleteOrganizationHandle": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    handleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "GoogleChatIntegrationApi.V2.UpdateOrganizationHandle": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    handleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GoogleChatUpdateOrganizationHandleRequest",
      format: "",
    },
    operationResponseType: "GoogleChatOrganizationHandleResponse",
  },
  "GoogleChatIntegrationApi.V2.ListGoogleChatTargetAudiences": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GoogleChatTargetAudiencesResponse",
  },
  "GoogleChatIntegrationApi.V2.CreateGoogleChatTargetAudience": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GoogleChatTargetAudienceCreateRequest",
      format: "",
    },
    operationResponseType: "GoogleChatTargetAudienceResponse",
  },
  "GoogleChatIntegrationApi.V2.GetGoogleChatTargetAudience": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    targetAudienceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GoogleChatTargetAudienceResponse",
  },
  "GoogleChatIntegrationApi.V2.DeleteGoogleChatTargetAudience": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    targetAudienceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "GoogleChatIntegrationApi.V2.UpdateGoogleChatTargetAudience": {
    organizationBindingId: {
      type: "string",
      format: "",
    },
    targetAudienceId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GoogleChatTargetAudienceUpdateRequest",
      format: "",
    },
    operationResponseType: "GoogleChatTargetAudienceResponse",
  },
  "JiraIntegrationApi.V2.ListJiraAccounts": {
    operationResponseType: "JiraAccountsResponse",
  },
  "JiraIntegrationApi.V2.DeleteJiraAccount": {
    accountId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "JiraIntegrationApi.V2.ListJiraIssueTemplates": {
    operationResponseType: "JiraIssueTemplatesResponse",
  },
  "JiraIntegrationApi.V2.CreateJiraIssueTemplate": {
    body: {
      type: "JiraIssueTemplateCreateRequest",
      format: "",
    },
    operationResponseType: "JiraIssueTemplateResponse",
  },
  "JiraIntegrationApi.V2.GetJiraIssueTemplate": {
    issueTemplateId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "JiraIssueTemplateResponse",
  },
  "JiraIntegrationApi.V2.DeleteJiraIssueTemplate": {
    issueTemplateId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "JiraIntegrationApi.V2.UpdateJiraIssueTemplate": {
    issueTemplateId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "JiraIssueTemplateUpdateRequest",
      format: "",
    },
    operationResponseType: "JiraIssueTemplateResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.GetChannelByName": {
    tenantName: {
      type: "string",
      format: "",
    },
    teamName: {
      type: "string",
      format: "",
    },
    channelName: {
      type: "string",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsGetChannelByNameResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.ListTenantBasedHandles": {
    tenantId: {
      type: "string",
      format: "",
    },
    name: {
      type: "string",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsTenantBasedHandlesResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.CreateTenantBasedHandle": {
    body: {
      type: "MicrosoftTeamsCreateTenantBasedHandleRequest",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsTenantBasedHandleResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.GetTenantBasedHandle": {
    handleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsTenantBasedHandleResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.DeleteTenantBasedHandle": {
    handleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MicrosoftTeamsIntegrationApi.V2.UpdateTenantBasedHandle": {
    handleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "MicrosoftTeamsUpdateTenantBasedHandleRequest",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsTenantBasedHandleResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.DeleteMSTeamsUserBinding": {
    tenantId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MicrosoftTeamsIntegrationApi.V2.ListWorkflowsWebhookHandles": {
    name: {
      type: "string",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsWorkflowsWebhookHandlesResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.CreateWorkflowsWebhookHandle": {
    body: {
      type: "MicrosoftTeamsCreateWorkflowsWebhookHandleRequest",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsWorkflowsWebhookHandleResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.GetWorkflowsWebhookHandle": {
    handleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsWorkflowsWebhookHandleResponse",
  },
  "MicrosoftTeamsIntegrationApi.V2.DeleteWorkflowsWebhookHandle": {
    handleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MicrosoftTeamsIntegrationApi.V2.UpdateWorkflowsWebhookHandle": {
    handleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "MicrosoftTeamsUpdateWorkflowsWebhookHandleRequest",
      format: "",
    },
    operationResponseType: "MicrosoftTeamsWorkflowsWebhookHandleResponse",
  },
  "OCIIntegrationApi.V2.ListTenancyProducts": {
    productKeys: {
      type: "string",
      format: "",
    },
    operationResponseType: "TenancyProductsList",
  },
  "OCIIntegrationApi.V2.GetTenancyConfigs": {
    operationResponseType: "TenancyConfigList",
  },
  "OCIIntegrationApi.V2.CreateTenancyConfig": {
    body: {
      type: "CreateTenancyConfigRequest",
      format: "",
    },
    operationResponseType: "TenancyConfig",
  },
  "OCIIntegrationApi.V2.GetTenancyConfig": {
    tenancyOcid: {
      type: "string",
      format: "",
    },
    operationResponseType: "TenancyConfig",
  },
  "OCIIntegrationApi.V2.DeleteTenancyConfig": {
    tenancyOcid: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OCIIntegrationApi.V2.UpdateTenancyConfig": {
    tenancyOcid: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateTenancyConfigRequest",
      format: "",
    },
    operationResponseType: "TenancyConfig",
  },
  "OpsgenieIntegrationApi.V2.ListOpsgenieAccounts": {
    operationResponseType: "OpsgenieAccountsResponse",
  },
  "OpsgenieIntegrationApi.V2.CreateOpsgenieAccount": {
    body: {
      type: "OpsgenieAccountCreateRequest",
      format: "",
    },
    operationResponseType: "OpsgenieAccountResponse",
  },
  "OpsgenieIntegrationApi.V2.DeleteOpsgenieAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OpsgenieIntegrationApi.V2.UpdateOpsgenieAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "OpsgenieAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "OpsgenieAccountResponse",
  },
  "OpsgenieIntegrationApi.V2.ListOpsgenieServices": {
    operationResponseType: "OpsgenieServicesResponse",
  },
  "OpsgenieIntegrationApi.V2.CreateOpsgenieService": {
    body: {
      type: "OpsgenieServiceCreateRequest",
      format: "",
    },
    operationResponseType: "OpsgenieServiceResponse",
  },
  "OpsgenieIntegrationApi.V2.GetOpsgenieService": {
    integrationServiceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OpsgenieServiceResponse",
  },
  "OpsgenieIntegrationApi.V2.DeleteOpsgenieService": {
    integrationServiceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OpsgenieIntegrationApi.V2.UpdateOpsgenieService": {
    integrationServiceId: {
      type: "string",
      format: "",
    },
    body: {
      type: "OpsgenieServiceUpdateRequest",
      format: "",
    },
    operationResponseType: "OpsgenieServiceResponse",
  },
  "ServiceNowIntegrationApi.V2.ListServiceNowAssignmentGroups": {
    instanceId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ServiceNowAssignmentGroupsResponse",
  },
  "ServiceNowIntegrationApi.V2.ListServiceNowBusinessServices": {
    instanceId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ServiceNowBusinessServicesResponse",
  },
  "ServiceNowIntegrationApi.V2.ListServiceNowTemplates": {
    operationResponseType: "ServiceNowTemplatesResponse",
  },
  "ServiceNowIntegrationApi.V2.CreateServiceNowTemplate": {
    body: {
      type: "ServiceNowTemplateCreateRequest",
      format: "",
    },
    operationResponseType: "ServiceNowTemplateResponse",
  },
  "ServiceNowIntegrationApi.V2.GetServiceNowTemplate": {
    templateId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ServiceNowTemplateResponse",
  },
  "ServiceNowIntegrationApi.V2.UpdateServiceNowTemplate": {
    templateId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ServiceNowTemplateUpdateRequest",
      format: "",
    },
    operationResponseType: "ServiceNowTemplateResponse",
  },
  "ServiceNowIntegrationApi.V2.DeleteServiceNowTemplate": {
    templateId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ServiceNowIntegrationApi.V2.ListServiceNowInstances": {
    operationResponseType: "ServiceNowInstancesResponse",
  },
  "ServiceNowIntegrationApi.V2.ListServiceNowUsers": {
    instanceId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ServiceNowUsersResponse",
  },
  "SlackIntegrationApi.V2.ListSlackUserBindings": {
    userUuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "SlackUserBindingsResponse",
  },
  "StatuspageIntegrationApi.V2.GetStatuspageAccount": {
    operationResponseType: "StatuspageAccountResponse",
  },
  "StatuspageIntegrationApi.V2.CreateStatuspageAccount": {
    body: {
      type: "StatuspageAccountCreateRequest",
      format: "",
    },
    operationResponseType: "StatuspageAccountResponse",
  },
  "StatuspageIntegrationApi.V2.DeleteStatuspageAccount": {
    operationResponseType: "{}",
  },
  "StatuspageIntegrationApi.V2.UpdateStatuspageAccount": {
    body: {
      type: "StatuspageAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "StatuspageAccountResponse",
  },
  "StatuspageIntegrationApi.V2.ListStatuspageUrlSettings": {
    operationResponseType: "StatuspageUrlSettingsResponse",
  },
  "StatuspageIntegrationApi.V2.CreateStatuspageUrlSetting": {
    body: {
      type: "StatuspageUrlSettingCreateRequest",
      format: "",
    },
    operationResponseType: "StatuspageUrlSettingResponse",
  },
  "StatuspageIntegrationApi.V2.DeleteStatuspageUrlSetting": {
    statuspageUrlSettingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StatuspageIntegrationApi.V2.UpdateStatuspageUrlSetting": {
    statuspageUrlSettingId: {
      type: "string",
      format: "",
    },
    body: {
      type: "StatuspageUrlSettingUpdateRequest",
      format: "",
    },
    operationResponseType: "StatuspageUrlSettingResponse",
  },
  "WebhooksIntegrationApi.V2.GetAllAuthMethods": {
    include: {
      type: "WebhooksAuthMethodProtocol",
      format: "",
    },
    operationResponseType: "WebhooksAuthMethodsResponse",
  },
  "WebhooksIntegrationApi.V2.CreateOAuth2ClientCredentials": {
    body: {
      type: "WebhooksOAuth2ClientCredentialsCreateRequest",
      format: "",
    },
    operationResponseType: "WebhooksOAuth2ClientCredentialsResponse",
  },
  "WebhooksIntegrationApi.V2.GetOAuth2ClientCredentials": {
    authMethodId: {
      type: "string",
      format: "",
    },
    operationResponseType: "WebhooksOAuth2ClientCredentialsResponse",
  },
  "WebhooksIntegrationApi.V2.DeleteOAuth2ClientCredentials": {
    authMethodId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "WebhooksIntegrationApi.V2.UpdateOAuth2ClientCredentials": {
    authMethodId: {
      type: "string",
      format: "",
    },
    body: {
      type: "WebhooksOAuth2ClientCredentialsUpdateRequest",
      format: "",
    },
    operationResponseType: "WebhooksOAuth2ClientCredentialsResponse",
  },
  "IntegrationsApi.V2.ListIntegrations": {
    operationResponseType: "ListIntegrationsResponse",
  },
  "CloudflareIntegrationApi.V2.ListCloudflareAccounts": {
    operationResponseType: "CloudflareAccountsResponse",
  },
  "CloudflareIntegrationApi.V2.CreateCloudflareAccount": {
    body: {
      type: "CloudflareAccountCreateRequest",
      format: "",
    },
    operationResponseType: "CloudflareAccountResponse",
  },
  "CloudflareIntegrationApi.V2.GetCloudflareAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CloudflareAccountResponse",
  },
  "CloudflareIntegrationApi.V2.DeleteCloudflareAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudflareIntegrationApi.V2.UpdateCloudflareAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CloudflareAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "CloudflareAccountResponse",
  },
  "ConfluentCloudApi.V2.ListConfluentAccount": {
    operationResponseType: "ConfluentAccountsResponse",
  },
  "ConfluentCloudApi.V2.CreateConfluentAccount": {
    body: {
      type: "ConfluentAccountCreateRequest",
      format: "",
    },
    operationResponseType: "ConfluentAccountResponse",
  },
  "ConfluentCloudApi.V2.GetConfluentAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ConfluentAccountResponse",
  },
  "ConfluentCloudApi.V2.DeleteConfluentAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ConfluentCloudApi.V2.UpdateConfluentAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ConfluentAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "ConfluentAccountResponse",
  },
  "ConfluentCloudApi.V2.ListConfluentResource": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ConfluentResourcesResponse",
  },
  "ConfluentCloudApi.V2.CreateConfluentResource": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ConfluentResourceRequest",
      format: "",
    },
    operationResponseType: "ConfluentResourceResponse",
  },
  "ConfluentCloudApi.V2.GetConfluentResource": {
    accountId: {
      type: "string",
      format: "",
    },
    resourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ConfluentResourceResponse",
  },
  "ConfluentCloudApi.V2.DeleteConfluentResource": {
    accountId: {
      type: "string",
      format: "",
    },
    resourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ConfluentCloudApi.V2.UpdateConfluentResource": {
    accountId: {
      type: "string",
      format: "",
    },
    resourceId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ConfluentResourceRequest",
      format: "",
    },
    operationResponseType: "ConfluentResourceResponse",
  },
  "FastlyIntegrationApi.V2.ListFastlyAccounts": {
    operationResponseType: "FastlyAccountsResponse",
  },
  "FastlyIntegrationApi.V2.CreateFastlyAccount": {
    body: {
      type: "FastlyAccountCreateRequest",
      format: "",
    },
    operationResponseType: "FastlyAccountResponse",
  },
  "FastlyIntegrationApi.V2.GetFastlyAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "FastlyAccountResponse",
  },
  "FastlyIntegrationApi.V2.DeleteFastlyAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "FastlyIntegrationApi.V2.UpdateFastlyAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "FastlyAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "FastlyAccountResponse",
  },
  "FastlyIntegrationApi.V2.ListFastlyServices": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "FastlyServicesResponse",
  },
  "FastlyIntegrationApi.V2.CreateFastlyService": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "FastlyServiceRequest",
      format: "",
    },
    operationResponseType: "FastlyServiceResponse",
  },
  "FastlyIntegrationApi.V2.GetFastlyService": {
    accountId: {
      type: "string",
      format: "",
    },
    serviceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "FastlyServiceResponse",
  },
  "FastlyIntegrationApi.V2.DeleteFastlyService": {
    accountId: {
      type: "string",
      format: "",
    },
    serviceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "FastlyIntegrationApi.V2.UpdateFastlyService": {
    accountId: {
      type: "string",
      format: "",
    },
    serviceId: {
      type: "string",
      format: "",
    },
    body: {
      type: "FastlyServiceRequest",
      format: "",
    },
    operationResponseType: "FastlyServiceResponse",
  },
  "OktaIntegrationApi.V2.ListOktaAccounts": {
    operationResponseType: "OktaAccountsResponse",
  },
  "OktaIntegrationApi.V2.CreateOktaAccount": {
    body: {
      type: "OktaAccountRequest",
      format: "",
    },
    operationResponseType: "OktaAccountResponse",
  },
  "OktaIntegrationApi.V2.GetOktaAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OktaAccountResponse",
  },
  "OktaIntegrationApi.V2.DeleteOktaAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OktaIntegrationApi.V2.UpdateOktaAccount": {
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "OktaAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "OktaAccountResponse",
  },
  "IPAllowlistApi.V2.GetIPAllowlist": {
    operationResponseType: "IPAllowlistResponse",
  },
  "IPAllowlistApi.V2.UpdateIPAllowlist": {
    body: {
      type: "IPAllowlistUpdateRequest",
      format: "",
    },
    operationResponseType: "IPAllowlistResponse",
  },
  "OrchestrationApi.V2.GetClusterAutoscalingPeriodicRecommendations": {
    clusterName: {
      type: "string",
      format: "",
    },
    filterClusterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ClusterAutoscalingRecommendationsResponse",
  },
  "LogsApi.V2.SubmitLog": {
    contentEncoding: {
      type: "ContentEncoding",
      format: "",
    },
    ddtags: {
      type: "string",
      format: "",
    },
    body: {
      type: "Array<HTTPLogItem>",
      format: "",
    },
    operationResponseType: "any",
  },
  "LogsApi.V2.AggregateLogs": {
    body: {
      type: "LogsAggregateRequest",
      format: "",
    },
    operationResponseType: "LogsAggregateResponse",
  },
  "LogsApi.V2.ListLogsGet": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterIndexes: {
      type: "Array<string>",
      format: "",
    },
    filterFrom: {
      type: "Date",
      format: "date-time",
    },
    filterTo: {
      type: "Date",
      format: "date-time",
    },
    filterStorageTier: {
      type: "LogsStorageTier",
      format: "",
    },
    sort: {
      type: "LogsSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "LogsListResponse",
  },
  "LogsApi.V2.ListLogs": {
    body: {
      type: "LogsListRequest",
      format: "",
    },
    operationResponseType: "LogsListResponse",
  },
  "LogsArchiveSearchesApi.V2.ListArchiveSearches": {
    operationResponseType: "ArchiveSearchListResponse",
  },
  "LogsArchiveSearchesApi.V2.CreateArchiveSearch": {
    body: {
      type: "ArchiveSearchCreateRequest",
      format: "",
    },
    operationResponseType: "ArchiveSearchResponse",
  },
  "LogsArchiveSearchesApi.V2.GetArchiveSearch": {
    archiveSearchId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ArchiveSearchResponse",
  },
  "LogsArchiveSearchesApi.V2.RehydrateArchiveSearch": {
    archiveSearchId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ArchiveSearchRehydrateRequest",
      format: "",
    },
    operationResponseType: "ArchiveSearchResponse",
  },
  "LogsArchiveSearchesApi.V2.CancelArchiveSearch": {
    archiveSearchId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ArchiveSearchResponse",
  },
  "LogsArchivesApi.V2.GetLogsArchiveOrder": {
    operationResponseType: "LogsArchiveOrder",
  },
  "LogsArchivesApi.V2.UpdateLogsArchiveOrder": {
    body: {
      type: "LogsArchiveOrder",
      format: "",
    },
    operationResponseType: "LogsArchiveOrder",
  },
  "LogsArchivesApi.V2.ListLogsArchives": {
    operationResponseType: "LogsArchives",
  },
  "LogsArchivesApi.V2.CreateLogsArchive": {
    body: {
      type: "LogsArchiveCreateRequest",
      format: "",
    },
    operationResponseType: "LogsArchive",
  },
  "LogsArchivesApi.V2.GetLogsArchive": {
    archiveId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LogsArchive",
  },
  "LogsArchivesApi.V2.UpdateLogsArchive": {
    archiveId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LogsArchiveCreateRequest",
      format: "",
    },
    operationResponseType: "LogsArchive",
  },
  "LogsArchivesApi.V2.DeleteLogsArchive": {
    archiveId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsArchivesApi.V2.ListArchiveReadRoles": {
    archiveId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RolesResponse",
  },
  "LogsArchivesApi.V2.AddReadRoleToArchive": {
    archiveId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToRole",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsArchivesApi.V2.RemoveRoleFromArchive": {
    archiveId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToRole",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsCustomDestinationsApi.V2.ListLogsCustomDestinations": {
    operationResponseType: "CustomDestinationsResponse",
  },
  "LogsCustomDestinationsApi.V2.CreateLogsCustomDestination": {
    body: {
      type: "CustomDestinationCreateRequest",
      format: "",
    },
    operationResponseType: "CustomDestinationResponse",
  },
  "LogsCustomDestinationsApi.V2.GetLogsCustomDestination": {
    customDestinationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomDestinationResponse",
  },
  "LogsCustomDestinationsApi.V2.DeleteLogsCustomDestination": {
    customDestinationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsCustomDestinationsApi.V2.UpdateLogsCustomDestination": {
    customDestinationId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CustomDestinationUpdateRequest",
      format: "",
    },
    operationResponseType: "CustomDestinationResponse",
  },
  "LogsMetricsApi.V2.ListLogsMetrics": {
    operationResponseType: "LogsMetricsResponse",
  },
  "LogsMetricsApi.V2.CreateLogsMetric": {
    body: {
      type: "LogsMetricCreateRequest",
      format: "",
    },
    operationResponseType: "LogsMetricResponse",
  },
  "LogsMetricsApi.V2.GetLogsMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    operationResponseType: "LogsMetricResponse",
  },
  "LogsMetricsApi.V2.DeleteLogsMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsMetricsApi.V2.UpdateLogsMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    body: {
      type: "LogsMetricUpdateRequest",
      format: "",
    },
    operationResponseType: "LogsMetricResponse",
  },
  "LogsRestrictionQueriesApi.V2.ListRestrictionQueries": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "RestrictionQueryListResponse",
  },
  "LogsRestrictionQueriesApi.V2.CreateRestrictionQuery": {
    body: {
      type: "RestrictionQueryCreatePayload",
      format: "",
    },
    operationResponseType: "RestrictionQueryWithoutRelationshipsResponse",
  },
  "LogsRestrictionQueriesApi.V2.GetRoleRestrictionQuery": {
    roleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RestrictionQueryListResponse",
  },
  "LogsRestrictionQueriesApi.V2.ListUserRestrictionQueries": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RestrictionQueryListResponse",
  },
  "LogsRestrictionQueriesApi.V2.GetRestrictionQuery": {
    restrictionQueryId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RestrictionQueryWithRelationshipsResponse",
  },
  "LogsRestrictionQueriesApi.V2.ReplaceRestrictionQuery": {
    restrictionQueryId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RestrictionQueryUpdatePayload",
      format: "",
    },
    operationResponseType: "RestrictionQueryWithoutRelationshipsResponse",
  },
  "LogsRestrictionQueriesApi.V2.DeleteRestrictionQuery": {
    restrictionQueryId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsRestrictionQueriesApi.V2.UpdateRestrictionQuery": {
    restrictionQueryId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RestrictionQueryUpdatePayload",
      format: "",
    },
    operationResponseType: "RestrictionQueryWithoutRelationshipsResponse",
  },
  "LogsRestrictionQueriesApi.V2.ListRestrictionQueryRoles": {
    restrictionQueryId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "RestrictionQueryRolesResponse",
  },
  "LogsRestrictionQueriesApi.V2.AddRoleToRestrictionQuery": {
    restrictionQueryId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToRole",
      format: "",
    },
    operationResponseType: "{}",
  },
  "LogsRestrictionQueriesApi.V2.RemoveRoleFromRestrictionQuery": {
    restrictionQueryId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToRole",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MetricsApi.V2.ListTagConfigurations": {
    filterConfigured: {
      type: "boolean",
      format: "",
    },
    filterIsConfigurable: {
      type: "boolean",
      format: "",
    },
    filterTagsConfigured: {
      type: "string",
      format: "",
    },
    filterMetricType: {
      type: "MetricTagConfigurationMetricTypeCategory",
      format: "",
    },
    filterIncludePercentiles: {
      type: "boolean",
      format: "",
    },
    filterQueried: {
      type: "boolean",
      format: "",
    },
    filterQueriedWindowSeconds: {
      type: "number",
      format: "int64",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterRelatedAssets: {
      type: "boolean",
      format: "",
    },
    filterMetricsId: {
      type: "string",
      format: "",
    },
    filterHistoricalMetrics: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    windowSeconds: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricsAndMetricTagConfigurationsResponse",
  },
  "MetricsApi.V2.CreateDerivedMetric": {
    body: {
      type: "DerivedMetricCreateRequest",
      format: "",
    },
    operationResponseType: "DerivedMetricResponse",
  },
  "MetricsApi.V2.GetDerivedMetric": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "DerivedMetricResponse",
  },
  "MetricsApi.V2.UpdateDerivedMetric": {
    metricName: {
      type: "string",
      format: "",
    },
    body: {
      type: "DerivedMetricCreateRequest",
      format: "",
    },
    operationResponseType: "DerivedMetricResponse",
  },
  "MetricsApi.V2.DeleteDerivedMetric": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MetricsApi.V2.CreateHistoricalMetricsConfiguration": {
    body: {
      type: "HistoricalMetricsConfigurationCreateRequest",
      format: "",
    },
    operationResponseType: "HistoricalMetricsConfigurationResponse",
  },
  "MetricsApi.V2.GetHistoricalMetricsConfiguration": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "HistoricalMetricsConfigurationResponse",
  },
  "MetricsApi.V2.DeleteHistoricalMetricsConfiguration": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MetricsApi.V2.ListTagIndexingRuleExemptions": {
    filterMetricPrefix: {
      type: "string",
      format: "",
    },
    filterSafe: {
      type: "boolean",
      format: "",
    },
    filterTagIndexingRuleId: {
      type: "string",
      format: "uuid",
    },
    sort: {
      type: "TagIndexingRuleExemptionSort",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "TagIndexingRuleExemptionsResponse",
  },
  "MetricsApi.V2.ListMetricMetadata": {
    filterMetricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricMetadataListResponse",
  },
  "MetricsApi.V2.ListTagIndexingRules": {
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    search: {
      type: "string",
      format: "",
    },
    operationResponseType: "TagIndexingRulesResponse",
  },
  "MetricsApi.V2.CreateTagIndexingRule": {
    body: {
      type: "TagIndexingRuleCreateRequest",
      format: "",
    },
    operationResponseType: "TagIndexingRuleResponse",
  },
  "MetricsApi.V2.ReorderTagIndexingRules": {
    body: {
      type: "TagIndexingRuleOrderRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MetricsApi.V2.GetTagIndexingRule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "TagIndexingRuleResponse",
  },
  "MetricsApi.V2.UpdateTagIndexingRule": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "TagIndexingRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "TagIndexingRuleResponse",
  },
  "MetricsApi.V2.DeleteTagIndexingRule": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MetricsApi.V2.ListActiveMetricConfigurations": {
    metricName: {
      type: "string",
      format: "",
    },
    windowSeconds: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "MetricSuggestedTagsAndAggregationsResponse",
  },
  "MetricsApi.V2.ListTagsByMetricName": {
    metricName: {
      type: "string",
      format: "",
    },
    windowSeconds: {
      type: "number",
      format: "int64",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterMatch: {
      type: "string",
      format: "",
    },
    filterIncludeTagValues: {
      type: "boolean",
      format: "",
    },
    filterAllowPartial: {
      type: "boolean",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "MetricAllTagsResponse",
  },
  "MetricsApi.V2.ListMetricAssets": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricAssetsResponse",
  },
  "MetricsApi.V2.EstimateMetricsOutputSeries": {
    metricName: {
      type: "string",
      format: "",
    },
    filterGroups: {
      type: "string",
      format: "",
    },
    filterExcludeTagsMode: {
      type: "boolean",
      format: "",
    },
    filterHoursAgo: {
      type: "number",
      format: "int32",
    },
    filterNumAggregations: {
      type: "number",
      format: "int32",
    },
    filterPct: {
      type: "boolean",
      format: "",
    },
    filterTimespanH: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "MetricEstimateResponse",
  },
  "MetricsApi.V2.GetMetricTagCardinalityDetails": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricTagCardinalitiesResponse",
  },
  "MetricsApi.V2.GetTagIndexingRuleExemption": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "TagIndexingRuleExemptionResponse",
  },
  "MetricsApi.V2.UpdateTagIndexingRuleExemption": {
    metricName: {
      type: "string",
      format: "",
    },
    body: {
      type: "TagIndexingRuleExemptionUpdateRequest",
      format: "",
    },
    operationResponseType: "TagIndexingRuleExemptionResponse",
  },
  "MetricsApi.V2.CreateTagIndexingRuleExemption": {
    metricName: {
      type: "string",
      format: "",
    },
    body: {
      type: "TagIndexingRuleExemptionCreateRequest",
      format: "",
    },
    operationResponseType: "TagIndexingRuleExemptionResponse",
  },
  "MetricsApi.V2.DeleteTagIndexingRuleExemption": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MetricsApi.V2.ListTagIndexingRulesForMetric": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "TagIndexingRulesResponse",
  },
  "MetricsApi.V2.ListTagConfigurationByName": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "MetricTagConfigurationResponse",
  },
  "MetricsApi.V2.CreateTagConfiguration": {
    metricName: {
      type: "string",
      format: "",
    },
    body: {
      type: "MetricTagConfigurationCreateRequest",
      format: "",
    },
    operationResponseType: "MetricTagConfigurationResponse",
  },
  "MetricsApi.V2.DeleteTagConfiguration": {
    metricName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MetricsApi.V2.UpdateTagConfiguration": {
    metricName: {
      type: "string",
      format: "",
    },
    body: {
      type: "MetricTagConfigurationUpdateRequest",
      format: "",
    },
    operationResponseType: "MetricTagConfigurationResponse",
  },
  "MetricsApi.V2.ListVolumesByMetricName": {
    metricName: {
      type: "string",
      format: "",
    },
    windowSeconds: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "MetricVolumesResponse",
  },
  "MetricsApi.V2.QueryScalarData": {
    body: {
      type: "ScalarFormulaQueryRequest",
      format: "",
    },
    operationResponseType: "ScalarFormulaQueryResponse",
  },
  "MetricsApi.V2.QueryTimeseriesData": {
    body: {
      type: "TimeseriesFormulaQueryRequest",
      format: "",
    },
    operationResponseType: "TimeseriesFormulaQueryResponse",
  },
  "MetricsApi.V2.SubmitMetrics": {
    contentEncoding: {
      type: "MetricContentEncoding",
      format: "",
    },
    body: {
      type: "MetricPayload",
      format: "",
    },
    operationResponseType: "IntakePayloadAccepted",
  },
  "ModelLabAPIApi.V2.GetModelLabArtifactContent": {
    projectId: {
      type: "string",
      format: "",
    },
    artifactPath: {
      type: "string",
      format: "",
    },
    operationResponseType: "HttpFile",
  },
  "ModelLabAPIApi.V2.ListModelLabRunFacetKeys": {
    filterProjectId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ModelLabFacetKeysResponse",
  },
  "ModelLabAPIApi.V2.ListModelLabRunFacetValues": {
    filterProjectId: {
      type: "number",
      format: "int64",
    },
    facetType: {
      type: "ModelLabFacetType",
      format: "",
    },
    facetName: {
      type: "string",
      format: "",
    },
    operationResponseType: "ModelLabFacetValuesResponse",
  },
  "ModelLabAPIApi.V2.ListModelLabProjectFacetKeys": {
    operationResponseType: "ModelLabFacetKeysResponse",
  },
  "ModelLabAPIApi.V2.ListModelLabProjectFacetValues": {
    facetType: {
      type: "ModelLabProjectFacetType",
      format: "",
    },
    facetName: {
      type: "string",
      format: "",
    },
    operationResponseType: "ModelLabFacetValuesResponse",
  },
  "ModelLabAPIApi.V2.ListModelLabProjects": {
    filter: {
      type: "string",
      format: "",
    },
    filterOwnerId: {
      type: "string",
      format: "uuid",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ModelLabProjectsResponse",
  },
  "ModelLabAPIApi.V2.GetModelLabProject": {
    projectId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ModelLabProjectResponse",
  },
  "ModelLabAPIApi.V2.ListModelLabProjectArtifacts": {
    projectId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ModelLabProjectArtifactsResponse",
  },
  "ModelLabAPIApi.V2.AddModelLabProjectOwner": {
    projectId: {
      type: "number",
      format: "int64",
    },
    userId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ModelLabAPIApi.V2.RemoveModelLabProjectOwner": {
    projectId: {
      type: "number",
      format: "int64",
    },
    userId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "ModelLabAPIApi.V2.StarModelLabProject": {
    projectId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "ModelLabAPIApi.V2.UnstarModelLabProject": {
    projectId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "ModelLabAPIApi.V2.ListModelLabRuns": {
    filterId: {
      type: "string",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterOwnerId: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "ModelLabRunStatus",
      format: "",
    },
    filterProjectId: {
      type: "number",
      format: "int64",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterParams: {
      type: "string",
      format: "",
    },
    filterParentRunId: {
      type: "string",
      format: "",
    },
    pinnedFirst: {
      type: "boolean",
      format: "",
    },
    includePinned: {
      type: "boolean",
      format: "",
    },
    includeDescendantMatches: {
      type: "boolean",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ModelLabRunsResponse",
  },
  "ModelLabAPIApi.V2.GetModelLabRun": {
    runId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ModelLabRunResponse",
  },
  "ModelLabAPIApi.V2.DeleteModelLabRun": {
    runId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "ModelLabAPIApi.V2.ListModelLabRunArtifacts": {
    runId: {
      type: "number",
      format: "int64",
    },
    path: {
      type: "string",
      format: "",
    },
    operationResponseType: "ModelLabRunArtifactsResponse",
  },
  "ModelLabAPIApi.V2.PinModelLabRun": {
    runId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "ModelLabAPIApi.V2.UnpinModelLabRun": {
    runId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "MonitorsApi.V2.GetMonitorNotificationRules": {
    page: {
      type: "number",
      format: "int32",
    },
    perPage: {
      type: "number",
      format: "int32",
    },
    sort: {
      type: "string",
      format: "",
    },
    filters: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "MonitorNotificationRuleListResponse",
  },
  "MonitorsApi.V2.CreateMonitorNotificationRule": {
    body: {
      type: "MonitorNotificationRuleCreateRequest",
      format: "",
    },
    operationResponseType: "MonitorNotificationRuleResponse",
  },
  "MonitorsApi.V2.GetMonitorNotificationRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "MonitorNotificationRuleResponse",
  },
  "MonitorsApi.V2.DeleteMonitorNotificationRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MonitorsApi.V2.UpdateMonitorNotificationRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "MonitorNotificationRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "MonitorNotificationRuleResponse",
  },
  "MonitorsApi.V2.ListMonitorConfigPolicies": {
    operationResponseType: "MonitorConfigPolicyListResponse",
  },
  "MonitorsApi.V2.CreateMonitorConfigPolicy": {
    body: {
      type: "MonitorConfigPolicyCreateRequest",
      format: "",
    },
    operationResponseType: "MonitorConfigPolicyResponse",
  },
  "MonitorsApi.V2.GetMonitorConfigPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "MonitorConfigPolicyResponse",
  },
  "MonitorsApi.V2.DeleteMonitorConfigPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MonitorsApi.V2.UpdateMonitorConfigPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "MonitorConfigPolicyEditRequest",
      format: "",
    },
    operationResponseType: "MonitorConfigPolicyResponse",
  },
  "MonitorsApi.V2.ListMonitorUserTemplates": {
    operationResponseType: "MonitorUserTemplateListResponse",
  },
  "MonitorsApi.V2.CreateMonitorUserTemplate": {
    body: {
      type: "MonitorUserTemplateCreateRequest",
      format: "",
    },
    operationResponseType: "MonitorUserTemplateCreateResponse",
  },
  "MonitorsApi.V2.ValidateMonitorUserTemplate": {
    body: {
      type: "MonitorUserTemplateCreateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MonitorsApi.V2.GetMonitorUserTemplate": {
    templateId: {
      type: "string",
      format: "",
    },
    withAllVersions: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "MonitorUserTemplateResponse",
  },
  "MonitorsApi.V2.UpdateMonitorUserTemplate": {
    templateId: {
      type: "string",
      format: "",
    },
    body: {
      type: "MonitorUserTemplateUpdateRequest",
      format: "",
    },
    operationResponseType: "MonitorUserTemplateResponse",
  },
  "MonitorsApi.V2.DeleteMonitorUserTemplate": {
    templateId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "MonitorsApi.V2.ValidateExistingMonitorUserTemplate": {
    templateId: {
      type: "string",
      format: "",
    },
    body: {
      type: "MonitorUserTemplateUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "NetworkDeviceMonitoringApi.V2.ListDevices": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    filterTag: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListDevicesResponse",
  },
  "NetworkDeviceMonitoringApi.V2.GetDevice": {
    deviceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetDeviceResponse",
  },
  "NetworkDeviceMonitoringApi.V2.GetInterfaces": {
    deviceId: {
      type: "string",
      format: "",
    },
    getIpAddresses: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "GetInterfacesResponse",
  },
  "NetworkDeviceMonitoringApi.V2.ListDeviceUserTags": {
    deviceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListTagsResponse",
  },
  "NetworkDeviceMonitoringApi.V2.UpdateDeviceUserTags": {
    deviceId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ListTagsResponse",
      format: "",
    },
    operationResponseType: "ListTagsResponse",
  },
  "NetworkDeviceMonitoringApi.V2.ListInterfaceUserTags": {
    interfaceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListInterfaceTagsResponse",
  },
  "NetworkDeviceMonitoringApi.V2.UpdateInterfaceUserTags": {
    interfaceId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ListInterfaceTagsResponse",
      format: "",
    },
    operationResponseType: "ListInterfaceTagsResponse",
  },
  "CloudNetworkMonitoringApi.V2.GetAggregatedConnections": {
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    groupBy: {
      type: "string",
      format: "",
    },
    tags: {
      type: "string",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "SingleAggregatedConnectionResponseArray",
  },
  "CloudNetworkMonitoringApi.V2.GetAggregatedDns": {
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    groupBy: {
      type: "string",
      format: "",
    },
    tags: {
      type: "string",
      format: "",
    },
    query: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "SingleAggregatedDnsResponseArray",
  },
  "OAuth2ClientPublicApi.V2.GetOIDCDiscoveryDocument": {
    operationResponseType: "OIDCDiscoveryDocument",
  },
  "OAuth2ClientPublicApi.V2.GetOAuth2WellKnownSites": {
    operationResponseType: "OAuth2WellKnownSitesResponse",
  },
  "OAuth2ClientPublicApi.V2.GetScopesRestriction": {
    clientUuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OAuthScopesRestrictionResponse",
  },
  "OAuth2ClientPublicApi.V2.UpsertScopesRestriction": {
    clientUuid: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "UpsertOAuthScopesRestrictionRequest",
      format: "",
    },
    operationResponseType: "OAuthScopesRestrictionResponse",
  },
  "OAuth2ClientPublicApi.V2.DeleteScopesRestriction": {
    clientUuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OAuth2ClientPublicApi.V2.RegisterOAuthClient": {
    body: {
      type: "OAuthClientRegistrationRequest",
      format: "",
    },
    operationResponseType: "OAuthClientRegistrationResponse",
  },
  "ObservabilityPipelinesApi.V2.ListPipelines": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListPipelinesResponse",
  },
  "ObservabilityPipelinesApi.V2.CreatePipeline": {
    body: {
      type: "ObservabilityPipelineSpec",
      format: "",
    },
    operationResponseType: "ObservabilityPipeline",
  },
  "ObservabilityPipelinesApi.V2.ValidatePipeline": {
    body: {
      type: "ObservabilityPipelineSpec",
      format: "",
    },
    operationResponseType: "ValidationResponse",
  },
  "ObservabilityPipelinesApi.V2.GetPipeline": {
    pipelineId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ObservabilityPipeline",
  },
  "ObservabilityPipelinesApi.V2.UpdatePipeline": {
    pipelineId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ObservabilityPipeline",
      format: "",
    },
    operationResponseType: "ObservabilityPipeline",
  },
  "ObservabilityPipelinesApi.V2.DeletePipeline": {
    pipelineId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallApi.V2.ListOnCallEscalationPolicies": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterTeamId: {
      type: "string",
      format: "",
    },
    filterUserId: {
      type: "string",
      format: "",
    },
    filterScheduleId: {
      type: "string",
      format: "",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterTagsAny: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "EscalationPolicies",
  },
  "OnCallApi.V2.CreateOnCallEscalationPolicy": {
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "EscalationPolicyCreateRequest",
      format: "",
    },
    operationResponseType: "EscalationPolicy",
  },
  "OnCallApi.V2.GetOnCallEscalationPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "EscalationPolicy",
  },
  "OnCallApi.V2.UpdateOnCallEscalationPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "EscalationPolicyUpdateRequest",
      format: "",
    },
    operationResponseType: "EscalationPolicy",
  },
  "OnCallApi.V2.DeleteOnCallEscalationPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallApi.V2.ListOnCallPages": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    sort: {
      type: "OnCallPagesSort",
      format: "",
    },
    operationResponseType: "OnCallPagesResponse",
  },
  "OnCallApi.V2.GetOnCallPage": {
    pageId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OnCallPageResponse",
  },
  "OnCallApi.V2.CreateOnCallPageComment": {
    pageId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateOnCallPageCommentRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallApi.V2.ListOnCallSchedules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "Schedules",
  },
  "OnCallApi.V2.CreateOnCallSchedule": {
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "ScheduleCreateRequest",
      format: "",
    },
    operationResponseType: "Schedule",
  },
  "OnCallApi.V2.GetOnCallSchedule": {
    include: {
      type: "string",
      format: "",
    },
    scheduleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "Schedule",
  },
  "OnCallApi.V2.UpdateOnCallSchedule": {
    include: {
      type: "string",
      format: "",
    },
    scheduleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ScheduleUpdateRequest",
      format: "",
    },
    operationResponseType: "Schedule",
  },
  "OnCallApi.V2.DeleteOnCallSchedule": {
    scheduleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallApi.V2.GetScheduleOnCallUser": {
    include: {
      type: "string",
      format: "",
    },
    scheduleId: {
      type: "string",
      format: "",
    },
    filterAtTs: {
      type: "string",
      format: "",
    },
    operationResponseType: "Shift",
  },
  "OnCallApi.V2.ListScheduleOverrides": {
    scheduleId: {
      type: "string",
      format: "",
    },
    filterStart: {
      type: "Date",
      format: "date-time",
    },
    filterEnd: {
      type: "Date",
      format: "date-time",
    },
    include: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "Overrides",
  },
  "OnCallApi.V2.CreateScheduleOverrides": {
    scheduleId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateOverridesRequest",
      format: "",
    },
    operationResponseType: "OverrideCreateResponse",
  },
  "OnCallApi.V2.DeleteScheduleOverride": {
    scheduleId: {
      type: "string",
      format: "",
    },
    overrideId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallApi.V2.GetScheduleOnCallResponders": {
    include: {
      type: "string",
      format: "",
    },
    scheduleId: {
      type: "string",
      format: "",
    },
    filterPosition: {
      type: "string",
      format: "",
    },
    filterAtTs: {
      type: "string",
      format: "",
    },
    operationResponseType: "ScheduleOnCallResponders",
  },
  "OnCallApi.V2.ListOnCallTeams": {
    operationResponseType: "OnCallTeamsResponse",
  },
  "OnCallApi.V2.GetOnCallTeam": {
    teamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "OnCallTeamResponse",
  },
  "OnCallApi.V2.GetTeamOnCallUsers": {
    include: {
      type: "string",
      format: "",
    },
    teamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamOnCallResponders",
  },
  "OnCallApi.V2.GetOnCallTeamRoutingRules": {
    teamId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamRoutingRules",
  },
  "OnCallApi.V2.SetOnCallTeamRoutingRules": {
    teamId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "TeamRoutingRulesRequest",
      format: "",
    },
    operationResponseType: "TeamRoutingRules",
  },
  "OnCallApi.V2.ListUserNotificationChannels": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListNotificationChannelsResponse",
  },
  "OnCallApi.V2.CreateUserNotificationChannel": {
    userId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateUserNotificationChannelRequest",
      format: "",
    },
    operationResponseType: "NotificationChannel",
  },
  "OnCallApi.V2.GetUserNotificationChannel": {
    userId: {
      type: "string",
      format: "",
    },
    channelId: {
      type: "string",
      format: "",
    },
    operationResponseType: "NotificationChannel",
  },
  "OnCallApi.V2.DeleteUserNotificationChannel": {
    userId: {
      type: "string",
      format: "",
    },
    channelId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallApi.V2.ListUserNotificationRules": {
    include: {
      type: "string",
      format: "",
    },
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListOnCallNotificationRulesResponse",
  },
  "OnCallApi.V2.CreateUserNotificationRule": {
    userId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateOnCallNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "OnCallNotificationRule",
  },
  "OnCallApi.V2.GetUserNotificationRule": {
    userId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "OnCallNotificationRule",
  },
  "OnCallApi.V2.UpdateUserNotificationRule": {
    userId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateOnCallNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "OnCallNotificationRule",
  },
  "OnCallApi.V2.DeleteUserNotificationRule": {
    userId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallPagingApi.V2.CreateOnCallPage": {
    body: {
      type: "CreatePageRequest",
      format: "",
    },
    operationResponseType: "CreatePageResponse",
  },
  "OnCallPagingApi.V2.AcknowledgeOnCallPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OnCallPagingApi.V2.EscalateOnCallPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OnCallPagingApi.V2.RerouteOnCallPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RerouteOnCallPageRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OnCallPagingApi.V2.ResolveOnCallPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "CustomerOrgApi.V2.DisableCustomerOrg": {
    body: {
      type: "CustomerOrgDisableRequest",
      format: "",
    },
    operationResponseType: "CustomerOrgDisableResponse",
  },
  "OrgAuthorizedClientsApi.V2.ListOrgAuthorizedClients": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterOauth2ClientName: {
      type: "string",
      format: "",
    },
    filterDisabled: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "OrgAuthorizedClientsResponse",
  },
  "OrgAuthorizedClientsApi.V2.GetOrgAuthorizedClient": {
    orgAuthorizedClientId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    filterUserAuthorizedClientsDisabled: {
      type: "string",
      format: "",
    },
    filterUserAuthorizedClientsUserDisabled: {
      type: "string",
      format: "",
    },
    operationResponseType: "OrgAuthorizedClientResponse",
  },
  "OrgAuthorizedClientsApi.V2.DeleteOrgAuthorizedClient": {
    orgAuthorizedClientId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OrgAuthorizedClientsApi.V2.UpdateOrgAuthorizedClient": {
    orgAuthorizedClientId: {
      type: "string",
      format: "",
    },
    body: {
      type: "OrgAuthorizedClientUpdateRequest",
      format: "",
    },
    operationResponseType: "OrgAuthorizedClientResponse",
  },
  "OrgAuthorizedClientsApi.V2.DeleteOrgAuthorizedClientAllUserAuthorizations": {
    orgAuthorizedClientId: {
      type: "string",
      format: "",
    },
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OrgAuthorizedClientsApi.V2.ListOrgAuthorizedClientUserAuthorizations": {
    orgAuthorizedClientId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "OrgAuthorizedClientUserAuthorizationsSort",
      format: "",
    },
    filterDisabled: {
      type: "string",
      format: "",
    },
    filterUserName: {
      type: "string",
      format: "",
    },
    filterUserEmail: {
      type: "string",
      format: "",
    },
    filterUserDisabled: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserAuthorizedClientsResponse",
  },
  "OrgAuthorizedClientsApi.V2.DeleteOrgAuthorizedClientUserAuthorization": {
    orgAuthorizedClientId: {
      type: "string",
      format: "",
    },
    userAuthorizedClientId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OrgConnectionsApi.V2.ListOrgConnections": {
    sinkOrgId: {
      type: "string",
      format: "",
    },
    sourceOrgId: {
      type: "string",
      format: "",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    offset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "OrgConnectionListResponse",
  },
  "OrgConnectionsApi.V2.CreateOrgConnections": {
    body: {
      type: "OrgConnectionCreateRequest",
      format: "",
    },
    operationResponseType: "OrgConnectionResponse",
  },
  "OrgConnectionsApi.V2.DeleteOrgConnections": {
    connectionId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OrgConnectionsApi.V2.UpdateOrgConnections": {
    connectionId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "OrgConnectionUpdateRequest",
      format: "",
    },
    operationResponseType: "OrgConnectionResponse",
  },
  "OrgGroupsApi.V2.ListOrgGroupMemberships": {
    filterOrgGroupId: {
      type: "string",
      format: "uuid",
    },
    filterOrgUuid: {
      type: "string",
      format: "uuid",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "OrgGroupMembershipSortOption",
      format: "",
    },
    operationResponseType: "OrgGroupMembershipListResponse",
  },
  "OrgGroupsApi.V2.CreateOrgGroupMemberships": {
    body: {
      type: "OrgGroupMembershipCreateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OrgGroupsApi.V2.BulkUpdateOrgGroupMemberships": {
    body: {
      type: "OrgGroupMembershipBulkUpdateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupMembershipListResponse",
  },
  "OrgGroupsApi.V2.DeleteOrgGroupMemberships": {
    filterOrgGroupId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "OrgGroupMembershipBulkDeleteRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "OrgGroupsApi.V2.GetOrgGroupMembership": {
    orgGroupMembershipId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OrgGroupMembershipResponse",
  },
  "OrgGroupsApi.V2.DeleteOrgGroupMembership": {
    orgGroupMembershipId: {
      type: "string",
      format: "uuid",
    },
    filterOrgGroupId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OrgGroupsApi.V2.UpdateOrgGroupMembership": {
    orgGroupMembershipId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "OrgGroupMembershipUpdateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupMembershipResponse",
  },
  "OrgGroupsApi.V2.ListOrgGroupPolicies": {
    filterOrgGroupId: {
      type: "string",
      format: "uuid",
    },
    filterPolicyName: {
      type: "string",
      format: "",
    },
    filterPolicyType: {
      type: "OrgGroupPolicyFilterPolicyTypeValue",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "OrgGroupPolicySortOption",
      format: "",
    },
    operationResponseType: "OrgGroupPolicyListResponse",
  },
  "OrgGroupsApi.V2.CreateOrgGroupPolicy": {
    body: {
      type: "OrgGroupPolicyCreateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupPolicyResponse",
  },
  "OrgGroupsApi.V2.GetOrgGroupPolicy": {
    orgGroupPolicyId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OrgGroupPolicyResponse",
  },
  "OrgGroupsApi.V2.DeleteOrgGroupPolicy": {
    orgGroupPolicyId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OrgGroupsApi.V2.UpdateOrgGroupPolicy": {
    orgGroupPolicyId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "OrgGroupPolicyUpdateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupPolicyResponse",
  },
  "OrgGroupsApi.V2.ListOrgGroupPolicyConfigs": {
    operationResponseType: "OrgGroupPolicyConfigListResponse",
  },
  "OrgGroupsApi.V2.ListOrgGroupPolicyOverrides": {
    filterOrgGroupId: {
      type: "string",
      format: "uuid",
    },
    filterPolicyId: {
      type: "string",
      format: "uuid",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "OrgGroupPolicyOverrideSortOption",
      format: "",
    },
    operationResponseType: "OrgGroupPolicyOverrideListResponse",
  },
  "OrgGroupsApi.V2.CreateOrgGroupPolicyOverride": {
    body: {
      type: "OrgGroupPolicyOverrideCreateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupPolicyOverrideResponse",
  },
  "OrgGroupsApi.V2.GetOrgGroupPolicyOverride": {
    orgGroupPolicyOverrideId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OrgGroupPolicyOverrideResponse",
  },
  "OrgGroupsApi.V2.DeleteOrgGroupPolicyOverride": {
    orgGroupPolicyOverrideId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OrgGroupsApi.V2.UpdateOrgGroupPolicyOverride": {
    orgGroupPolicyOverrideId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "OrgGroupPolicyOverrideUpdateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupPolicyOverrideResponse",
  },
  "OrgGroupsApi.V2.ListOrgGroupPolicySuggestions": {
    filterOrgGroupId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OrgGroupPolicySuggestionListResponse",
  },
  "OrgGroupsApi.V2.ListOrgGroups": {
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "OrgGroupSortOption",
      format: "",
    },
    operationResponseType: "OrgGroupListResponse",
  },
  "OrgGroupsApi.V2.CreateOrgGroup": {
    body: {
      type: "OrgGroupCreateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupResponse",
  },
  "OrgGroupsApi.V2.GetOrgGroup": {
    orgGroupId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OrgGroupResponse",
  },
  "OrgGroupsApi.V2.DeleteOrgGroup": {
    orgGroupId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "OrgGroupsApi.V2.UpdateOrgGroup": {
    orgGroupId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "OrgGroupUpdateRequest",
      format: "",
    },
    operationResponseType: "OrgGroupResponse",
  },
  "RolesApi.V2.ListPermissions": {
    includeScopes: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "PermissionsResponse",
  },
  "RolesApi.V2.ListRoles": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "RolesSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RolesResponse",
  },
  "RolesApi.V2.CreateRole": {
    body: {
      type: "RoleCreateRequest",
      format: "",
    },
    operationResponseType: "RoleCreateResponse",
  },
  "RolesApi.V2.ListRoleTemplates": {
    operationResponseType: "RoleTemplateArray",
  },
  "RolesApi.V2.GetRole": {
    roleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RoleResponse",
  },
  "RolesApi.V2.DeleteRole": {
    roleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RolesApi.V2.UpdateRole": {
    roleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RoleUpdateRequest",
      format: "",
    },
    operationResponseType: "RoleUpdateResponse",
  },
  "RolesApi.V2.CloneRole": {
    roleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RoleCloneRequest",
      format: "",
    },
    operationResponseType: "RoleResponse",
  },
  "RolesApi.V2.ListRolePermissions": {
    roleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "PermissionsResponse",
  },
  "RolesApi.V2.AddPermissionToRole": {
    roleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToPermission",
      format: "",
    },
    operationResponseType: "PermissionsResponse",
  },
  "RolesApi.V2.RemovePermissionFromRole": {
    roleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToPermission",
      format: "",
    },
    operationResponseType: "PermissionsResponse",
  },
  "RolesApi.V2.ListRoleUsers": {
    roleId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    operationResponseType: "UsersResponse",
  },
  "RolesApi.V2.AddUserToRole": {
    roleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToUser",
      format: "",
    },
    operationResponseType: "UsersResponse",
  },
  "RolesApi.V2.RemoveUserFromRole": {
    roleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RelationshipToUser",
      format: "",
    },
    operationResponseType: "UsersResponse",
  },
  "PowerpackApi.V2.ListPowerpacks": {
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListPowerpacksResponse",
  },
  "PowerpackApi.V2.CreatePowerpack": {
    body: {
      type: "Powerpack",
      format: "",
    },
    operationResponseType: "PowerpackResponse",
  },
  "PowerpackApi.V2.GetPowerpack": {
    powerpackId: {
      type: "string",
      format: "",
    },
    operationResponseType: "PowerpackResponse",
  },
  "PowerpackApi.V2.DeletePowerpack": {
    powerpackId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "PowerpackApi.V2.UpdatePowerpack": {
    powerpackId: {
      type: "string",
      format: "",
    },
    body: {
      type: "Powerpack",
      format: "",
    },
    operationResponseType: "PowerpackResponse",
  },
  "ProcessesApi.V2.ListProcesses": {
    search: {
      type: "string",
      format: "",
    },
    tags: {
      type: "string",
      format: "",
    },
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "ProcessSummariesResponse",
  },
  "ProductAnalyticsApi.V2.SubmitProductAnalyticsEvent": {
    body: {
      type: "ProductAnalyticsServerSideEventItem",
      format: "",
    },
    operationResponseType: "any",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsList": {
    body: {
      type: "ProductAnalyticsAnalyticsListRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsAnalyticsListResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsScalar": {
    body: {
      type: "ProductAnalyticsAnalyticsRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsScalarResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsTimeseries": {
    body: {
      type: "ProductAnalyticsAnalyticsRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsTimeseriesResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsJourneyFunnel": {
    body: {
      type: "ProductAnalyticsJourneyFunnelRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsJourneyFunnelResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsJourneyList": {
    body: {
      type: "ProductAnalyticsJourneyListRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsJourneyListResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsJourneyScalar": {
    body: {
      type: "ProductAnalyticsJourneyScalarRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsJourneyScalarResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsJourneyTimeseries": {
    body: {
      type: "ProductAnalyticsFormulaJourneyRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsJourneyTimeseriesResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsRetentionGrid": {
    body: {
      type: "ProductAnalyticsRetentionGridRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsRetentionGridResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsRetentionList": {
    body: {
      type: "ProductAnalyticsRetentionListRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsRetentionListResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsRetentionScalar": {
    body: {
      type: "ProductAnalyticsFormulaRetentionRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsScalarResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsRetentionTimeseries": {
    body: {
      type: "ProductAnalyticsFormulaRetentionRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsTimeseriesResponse",
  },
  "ProductAnalyticsApi.V2.QueryProductAnalyticsSankey": {
    body: {
      type: "ProductAnalyticsSankeyRequest",
      format: "",
    },
    operationResponseType: "ProductAnalyticsSankeyResponse",
  },
  "RumAudienceManagementApi.V2.GetAccountFacetInfo": {
    body: {
      type: "FacetInfoRequest",
      format: "",
    },
    operationResponseType: "FacetInfoResponse",
  },
  "RumAudienceManagementApi.V2.QueryAccounts": {
    body: {
      type: "QueryAccountRequest",
      format: "",
    },
    operationResponseType: "QueryResponse",
  },
  "RumAudienceManagementApi.V2.QueryEventFilteredUsers": {
    body: {
      type: "QueryEventFilteredUsersRequest",
      format: "",
    },
    operationResponseType: "QueryResponse",
  },
  "RumAudienceManagementApi.V2.GetUserFacetInfo": {
    body: {
      type: "FacetInfoRequest",
      format: "",
    },
    operationResponseType: "FacetInfoResponse",
  },
  "RumAudienceManagementApi.V2.QueryUsers": {
    body: {
      type: "QueryUsersRequest",
      format: "",
    },
    operationResponseType: "QueryResponse",
  },
  "RumAudienceManagementApi.V2.DeleteUserProfile": {
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumAudienceManagementApi.V2.GetMapping": {
    entity: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetMappingResponse",
  },
  "RumAudienceManagementApi.V2.UpdateConnection": {
    entity: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateConnectionRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumAudienceManagementApi.V2.CreateConnection": {
    entity: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateConnectionRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumAudienceManagementApi.V2.DeleteConnection": {
    id: {
      type: "string",
      format: "",
    },
    entity: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumAudienceManagementApi.V2.ListConnections": {
    entity: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListConnectionsResponse",
  },
  "ProductCatalogApi.V2.ListProductCatalogSKUs": {
    version: {
      type: "ProductCatalogSKUsAPIVersion",
      format: "",
    },
    asOfDate: {
      type: "Date",
      format: "date",
    },
    operationResponseType: "ProductCatalogSKUsResponse",
  },
  "APMTraceApi.V2.GetPrunedTraceByID": {
    traceId: {
      type: "string",
      format: "",
    },
    expandSpanId: {
      type: "number",
      format: "int64",
    },
    timeHint: {
      type: "number",
      format: "int32",
    },
    forceSource: {
      type: "string",
      format: "",
    },
    includePath: {
      type: "Array<string>",
      format: "",
    },
    tagInclude: {
      type: "Array<string>",
      format: "",
    },
    tagExclude: {
      type: "Array<string>",
      format: "",
    },
    onlyServiceEntrySpans: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "PrunedTraceResponse",
  },
  "APMTraceApi.V2.GetTraceByID": {
    traceId: {
      type: "string",
      format: "",
    },
    includeFields: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "TraceResponse",
  },
  "ReferenceTablesApi.V2.BatchRowsQuery": {
    body: {
      type: "BatchRowsQueryRequest",
      format: "",
    },
    operationResponseType: "BatchRowsQueryResponse",
  },
  "ReferenceTablesApi.V2.ListTables": {
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "ReferenceTableSortType",
      format: "",
    },
    filterStatus: {
      type: "string",
      format: "",
    },
    filterTableNameExact: {
      type: "string",
      format: "",
    },
    filterTableNameContains: {
      type: "string",
      format: "",
    },
    operationResponseType: "TableResultV2Array",
  },
  "ReferenceTablesApi.V2.CreateReferenceTable": {
    body: {
      type: "CreateTableRequest",
      format: "",
    },
    operationResponseType: "TableResultV2",
  },
  "ReferenceTablesApi.V2.GetTable": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "TableResultV2",
  },
  "ReferenceTablesApi.V2.DeleteTable": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ReferenceTablesApi.V2.UpdateReferenceTable": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchTableRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ReferenceTablesApi.V2.GetRowsByID": {
    id: {
      type: "string",
      format: "",
    },
    rowId: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "TableRowResourceArray",
  },
  "ReferenceTablesApi.V2.UpsertRows": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "BatchUpsertRowsRequestArray",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ReferenceTablesApi.V2.DeleteRows": {
    id: {
      type: "string",
      format: "",
    },
    body: {
      type: "BatchDeleteRowsRequestArray",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ReferenceTablesApi.V2.ListReferenceTableRows": {
    id: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageContinuationToken: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListRowsResponse",
  },
  "ReferenceTablesApi.V2.CreateReferenceTableUpload": {
    body: {
      type: "CreateUploadRequest",
      format: "",
    },
    operationResponseType: "CreateUploadResponse",
  },
  "ApplicationSecurityApi.V2.ListApplicationSecurityWAFCustomRules": {
    operationResponseType: "ApplicationSecurityWafCustomRuleListResponse",
  },
  "ApplicationSecurityApi.V2.CreateApplicationSecurityWafCustomRule": {
    body: {
      type: "ApplicationSecurityWafCustomRuleCreateRequest",
      format: "",
    },
    operationResponseType: "ApplicationSecurityWafCustomRuleResponse",
  },
  "ApplicationSecurityApi.V2.GetApplicationSecurityWafCustomRule": {
    customRuleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationSecurityWafCustomRuleResponse",
  },
  "ApplicationSecurityApi.V2.UpdateApplicationSecurityWafCustomRule": {
    customRuleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationSecurityWafCustomRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "ApplicationSecurityWafCustomRuleResponse",
  },
  "ApplicationSecurityApi.V2.DeleteApplicationSecurityWafCustomRule": {
    customRuleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ApplicationSecurityApi.V2.ListApplicationSecurityWafExclusionFilters": {
    operationResponseType: "ApplicationSecurityWafExclusionFiltersResponse",
  },
  "ApplicationSecurityApi.V2.CreateApplicationSecurityWafExclusionFilter": {
    body: {
      type: "ApplicationSecurityWafExclusionFilterCreateRequest",
      format: "",
    },
    operationResponseType: "ApplicationSecurityWafExclusionFilterResponse",
  },
  "ApplicationSecurityApi.V2.GetApplicationSecurityWafExclusionFilter": {
    exclusionFilterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationSecurityWafExclusionFilterResponse",
  },
  "ApplicationSecurityApi.V2.UpdateApplicationSecurityWafExclusionFilter": {
    exclusionFilterId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationSecurityWafExclusionFilterUpdateRequest",
      format: "",
    },
    operationResponseType: "ApplicationSecurityWafExclusionFilterResponse",
  },
  "ApplicationSecurityApi.V2.DeleteApplicationSecurityWafExclusionFilter": {
    exclusionFilterId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ApplicationSecurityApi.V2.ListApplicationSecurityWAFPolicies": {
    filterEnv: {
      type: "string",
      format: "",
    },
    filterService: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationSecurityPolicyListResponse",
  },
  "ApplicationSecurityApi.V2.CreateApplicationSecurityWafPolicy": {
    body: {
      type: "ApplicationSecurityPolicyCreateRequest",
      format: "",
    },
    operationResponseType: "ApplicationSecurityPolicyResponse",
  },
  "ApplicationSecurityApi.V2.GetApplicationSecurityWafPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationSecurityPolicyResponse",
  },
  "ApplicationSecurityApi.V2.UpdateApplicationSecurityWafPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationSecurityPolicyUpdateRequest",
      format: "",
    },
    operationResponseType: "ApplicationSecurityPolicyResponse",
  },
  "ApplicationSecurityApi.V2.DeleteApplicationSecurityWafPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ApplicationSecurityApi.V2.GetAsmServiceByName": {
    serviceFilter: {
      type: "string",
      format: "",
    },
    operationResponseType: "ApplicationSecurityServicesResponse",
  },
  "CSMThreatsApi.V2.ListCSMThreatsAgentRules": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentRulesListResponse",
  },
  "CSMThreatsApi.V2.CreateCSMThreatsAgentRule": {
    body: {
      type: "CloudWorkloadSecurityAgentRuleCreateRequest",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentRuleResponse",
  },
  "CSMThreatsApi.V2.GetCSMThreatsAgentRule": {
    agentRuleId: {
      type: "string",
      format: "",
    },
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentRuleResponse",
  },
  "CSMThreatsApi.V2.DeleteCSMThreatsAgentRule": {
    agentRuleId: {
      type: "string",
      format: "",
    },
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CSMThreatsApi.V2.UpdateCSMThreatsAgentRule": {
    agentRuleId: {
      type: "string",
      format: "",
    },
    policyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CloudWorkloadSecurityAgentRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentRuleResponse",
  },
  "CSMThreatsApi.V2.ListCSMThreatsAgentPolicies": {
    operationResponseType: "CloudWorkloadSecurityAgentPoliciesListResponse",
  },
  "CSMThreatsApi.V2.CreateCSMThreatsAgentPolicy": {
    body: {
      type: "CloudWorkloadSecurityAgentPolicyCreateRequest",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentPolicyResponse",
  },
  "CSMThreatsApi.V2.DownloadCSMThreatsPolicy": {
    operationResponseType: "HttpFile",
  },
  "CSMThreatsApi.V2.GetCSMThreatsAgentPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentPolicyResponse",
  },
  "CSMThreatsApi.V2.DeleteCSMThreatsAgentPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CSMThreatsApi.V2.UpdateCSMThreatsAgentPolicy": {
    policyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "CloudWorkloadSecurityAgentPolicyUpdateRequest",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentPolicyResponse",
  },
  "CSMThreatsApi.V2.ListCloudWorkloadSecurityAgentRules": {
    operationResponseType: "CloudWorkloadSecurityAgentRulesListResponse",
  },
  "CSMThreatsApi.V2.GetCloudWorkloadSecurityAgentRule": {
    agentRuleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "CloudWorkloadSecurityAgentRuleResponse",
  },
  "RUMRemoteConfigApi.V2.GetRumSdkConfig": {
    configId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RumSdkConfigResponse",
  },
  "RUMRemoteConfigApi.V2.UpdateRumSdkConfig": {
    configId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RumSdkConfigUpdateRequest",
      format: "",
    },
    operationResponseType: "RumSdkConfigResponse",
  },
  "RumReplayHeatmapsApi.V2.ListReplayHeatmapSnapshots": {
    filterDeviceType: {
      type: "string",
      format: "",
    },
    filterViewName: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    filterApplicationId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "SnapshotArray",
  },
  "RumReplayHeatmapsApi.V2.CreateReplayHeatmapSnapshot": {
    body: {
      type: "SnapshotCreateRequest",
      format: "",
    },
    operationResponseType: "Snapshot",
  },
  "RumReplayHeatmapsApi.V2.DeleteReplayHeatmapSnapshot": {
    snapshotId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumReplayHeatmapsApi.V2.UpdateReplayHeatmapSnapshot": {
    snapshotId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SnapshotUpdateRequest",
      format: "",
    },
    operationResponseType: "Snapshot",
  },
  "ReportSchedulesApi.V2.ListDatasetReportSchedules": {
    datasetId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DatasetReportScheduleListResponse",
  },
  "ReportSchedulesApi.V2.PrintReport": {
    body: {
      type: "PrintReportRequest",
      format: "",
    },
    operationResponseType: "PrintReportResponse",
  },
  "ReportSchedulesApi.V2.CreateReportSchedule": {
    body: {
      type: "ReportScheduleCreateRequest",
      format: "",
    },
    operationResponseType: "ReportScheduleResponse",
  },
  "ReportSchedulesApi.V2.ListReportSchedules": {
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    filterTitle: {
      type: "string",
      format: "",
    },
    filterAuthorUuid: {
      type: "string",
      format: "uuid",
    },
    filterRecipients: {
      type: "string",
      format: "",
    },
    operationResponseType: "ReportScheduleListResponse",
  },
  "ReportSchedulesApi.V2.GetReportSchedulesForResource": {
    resourceType: {
      type: "ReportScheduleResourceType",
      format: "",
    },
    resourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ReportScheduleListResponse",
  },
  "ReportSchedulesApi.V2.GetReportSchedule": {
    scheduleUuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ReportScheduleResponse",
  },
  "ReportSchedulesApi.V2.DeleteReportSchedule": {
    scheduleUuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ReportScheduleResponse",
  },
  "ReportSchedulesApi.V2.PatchReportSchedule": {
    scheduleUuid: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ReportSchedulePatchRequest",
      format: "",
    },
    operationResponseType: "ReportScheduleResponse",
  },
  "ReportSchedulesApi.V2.ToggleReportSchedule": {
    scheduleUuid: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "ReportScheduleToggleRequest",
      format: "",
    },
    operationResponseType: "ReportScheduleResponse",
  },
  "RestrictionPoliciesApi.V2.GetRestrictionPolicy": {
    resourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RestrictionPolicyResponse",
  },
  "RestrictionPoliciesApi.V2.UpdateRestrictionPolicy": {
    resourceId: {
      type: "string",
      format: "",
    },
    allowSelfLockout: {
      type: "boolean",
      format: "",
    },
    body: {
      type: "RestrictionPolicyUpdateRequest",
      format: "",
    },
    operationResponseType: "RestrictionPolicyResponse",
  },
  "RestrictionPoliciesApi.V2.DeleteRestrictionPolicy": {
    resourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RUMApi.V2.AggregateRUMEvents": {
    body: {
      type: "RUMAggregateRequest",
      format: "",
    },
    operationResponseType: "RUMAnalyticsAggregateResponse",
  },
  "RUMApi.V2.GetRUMApplications": {
    filterRumEnabled: {
      type: "boolean",
      format: "",
    },
    filterProductAnalyticsEnabled: {
      type: "boolean",
      format: "",
    },
    filterErrorFocusedModeEnabled: {
      type: "boolean",
      format: "",
    },
    filterRemoteConfigEnabled: {
      type: "boolean",
      format: "",
    },
    filterRumEventProcessingState: {
      type: "RUMEventProcessingState",
      format: "",
    },
    filterProductAnalyticsRetentionState: {
      type: "RUMProductAnalyticsRetentionState",
      format: "",
    },
    operationResponseType: "RUMApplicationsResponse",
  },
  "RUMApi.V2.CreateRUMApplication": {
    body: {
      type: "RUMApplicationCreateRequest",
      format: "",
    },
    operationResponseType: "RUMApplicationResponse",
  },
  "RUMApi.V2.GetRUMApplication": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "RUMApplicationResponse",
  },
  "RUMApi.V2.DeleteRUMApplication": {
    id: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "RUMApi.V2.UpdateRUMApplication": {
    id: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RUMApplicationUpdateRequest",
      format: "",
    },
    operationResponseType: "RUMApplicationResponse",
  },
  "RUMApi.V2.ListRUMEvents": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "string",
      format: "",
    },
    filterTo: {
      type: "string",
      format: "",
    },
    sort: {
      type: "RUMSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "RUMEventsResponse",
  },
  "RUMApi.V2.SearchRUMEvents": {
    body: {
      type: "RUMSearchEventsRequest",
      format: "",
    },
    operationResponseType: "RUMEventsResponse",
  },
  "RUMApi.V2.QueryRUMTimeseries": {
    sessionId: {
      type: "string",
      format: "uuid",
    },
    applicationId: {
      type: "string",
      format: "uuid",
    },
    timeseriesName: {
      type: "RUMTimeseriesName",
      format: "",
    },
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "RUMTimeseriesResponse",
  },
  "RUMApi.V2.AggregateRUMTimeseries": {
    sessionId: {
      type: "string",
      format: "uuid",
    },
    applicationId: {
      type: "string",
      format: "uuid",
    },
    timeseriesName: {
      type: "RUMTimeseriesName",
      format: "",
    },
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    aggregations: {
      type: "Array<RUMTimeseriesAggregation>",
      format: "",
    },
    operationResponseType: "RUMTimeseriesAggregateResponse",
  },
  "RUMApi.V2.GetSourcemaps": {
    debugId: {
      type: "string",
      format: "uuid",
    },
    filename: {
      type: "string",
      format: "",
    },
    service: {
      type: "string",
      format: "",
    },
    version: {
      type: "string",
      format: "",
    },
    operationResponseType: "SourcemapFileResponse",
  },
  "RUMApi.V2.DeleteSourcemaps": {
    mapkind: {
      type: "SourcemapMapKind",
      format: "",
    },
    symbolType: {
      type: "SourcemapSymbolType",
      format: "",
    },
    dryRun: {
      type: "boolean",
      format: "",
    },
    filterService: {
      type: "Array<string>",
      format: "",
    },
    filterVersion: {
      type: "Array<string>",
      format: "",
    },
    filterVariant: {
      type: "Array<string>",
      format: "",
    },
    filterId: {
      type: "Array<string>",
      format: "",
    },
    filterBuildId: {
      type: "Array<string>",
      format: "",
    },
    filterUuid: {
      type: "Array<string>",
      format: "",
    },
    filterPlatform: {
      type: "Array<string>",
      format: "",
    },
    filterBuildNumber: {
      type: "Array<string>",
      format: "",
    },
    filterBundleName: {
      type: "Array<string>",
      format: "",
    },
    filterArch: {
      type: "Array<string>",
      format: "",
    },
    filterSymbolSource: {
      type: "Array<string>",
      format: "",
    },
    filterOrigin: {
      type: "Array<string>",
      format: "",
    },
    filterOriginVersion: {
      type: "Array<string>",
      format: "",
    },
    filterFilename: {
      type: "string",
      format: "",
    },
    filterDebugId: {
      type: "string",
      format: "",
    },
    filterGnuBuildId: {
      type: "string",
      format: "",
    },
    filterGoBuildId: {
      type: "string",
      format: "",
    },
    filterFileHash: {
      type: "string",
      format: "",
    },
    operationResponseType: "SourcemapsResponse",
  },
  "RUMApi.V2.ListSourcemaps": {
    searchBy: {
      type: "SourcemapSearchBy",
      format: "",
    },
    mapkind: {
      type: "SourcemapMapKind",
      format: "",
    },
    symbolType: {
      type: "SourcemapSymbolType",
      format: "",
    },
    pageAfter: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterService: {
      type: "Array<string>",
      format: "",
    },
    filterVersion: {
      type: "Array<string>",
      format: "",
    },
    filterVariant: {
      type: "Array<string>",
      format: "",
    },
    filterId: {
      type: "Array<string>",
      format: "",
    },
    filterBuildId: {
      type: "Array<string>",
      format: "",
    },
    filterUuid: {
      type: "Array<string>",
      format: "",
    },
    filterPlatform: {
      type: "Array<string>",
      format: "",
    },
    filterBuildNumber: {
      type: "Array<string>",
      format: "",
    },
    filterBundleName: {
      type: "Array<string>",
      format: "",
    },
    filterArch: {
      type: "Array<string>",
      format: "",
    },
    filterSymbolSource: {
      type: "Array<string>",
      format: "",
    },
    filterOrigin: {
      type: "Array<string>",
      format: "",
    },
    filterOriginVersion: {
      type: "Array<string>",
      format: "",
    },
    filterFilename: {
      type: "string",
      format: "",
    },
    filterDebugId: {
      type: "string",
      format: "uuid",
    },
    filterGnuBuildId: {
      type: "string",
      format: "",
    },
    filterGoBuildId: {
      type: "string",
      format: "",
    },
    filterFileHash: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListSourcemapsResponse",
  },
  "RUMApi.V2.RestoreSourcemaps": {
    mapkind: {
      type: "SourcemapMapKind",
      format: "",
    },
    symbolType: {
      type: "SourcemapSymbolType",
      format: "",
    },
    dryRun: {
      type: "boolean",
      format: "",
    },
    filterService: {
      type: "Array<string>",
      format: "",
    },
    filterVersion: {
      type: "Array<string>",
      format: "",
    },
    filterVariant: {
      type: "Array<string>",
      format: "",
    },
    filterId: {
      type: "Array<string>",
      format: "",
    },
    filterBuildId: {
      type: "Array<string>",
      format: "",
    },
    filterUuid: {
      type: "Array<string>",
      format: "",
    },
    filterPlatform: {
      type: "Array<string>",
      format: "",
    },
    filterBuildNumber: {
      type: "Array<string>",
      format: "",
    },
    filterBundleName: {
      type: "Array<string>",
      format: "",
    },
    filterArch: {
      type: "Array<string>",
      format: "",
    },
    filterSymbolSource: {
      type: "Array<string>",
      format: "",
    },
    filterOrigin: {
      type: "Array<string>",
      format: "",
    },
    filterOriginVersion: {
      type: "Array<string>",
      format: "",
    },
    filterFilename: {
      type: "string",
      format: "",
    },
    filterDebugId: {
      type: "string",
      format: "",
    },
    filterGnuBuildId: {
      type: "string",
      format: "",
    },
    filterGoBuildId: {
      type: "string",
      format: "",
    },
    filterFileHash: {
      type: "string",
      format: "",
    },
    operationResponseType: "SourcemapsResponse",
  },
  "RUMApi.V2.GetServiceRepositoryInfo": {
    body: {
      type: "ServiceRepositoryInfoRequest",
      format: "",
    },
    operationResponseType: "ServiceRepositoryInfoResponse",
  },
  "RumRetentionFiltersApi.V2.OrderRetentionFilters": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RumRetentionFiltersOrderRequest",
      format: "",
    },
    operationResponseType: "RumRetentionFiltersOrderResponse",
  },
  "RumRetentionFiltersApi.V2.ListRetentionFilters": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "RumRetentionFiltersResponse",
  },
  "RumRetentionFiltersApi.V2.CreateRetentionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RumRetentionFilterCreateRequest",
      format: "",
    },
    operationResponseType: "RumRetentionFilterResponse",
  },
  "RumRetentionFiltersApi.V2.ListExclusionFilters": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "RumExclusionFiltersResponse",
  },
  "RumRetentionFiltersApi.V2.CreateExclusionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RumExclusionFilterCreateRequest",
      format: "",
    },
    operationResponseType: "RumExclusionFilterResponse",
  },
  "RumRetentionFiltersApi.V2.GetExclusionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    efId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RumExclusionFilterResponse",
  },
  "RumRetentionFiltersApi.V2.DeleteExclusionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    efId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumRetentionFiltersApi.V2.UpdateExclusionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    efId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RumExclusionFilterUpdateRequest",
      format: "",
    },
    operationResponseType: "RumExclusionFilterResponse",
  },
  "RumRetentionFiltersApi.V2.ListPermanentRetentionFilters": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "RumPermanentRetentionFiltersResponse",
  },
  "RumRetentionFiltersApi.V2.GetPermanentRetentionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    permanentRfId: {
      type: "RumPermanentRetentionFilterID",
      format: "",
    },
    operationResponseType: "RumPermanentRetentionFilterResponse",
  },
  "RumRetentionFiltersApi.V2.UpdatePermanentRetentionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    permanentRfId: {
      type: "RumPermanentRetentionFilterID",
      format: "",
    },
    body: {
      type: "RumPermanentRetentionFilterUpdateRequest",
      format: "",
    },
    operationResponseType: "RumPermanentRetentionFilterResponse",
  },
  "RumRetentionFiltersApi.V2.GetRetentionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    rfId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RumRetentionFilterResponse",
  },
  "RumRetentionFiltersApi.V2.DeleteRetentionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    rfId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumRetentionFiltersApi.V2.UpdateRetentionFilter": {
    appId: {
      type: "string",
      format: "uuid",
    },
    rfId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RumRetentionFilterUpdateRequest",
      format: "",
    },
    operationResponseType: "RumRetentionFilterResponse",
  },
  "RUMConfigApi.V2.GetRumConfig": {
    operationResponseType: "RumConfigResponse",
  },
  "RUMConfigApi.V2.CreateRumConfig": {
    body: {
      type: "RumConfigCreateRequest",
      format: "",
    },
    operationResponseType: "RumConfigResponse",
  },
  "RUMConfigApi.V2.UpdateRumConfig": {
    body: {
      type: "RumConfigUpdateRequest",
      format: "",
    },
    operationResponseType: "RumConfigResponse",
  },
  "RUMManagedArchivesApi.V2.ListRUMArchiveConfigs": {
    pageNumber: {
      type: "number",
      format: "int32",
    },
    pageSize: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "RumArchiveConfigListResponse",
  },
  "RUMManagedArchivesApi.V2.GetRUMArchiveConfig": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "RumArchiveConfigResponse",
  },
  "RUMManagedArchivesApi.V2.UpdateRUMArchiveConfig": {
    appId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RumArchiveConfigUpsertRequest",
      format: "",
    },
    operationResponseType: "RumArchiveConfigResponse",
  },
  "RUMManagedArchivesApi.V2.DeleteRUMArchiveConfig": {
    appId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "RumMetricsApi.V2.ListRumMetrics": {
    operationResponseType: "RumMetricsResponse",
  },
  "RumMetricsApi.V2.CreateRumMetric": {
    body: {
      type: "RumMetricCreateRequest",
      format: "",
    },
    operationResponseType: "RumMetricResponse",
  },
  "RumMetricsApi.V2.GetRumMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RumMetricResponse",
  },
  "RumMetricsApi.V2.DeleteRumMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumMetricsApi.V2.UpdateRumMetric": {
    metricId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RumMetricUpdateRequest",
      format: "",
    },
    operationResponseType: "RumMetricResponse",
  },
  "RUMRetentionQuotasApi.V2.GetRumQuotaConfig": {
    scopeType: {
      type: "RumRetentionQuotaScopeType",
      format: "",
    },
    scopeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RumRetentionQuotaConfigResponse",
  },
  "RUMRetentionQuotasApi.V2.UpsertRumQuotaConfig": {
    scopeType: {
      type: "RumRetentionQuotaScopeType",
      format: "",
    },
    scopeId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RumRetentionQuotaConfigUpdateRequest",
      format: "",
    },
    operationResponseType: "RumRetentionQuotaConfigResponse",
  },
  "RUMRetentionQuotasApi.V2.DeleteRumQuotaConfig": {
    scopeType: {
      type: "RumRetentionQuotaScopeType",
      format: "",
    },
    scopeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumTeamsOwnershipApi.V2.ListTeamsOwnershipMappings": {
    filterViewName: {
      type: "Array<string>",
      format: "",
    },
    filterTeamHandle: {
      type: "Array<string>",
      format: "",
    },
    filterApplicationId: {
      type: "Array<string>",
      format: "",
    },
    filterService: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "TeamsOwnershipMappingsResponse",
  },
  "RumTeamsOwnershipApi.V2.CreateTeamsOwnershipMapping": {
    body: {
      type: "TeamsOwnershipMappingCreateRequest",
      format: "",
    },
    operationResponseType: "TeamsOwnershipMappingResponse",
  },
  "RumTeamsOwnershipApi.V2.CreateTeamsOwnershipMappingsBatch": {
    body: {
      type: "TeamsOwnershipMappingBatchRequest",
      format: "",
    },
    operationResponseType: "TeamsOwnershipMappingBatchResponse",
  },
  "RumTeamsOwnershipApi.V2.GetTeamsOwnershipMapping": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamsOwnershipMappingResponse",
  },
  "RumTeamsOwnershipApi.V2.DeleteTeamsOwnershipMapping": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumTeamsOwnershipApi.V2.ListTeamsOwnershipRules": {
    filterViewName: {
      type: "Array<string>",
      format: "",
    },
    filterTeamHandle: {
      type: "Array<string>",
      format: "",
    },
    filterApplicationId: {
      type: "Array<string>",
      format: "",
    },
    filterService: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "TeamsOwnershipRulesResponse",
  },
  "RUMOperationsApi.V2.CreateRUMOperation": {
    body: {
      type: "RUMOperationCreateRequest",
      format: "",
    },
    operationResponseType: "RUMOperationResponse",
  },
  "RUMOperationsApi.V2.GetRUMOperationByName": {
    name: {
      type: "string",
      format: "",
    },
    operationResponseType: "RUMOperationResponse",
  },
  "RUMOperationsApi.V2.ListRUMOperations": {
    query: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    creator: {
      type: "string",
      format: "",
    },
    team: {
      type: "string",
      format: "",
    },
    featureId: {
      type: "string",
      format: "",
    },
    applicationId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "RUMOperationsListResponse",
  },
  "RUMOperationsApi.V2.ListRUMOperationStrongLinks": {
    operationId: {
      type: "string",
      format: "",
    },
    featureId: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "RUMOperationStrongLinksListResponse",
  },
  "RUMOperationsApi.V2.CreateRUMOperationStrongLink": {
    body: {
      type: "RUMOperationStrongLinkCreateRequest",
      format: "",
    },
    operationResponseType: "RUMOperationStrongLinkResponse",
  },
  "RUMOperationsApi.V2.UpdateRUMOperationStrongLink": {
    rumOperationId: {
      type: "string",
      format: "",
    },
    featureId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RUMOperationStrongLinkUpdateRequest",
      format: "",
    },
    operationResponseType: "RUMOperationStrongLinkResponse",
  },
  "RUMOperationsApi.V2.DeleteRUMOperationStrongLink": {
    rumOperationId: {
      type: "string",
      format: "",
    },
    featureId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RUMOperationsApi.V2.GetRUMOperation": {
    rumOperationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "RUMOperationResponse",
  },
  "RUMOperationsApi.V2.UpdateRUMOperation": {
    rumOperationId: {
      type: "string",
      format: "",
    },
    body: {
      type: "RUMOperationUpdateRequest",
      format: "",
    },
    operationResponseType: "RUMOperationResponse",
  },
  "RUMOperationsApi.V2.DeleteRUMOperation": {
    rumOperationId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RUMInsightsApi.V2.QueryAggregatedLongTasks": {
    body: {
      type: "AggregatedLongTasksRequest",
      format: "",
    },
    operationResponseType: "AggregatedLongTasksResponse",
  },
  "RUMInsightsApi.V2.QueryAggregatedWaterfall": {
    body: {
      type: "AggregatedWaterfallRequest",
      format: "",
    },
    operationResponseType: "AggregatedWaterfallResponse",
  },
  "RUMRecoveryApi.V2.GetRUMRecoverySessionCount": {
    body: {
      type: "RumRecoveryCountRequest",
      format: "",
    },
    operationResponseType: "RumRecoveryCountResponse",
  },
  "RUMRecoveryApi.V2.ListRUMRecoveryBatchRequests": {
    type: {
      type: "RumRecoveryBatchRequestType",
      format: "",
    },
    limit: {
      type: "number",
      format: "int32",
    },
    cursor: {
      type: "string",
      format: "",
    },
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    query: {
      type: "string",
      format: "",
    },
    operationResponseType: "RumRecoveryBatchListResponse",
  },
  "RUMRecoveryApi.V2.CreateRUMRecoveryRequest": {
    body: {
      type: "RumRecoveryCreateRequest",
      format: "",
    },
    operationResponseType: "RumRecoveryCreateResponse",
  },
  "RUMRecoveryApi.V2.GetRUMRecoveryRequest": {
    requestId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "RumRecoveryRequestResponse",
  },
  "RUMRecoveryApi.V2.UpdateRUMRecoveryBatchRequest": {
    requestId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "RumRecoveryCancelRequest",
      format: "",
    },
    operationResponseType: "RumRecoveryCancelResponse",
  },
  "RUMRecoveryApi.V2.SearchRUMArchiveSessions": {
    body: {
      type: "RumArchiveSessionsSearchRequest",
      format: "",
    },
    operationResponseType: "RumArchiveSessionsResponse",
  },
  "RumReplayPlaylistsApi.V2.ListRumReplayPlaylists": {
    filterCreatedByUuid: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "PlaylistArray",
  },
  "RumReplayPlaylistsApi.V2.CreateRumReplayPlaylist": {
    body: {
      type: "Playlist",
      format: "",
    },
    operationResponseType: "Playlist",
  },
  "RumReplayPlaylistsApi.V2.GetRumReplayPlaylist": {
    playlistId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "Playlist",
  },
  "RumReplayPlaylistsApi.V2.UpdateRumReplayPlaylist": {
    playlistId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "Playlist",
      format: "",
    },
    operationResponseType: "Playlist",
  },
  "RumReplayPlaylistsApi.V2.DeleteRumReplayPlaylist": {
    playlistId: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "{}",
  },
  "RumReplayPlaylistsApi.V2.ListRumReplayPlaylistSessions": {
    playlistId: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "PlaylistsSessionArray",
  },
  "RumReplayPlaylistsApi.V2.BulkRemoveRumReplayPlaylistSessions": {
    playlistId: {
      type: "number",
      format: "int64",
    },
    body: {
      type: "SessionIdArray",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumReplayPlaylistsApi.V2.AddRumReplaySessionToPlaylist": {
    dataSource: {
      type: "string",
      format: "",
    },
    ts: {
      type: "number",
      format: "int64",
    },
    playlistId: {
      type: "number",
      format: "int64",
    },
    sessionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "PlaylistsSession",
  },
  "RumReplayPlaylistsApi.V2.RemoveRumReplaySessionFromPlaylist": {
    playlistId: {
      type: "number",
      format: "int64",
    },
    sessionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumReplaySessionsApi.V2.GetSegments": {
    viewId: {
      type: "string",
      format: "",
    },
    source: {
      type: "string",
      format: "",
    },
    sessionId: {
      type: "string",
      format: "",
    },
    ts: {
      type: "number",
      format: "int64",
    },
    maxListSize: {
      type: "number",
      format: "int64",
    },
    paging: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumReplayViewershipApi.V2.ListRumReplaySessionWatchers": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sessionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "WatcherArray",
  },
  "RumReplayViewershipApi.V2.CreateRumReplaySessionWatch": {
    sessionId: {
      type: "string",
      format: "",
    },
    body: {
      type: "Watch",
      format: "",
    },
    operationResponseType: "Watch",
  },
  "RumReplayViewershipApi.V2.DeleteRumReplaySessionWatch": {
    sessionId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "RumReplayViewershipApi.V2.ListRumReplayViewershipHistorySessions": {
    filterWatchedAtStart: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterCreatedBy: {
      type: "string",
      format: "",
    },
    filterWatchedAtEnd: {
      type: "number",
      format: "int64",
    },
    filterSessionIds: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    filterApplicationId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "ViewershipHistorySessionArray",
  },
  "ScorecardsApi.V2.ListScorecardCampaigns": {
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    filterCampaignName: {
      type: "string",
      format: "",
    },
    filterCampaignStatus: {
      type: "string",
      format: "",
    },
    filterCampaignOwner: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListCampaignsResponse",
  },
  "ScorecardsApi.V2.CreateScorecardCampaign": {
    body: {
      type: "CreateCampaignRequest",
      format: "",
    },
    operationResponseType: "CampaignResponse",
  },
  "ScorecardsApi.V2.GetScorecardCampaign": {
    campaignId: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    includeMeta: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "CampaignResponse",
  },
  "ScorecardsApi.V2.UpdateScorecardCampaign": {
    campaignId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateCampaignRequest",
      format: "",
    },
    operationResponseType: "CampaignResponse",
  },
  "ScorecardsApi.V2.DeleteScorecardCampaign": {
    campaignId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ScorecardsApi.V2.ListScorecardOutcomes": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    include: {
      type: "string",
      format: "",
    },
    fieldsOutcome: {
      type: "string",
      format: "",
    },
    fieldsRule: {
      type: "string",
      format: "",
    },
    filterOutcomeServiceName: {
      type: "string",
      format: "",
    },
    filterOutcomeState: {
      type: "string",
      format: "",
    },
    filterRuleEnabled: {
      type: "boolean",
      format: "",
    },
    filterRuleId: {
      type: "string",
      format: "",
    },
    filterRuleName: {
      type: "string",
      format: "",
    },
    operationResponseType: "OutcomesResponse",
  },
  "ScorecardsApi.V2.UpdateScorecardOutcomes": {
    body: {
      type: "UpdateOutcomesAsyncRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ScorecardsApi.V2.CreateScorecardOutcomesBatch": {
    body: {
      type: "OutcomesBatchRequest",
      format: "",
    },
    operationResponseType: "OutcomesBatchResponse",
  },
  "ScorecardsApi.V2.ListScorecardRules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    include: {
      type: "string",
      format: "",
    },
    filterRuleId: {
      type: "string",
      format: "",
    },
    filterRuleEnabled: {
      type: "boolean",
      format: "",
    },
    filterRuleCustom: {
      type: "boolean",
      format: "",
    },
    filterRuleName: {
      type: "string",
      format: "",
    },
    filterRuleDescription: {
      type: "string",
      format: "",
    },
    fieldsRule: {
      type: "string",
      format: "",
    },
    fieldsScorecard: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListRulesResponse",
  },
  "ScorecardsApi.V2.CreateScorecardRule": {
    body: {
      type: "CreateRuleRequest",
      format: "",
    },
    operationResponseType: "CreateRuleResponse",
  },
  "ScorecardsApi.V2.UpdateScorecardRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateRuleRequest",
      format: "",
    },
    operationResponseType: "UpdateRuleResponse",
  },
  "ScorecardsApi.V2.DeleteScorecardRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ScorecardsApi.V2.ListScorecards": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    filterScorecardId: {
      type: "string",
      format: "",
    },
    filterScorecardName: {
      type: "string",
      format: "",
    },
    filterScorecardDescription: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListScorecardsResponse",
  },
  "ScorecardsApi.V2.ListScorecardScores": {
    aggregation: {
      type: "ScorecardScoresAggregation",
      format: "",
    },
    filterRuleId: {
      type: "string",
      format: "",
    },
    filterRuleName: {
      type: "string",
      format: "",
    },
    filterRuleLevel: {
      type: "string",
      format: "",
    },
    filterRuleScorecardId: {
      type: "string",
      format: "",
    },
    filterRuleIsCustom: {
      type: "boolean",
      format: "",
    },
    filterRuleIsEnabled: {
      type: "boolean",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "ListScorecardScoresResponse",
  },
  "SeatsApi.V2.GetSeatsUsers": {
    productCode: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    operationResponseType: "SeatUserDataArray",
  },
  "SeatsApi.V2.AssignSeatsUser": {
    body: {
      type: "AssignSeatsUserRequest",
      format: "",
    },
    operationResponseType: "AssignSeatsUserResponse",
  },
  "SeatsApi.V2.UnassignSeatsUser": {
    body: {
      type: "UnassignSeatsUserRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "EntityRiskScoresApi.V2.ListEntityRiskScores": {
    from: {
      type: "number",
      format: "int64",
    },
    to: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageQueryId: {
      type: "string",
      format: "",
    },
    filterSort: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    entityType: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "SecurityEntityRiskScoresResponse",
  },
  "EntityRiskScoresApi.V2.GetEntityRiskScore": {
    entityId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityEntityRiskScoreResponse",
  },
  "CodeSecurityApi.V2.ListSecurityIaCCustomRules": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterPlatform: {
      type: "SecurityIaCCustomRulePlatform",
      format: "",
    },
    filterProvider: {
      type: "string",
      format: "",
    },
    filterIsPublished: {
      type: "boolean",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityIaCCustomRulesResponse",
  },
  "CodeSecurityApi.V2.CreateSecurityIaCCustomRule": {
    body: {
      type: "SecurityIaCCustomRuleCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityIaCCustomRuleResponse",
  },
  "CodeSecurityApi.V2.ValidateSecurityIaCCustomRule": {
    body: {
      type: "SecurityIaCCustomRuleValidationRequest",
      format: "",
    },
    operationResponseType: "SecurityIaCCustomRuleValidationResponse",
  },
  "CodeSecurityApi.V2.GetSecurityIaCCustomRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityIaCCustomRuleResponse",
  },
  "CodeSecurityApi.V2.DeleteSecurityIaCCustomRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CodeSecurityApi.V2.UpdateSecurityIaCCustomRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityIaCCustomRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityIaCCustomRuleResponse",
  },
  "CodeSecurityApi.V2.PublishSecurityIaCCustomRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SecurityIaCCustomRulePublishRequest",
      format: "",
    },
    operationResponseType: "SecurityIaCCustomRuleResponse",
  },
  "CodeSecurityApi.V2.ListSecurityIaCCustomRuleRevisions": {
    ruleId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SecurityIaCCustomRuleRevisionsResponse",
  },
  "ThreatIntelligenceApi.V2.AddSTIXThreatIntel": {
    tiVendor: {
      type: "string",
      format: "",
    },
    contentEncoding: {
      type: "STIXContentEncoding",
      format: "",
    },
    body: {
      type: "STIXBundleRequest",
      format: "",
    },
    operationResponseType: "STIXIngestResponse",
  },
  "BitsSecurityAnalystApi.V2.ListSecurityAgentInvestigations": {
    filterSignalId: {
      type: "string",
      format: "",
    },
    filterTitle: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "string",
      format: "",
    },
    filterTo: {
      type: "string",
      format: "",
    },
    filterVerdict: {
      type: "string",
      format: "",
    },
    filterState: {
      type: "string",
      format: "",
    },
    filterRuleId: {
      type: "string",
      format: "",
    },
    filterRuleType: {
      type: "string",
      format: "",
    },
    filterSignalSeverity: {
      type: "string",
      format: "",
    },
    filterSignalSource: {
      type: "string",
      format: "",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterEntity: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SecurityAgentInvestigationsListResponse",
  },
  "BitsSecurityAnalystApi.V2.CreateSecurityAgentInvestigation": {
    body: {
      type: "SecurityAgentInvestigationCreateRequest",
      format: "",
    },
    operationResponseType: "SecurityAgentInvestigationResponse",
  },
  "BitsSecurityAnalystApi.V2.CountSecurityAgentInvestigations": {
    field: {
      type: "SecurityAgentInvestigationCountField",
      format: "",
    },
    filterTitle: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "string",
      format: "",
    },
    filterTo: {
      type: "string",
      format: "",
    },
    filterVerdict: {
      type: "string",
      format: "",
    },
    filterRuleId: {
      type: "string",
      format: "",
    },
    filterRuleType: {
      type: "string",
      format: "",
    },
    filterSignalSeverity: {
      type: "string",
      format: "",
    },
    filterSignalSource: {
      type: "string",
      format: "",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    filterEntity: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityAgentInvestigationCountsResponse",
  },
  "BitsSecurityAnalystApi.V2.GetSecurityAgentInvestigation": {
    investigationId: {
      type: "string",
      format: "",
    },
    fieldsInvestigations: {
      type: "Array<SecurityAgentInvestigationField>",
      format: "",
    },
    operationResponseType: "SecurityAgentInvestigationResponse",
  },
  "BitsSecurityAnalystApi.V2.GetSecurityAgentOutreachPolicy": {
    operationResponseType: "SecurityAgentOutreachPolicyResponse",
  },
  "BitsSecurityAnalystApi.V2.UpdateSecurityAgentOutreachMode": {
    body: {
      type: "SecurityAgentOutreachModeUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityAgentOutreachModeResponse",
  },
  "BitsSecurityAnalystApi.V2.AddSecurityAgentOutreachPolicyDomain": {
    body: {
      type: "SecurityAgentOutreachDomainAddRequest",
      format: "",
    },
    operationResponseType: "SecurityAgentOutreachPolicyResponse",
  },
  "BitsSecurityAnalystApi.V2.RemoveSecurityAgentOutreachPolicyDomain": {
    domain: {
      type: "string",
      format: "",
    },
    operationResponseType: "SecurityAgentOutreachPolicyResponse",
  },
  "BitsSecurityAnalystApi.V2.UpdateSecurityAgentOutreachPolicyRules": {
    body: {
      type: "SecurityAgentOutreachRulesUpdateRequest",
      format: "",
    },
    operationResponseType: "SecurityAgentOutreachPolicyResponse",
  },
  "SensitiveDataScannerApi.V2.ListScanningGroups": {
    operationResponseType: "SensitiveDataScannerGetConfigResponse",
  },
  "SensitiveDataScannerApi.V2.ReorderScanningGroups": {
    body: {
      type: "SensitiveDataScannerConfigRequest",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerReorderGroupsResponse",
  },
  "SensitiveDataScannerApi.V2.CreateScanningGroup": {
    body: {
      type: "SensitiveDataScannerGroupCreateRequest",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerCreateGroupResponse",
  },
  "SensitiveDataScannerApi.V2.DeleteScanningGroup": {
    groupId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SensitiveDataScannerGroupDeleteRequest",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerGroupDeleteResponse",
  },
  "SensitiveDataScannerApi.V2.UpdateScanningGroup": {
    groupId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SensitiveDataScannerGroupUpdateRequest",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerGroupUpdateResponse",
  },
  "SensitiveDataScannerApi.V2.CreateScanningRule": {
    body: {
      type: "SensitiveDataScannerRuleCreateRequest",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerCreateRuleResponse",
  },
  "SensitiveDataScannerApi.V2.DeleteScanningRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SensitiveDataScannerRuleDeleteRequest",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerRuleDeleteResponse",
  },
  "SensitiveDataScannerApi.V2.UpdateScanningRule": {
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SensitiveDataScannerRuleUpdateRequest",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerRuleUpdateResponse",
  },
  "SensitiveDataScannerApi.V2.ListStandardPatterns": {
    operationResponseType: "SensitiveDataScannerStandardPatternsResponseData",
  },
  "SensitiveDataScannerApi.V2.ListTargetScanningGroups": {
    filterTarget: {
      type: "SensitiveDataScannerGroupTargetType",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerTargetGroupListResponse",
  },
  "SensitiveDataScannerApi.V2.GetScanningGroup": {
    groupId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SensitiveDataScannerTargetGroupResponse",
  },
  "ServiceAccountsApi.V2.CreateServiceAccount": {
    body: {
      type: "ServiceAccountCreateRequest",
      format: "",
    },
    operationResponseType: "UserResponse",
  },
  "ServiceAccountsApi.V2.ListServiceAccountAccessTokens": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "PersonalAccessTokensSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterLeaked: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "Array<PersonalAccessTokensIncludeQueryParameterItem>",
      format: "",
    },
    operationResponseType: "ListServiceAccessTokensResponse",
  },
  "ServiceAccountsApi.V2.CreateServiceAccountAccessToken": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ServiceAccountAccessTokenCreateRequest",
      format: "",
    },
    operationResponseType: "ServiceAccessTokenCreateResponse",
  },
  "ServiceAccountsApi.V2.GetServiceAccountAccessToken": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    tokenId: {
      type: "string",
      format: "",
    },
    include: {
      type: "Array<PersonalAccessTokensIncludeQueryParameterItem>",
      format: "",
    },
    operationResponseType: "ServiceAccessTokenResponse",
  },
  "ServiceAccountsApi.V2.RevokeServiceAccountAccessToken": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    tokenId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ServiceAccountsApi.V2.UpdateServiceAccountAccessToken": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    tokenId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ServiceAccountAccessTokenUpdateRequest",
      format: "",
    },
    operationResponseType: "UpdatedServiceAccessTokenResponse",
  },
  "ServiceAccountsApi.V2.ListServiceAccountApplicationKeys": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "ApplicationKeysSort",
      format: "",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterCreatedAtStart: {
      type: "string",
      format: "",
    },
    filterCreatedAtEnd: {
      type: "string",
      format: "",
    },
    operationResponseType: "ListApplicationKeysResponse",
  },
  "ServiceAccountsApi.V2.CreateServiceAccountApplicationKey": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationKeyCreateRequest",
      format: "",
    },
    operationResponseType: "ApplicationKeyResponse",
  },
  "ServiceAccountsApi.V2.GetServiceAccountApplicationKey": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "PartialApplicationKeyResponse",
  },
  "ServiceAccountsApi.V2.DeleteServiceAccountApplicationKey": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    appKeyId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ServiceAccountsApi.V2.UpdateServiceAccountApplicationKey": {
    serviceAccountId: {
      type: "string",
      format: "",
    },
    appKeyId: {
      type: "string",
      format: "",
    },
    body: {
      type: "ApplicationKeyUpdateRequest",
      format: "",
    },
    operationResponseType: "PartialApplicationKeyResponse",
  },
  "ServiceDefinitionApi.V2.ListServiceDefinitions": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    schemaVersion: {
      type: "ServiceDefinitionSchemaVersions",
      format: "",
    },
    operationResponseType: "ServiceDefinitionsListResponse",
  },
  "ServiceDefinitionApi.V2.CreateOrUpdateServiceDefinitions": {
    body: {
      type: "ServiceDefinitionsCreateRequest",
      format: "",
    },
    operationResponseType: "ServiceDefinitionCreateResponse",
  },
  "ServiceDefinitionApi.V2.GetServiceDefinition": {
    serviceName: {
      type: "string",
      format: "",
    },
    schemaVersion: {
      type: "ServiceDefinitionSchemaVersions",
      format: "",
    },
    operationResponseType: "ServiceDefinitionGetResponse",
  },
  "ServiceDefinitionApi.V2.DeleteServiceDefinition": {
    serviceName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "ServiceLevelObjectivesApi.V2.CreateSLOReportJob": {
    body: {
      type: "SloReportCreateRequest",
      format: "",
    },
    operationResponseType: "SLOReportPostResponse",
  },
  "ServiceLevelObjectivesApi.V2.GetSLOReport": {
    reportId: {
      type: "string",
      format: "",
    },
    operationResponseType: "string",
  },
  "ServiceLevelObjectivesApi.V2.GetSLOReportJobStatus": {
    reportId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SLOReportStatusGetResponse",
  },
  "ServiceLevelObjectivesApi.V2.GetSloStatus": {
    sloId: {
      type: "string",
      format: "",
    },
    fromTs: {
      type: "number",
      format: "int64",
    },
    toTs: {
      type: "number",
      format: "int64",
    },
    disableCorrections: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SloStatusResponse",
  },
  "ReportingAndSharingApi.V2.CreateSnapshot": {
    body: {
      type: "CreateSnapshotRequest",
      format: "",
    },
    operationResponseType: "CreateSnapshotResponse",
  },
  "SpansApi.V2.AggregateSpans": {
    body: {
      type: "SpansAggregateRequest",
      format: "",
    },
    operationResponseType: "SpansAggregateResponse",
  },
  "SpansApi.V2.ListSpansGet": {
    filterQuery: {
      type: "string",
      format: "",
    },
    filterFrom: {
      type: "string",
      format: "",
    },
    filterTo: {
      type: "string",
      format: "",
    },
    sort: {
      type: "SpansSort",
      format: "",
    },
    pageCursor: {
      type: "string",
      format: "",
    },
    pageLimit: {
      type: "number",
      format: "int32",
    },
    operationResponseType: "SpansListResponse",
  },
  "SpansApi.V2.ListSpans": {
    body: {
      type: "SpansListRequest",
      format: "",
    },
    operationResponseType: "SpansListResponse",
  },
  "StaticAnalysisApi.V2.CreateSCAResult": {
    body: {
      type: "ScaRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.CreateSCAScan": {
    body: {
      type: "McpScanRequest",
      format: "",
    },
    operationResponseType: "McpScanRequestResponse",
  },
  "StaticAnalysisApi.V2.GetSCAScan": {
    jobId: {
      type: "string",
      format: "",
    },
    operationResponseType: "ScanResultResponse",
  },
  "StaticAnalysisApi.V2.ListSCALicenses": {
    operationResponseType: "LicensesListResponse",
  },
  "StaticAnalysisApi.V2.CreateSCAResolveVulnerableSymbols": {
    body: {
      type: "ResolveVulnerableSymbolsRequest",
      format: "",
    },
    operationResponseType: "ResolveVulnerableSymbolsResponse",
  },
  "StaticAnalysisApi.V2.ListAiMemoryViolationResults": {
    operationResponseType: "AiMemoryViolationResultsResponse",
  },
  "StaticAnalysisApi.V2.CreateAiMemoryViolationResult": {
    body: {
      type: "AiMemoryViolationResultRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.DeleteAiMemoryViolationResult": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.ListAiPrompts": {
    operationResponseType: "AiPromptsResponse",
  },
  "StaticAnalysisApi.V2.ListAiCustomRulesets": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AiCustomRulesetsResponse",
  },
  "StaticAnalysisApi.V2.CreateAiCustomRuleset": {
    body: {
      type: "AiCustomRulesetRequest",
      format: "",
    },
    operationResponseType: "AiCustomRulesetResponse",
  },
  "StaticAnalysisApi.V2.GetAiCustomRuleset": {
    rulesetName: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiCustomRulesetResponse",
  },
  "StaticAnalysisApi.V2.DeleteAiCustomRuleset": {
    rulesetName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.UpdateAiCustomRuleset": {
    rulesetName: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiCustomRulesetUpdateRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.CreateAiCustomRule": {
    rulesetName: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiCustomRuleRequest",
      format: "",
    },
    operationResponseType: "AiCustomRuleResponse",
  },
  "StaticAnalysisApi.V2.GetAiCustomRule": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiCustomRuleResponse",
  },
  "StaticAnalysisApi.V2.DeleteAiCustomRule": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.ListAiCustomRuleRevisions": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "AiCustomRuleRevisionsResponse",
  },
  "StaticAnalysisApi.V2.CreateAiCustomRuleRevision": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    body: {
      type: "AiCustomRuleRevisionRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.GetAiCustomRuleRevision": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "AiCustomRuleRevisionResponse",
  },
  "StaticAnalysisApi.V2.ListCustomRulesets": {
    operationResponseType: "CustomRulesetListResponse",
  },
  "StaticAnalysisApi.V2.CreateCustomRuleset": {
    body: {
      type: "CustomRulesetRequest",
      format: "",
    },
    operationResponseType: "CustomRulesetResponse",
  },
  "StaticAnalysisApi.V2.GetCustomRuleset": {
    rulesetName: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomRulesetResponse",
  },
  "StaticAnalysisApi.V2.DeleteCustomRuleset": {
    rulesetName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.UpdateCustomRuleset": {
    rulesetName: {
      type: "string",
      format: "",
    },
    body: {
      type: "CustomRulesetRequest",
      format: "",
    },
    operationResponseType: "CustomRulesetResponse",
  },
  "StaticAnalysisApi.V2.CreateCustomRule": {
    rulesetName: {
      type: "string",
      format: "",
    },
    body: {
      type: "CustomRuleRequest",
      format: "",
    },
    operationResponseType: "CustomRuleResponse",
  },
  "StaticAnalysisApi.V2.GetCustomRule": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomRuleResponse",
  },
  "StaticAnalysisApi.V2.DeleteCustomRule": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.ListCustomRuleRevisions": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "CustomRuleRevisionsResponse",
  },
  "StaticAnalysisApi.V2.CreateCustomRuleRevision": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    body: {
      type: "CustomRuleRevisionRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.RevertCustomRuleRevision": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    body: {
      type: "RevertCustomRuleRevisionRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "StaticAnalysisApi.V2.GetCustomRuleRevision": {
    rulesetName: {
      type: "string",
      format: "",
    },
    ruleName: {
      type: "string",
      format: "",
    },
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "CustomRuleRevisionResponse",
  },
  "StatusPagesApi.V2.ListStatusPages": {
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    filterDomainPrefix: {
      type: "string",
      format: "",
    },
    filterName: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "StatusPageArray",
  },
  "StatusPagesApi.V2.CreateStatusPage": {
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateStatusPageRequest",
      format: "",
    },
    operationResponseType: "StatusPage",
  },
  "StatusPagesApi.V2.ListDegradations": {
    filterPageId: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    include: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    filterSourceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "DegradationArray",
  },
  "StatusPagesApi.V2.ListMaintenances": {
    filterPageId: {
      type: "string",
      format: "",
    },
    pageOffset: {
      type: "number",
      format: "int64",
    },
    pageLimit: {
      type: "number",
      format: "int64",
    },
    include: {
      type: "string",
      format: "",
    },
    filterStatus: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    operationResponseType: "MaintenanceArray",
  },
  "StatusPagesApi.V2.GetStatusPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "StatusPage",
  },
  "StatusPagesApi.V2.DeleteStatusPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.UpdateStatusPage": {
    deleteSubscribers: {
      type: "boolean",
      format: "",
    },
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchStatusPageRequest",
      format: "",
    },
    operationResponseType: "StatusPage",
  },
  "StatusPagesApi.V2.ListEmailAccessPolicies": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "StatusPageEmailAccessPolicyArrayResponse",
  },
  "StatusPagesApi.V2.CreateEmailAccessPolicy": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateStatusPageEmailAccessPolicyRequest",
      format: "",
    },
    operationResponseType: "StatusPageEmailAccessPolicyResponse",
  },
  "StatusPagesApi.V2.DeleteEmailAccessPolicy": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    policyId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.ListComponents": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "StatusPagesComponentArray",
  },
  "StatusPagesApi.V2.CreateComponent": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateComponentRequest",
      format: "",
    },
    operationResponseType: "StatusPagesComponent",
  },
  "StatusPagesApi.V2.GetComponent": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    componentId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "StatusPagesComponent",
  },
  "StatusPagesApi.V2.DeleteComponent": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    componentId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.UpdateComponent": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    componentId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchComponentRequest",
      format: "",
    },
    operationResponseType: "StatusPagesComponent",
  },
  "StatusPagesApi.V2.ListDegradationTemplates": {
    include: {
      type: "string",
      format: "",
    },
    pageId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "DegradationTemplateArray",
  },
  "StatusPagesApi.V2.CreateDegradationTemplate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateDegradationTemplateRequest",
      format: "",
    },
    operationResponseType: "DegradationTemplate",
  },
  "StatusPagesApi.V2.GetDegradationTemplate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    templateId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "DegradationTemplate",
  },
  "StatusPagesApi.V2.DeleteDegradationTemplate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    templateId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.UpdateDegradationTemplate": {
    templateId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    pageId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "PatchDegradationTemplateRequest",
      format: "",
    },
    operationResponseType: "DegradationTemplate",
  },
  "StatusPagesApi.V2.CreateDegradation": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    notifySubscribers: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateDegradationRequest",
      format: "",
    },
    operationResponseType: "Degradation",
  },
  "StatusPagesApi.V2.CreateBackfilledDegradation": {
    include: {
      type: "string",
      format: "",
    },
    pageId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CreateBackfilledDegradationRequest",
      format: "",
    },
    operationResponseType: "Degradation",
  },
  "StatusPagesApi.V2.GetDegradation": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    degradationId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "Degradation",
  },
  "StatusPagesApi.V2.DeleteDegradation": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    degradationId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.UpdateDegradation": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    notifySubscribers: {
      type: "boolean",
      format: "",
    },
    degradationId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchDegradationRequest",
      format: "",
    },
    operationResponseType: "Degradation",
  },
  "StatusPagesApi.V2.SoftDeleteDegradationUpdate": {
    degradationId: {
      type: "string",
      format: "uuid",
    },
    pageId: {
      type: "string",
      format: "uuid",
    },
    updateId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.EditDegradationUpdate": {
    degradationId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    pageId: {
      type: "string",
      format: "uuid",
    },
    updateId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "PatchDegradationUpdateRequest",
      format: "",
    },
    operationResponseType: "DegradationUpdate",
  },
  "StatusPagesApi.V2.ListMaintenanceTemplates": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "MaintenanceTemplateArray",
  },
  "StatusPagesApi.V2.CreateMaintenanceTemplate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateMaintenanceTemplateRequest",
      format: "",
    },
    operationResponseType: "MaintenanceTemplate",
  },
  "StatusPagesApi.V2.GetMaintenanceTemplate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    templateId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "MaintenanceTemplate",
  },
  "StatusPagesApi.V2.DeleteMaintenanceTemplate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    templateId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.UpdateMaintenanceTemplate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    templateId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchMaintenanceTemplateRequest",
      format: "",
    },
    operationResponseType: "MaintenanceTemplate",
  },
  "StatusPagesApi.V2.CreateMaintenance": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    notifySubscribers: {
      type: "boolean",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "CreateMaintenanceRequest",
      format: "",
    },
    operationResponseType: "Maintenance",
  },
  "StatusPagesApi.V2.CreateBackfilledMaintenance": {
    include: {
      type: "string",
      format: "",
    },
    pageId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CreateBackfilledMaintenanceRequest",
      format: "",
    },
    operationResponseType: "Maintenance",
  },
  "StatusPagesApi.V2.GetMaintenance": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    maintenanceId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "Maintenance",
  },
  "StatusPagesApi.V2.UpdateMaintenance": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    notifySubscribers: {
      type: "boolean",
      format: "",
    },
    maintenanceId: {
      type: "string",
      format: "uuid",
    },
    include: {
      type: "string",
      format: "",
    },
    body: {
      type: "PatchMaintenanceRequest",
      format: "",
    },
    operationResponseType: "Maintenance",
  },
  "StatusPagesApi.V2.PatchMaintenanceUpdate": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    maintenanceId: {
      type: "string",
      format: "uuid",
    },
    updateId: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "PatchMaintenanceUpdateRequest",
      format: "",
    },
    operationResponseType: "MaintenanceUpdate",
  },
  "StatusPagesApi.V2.PublishStatusPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StatusPagesApi.V2.UnpublishStatusPage": {
    pageId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "StegadographyApi.V2.GetStegadographyWidgets": {
    image: {
      type: "HttpFile",
      format: "binary",
    },
    operationResponseType: "StegadographyGetWidgetsResponse",
  },
  "SyntheticsApi.V2.GetApiMultistepSubtests": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsApiMultistepSubtestsResponse",
  },
  "SyntheticsApi.V2.GetApiMultistepSubtestParents": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsApiMultistepParentTestsResponse",
  },
  "SyntheticsApi.V2.ListSyntheticsDowntimes": {
    filterTestIds: {
      type: "string",
      format: "",
    },
    filterActive: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsDowntimesResponse",
  },
  "SyntheticsApi.V2.CreateSyntheticsDowntime": {
    body: {
      type: "SyntheticsDowntimeRequest",
      format: "",
    },
    operationResponseType: "SyntheticsDowntimeResponse",
  },
  "SyntheticsApi.V2.GetSyntheticsDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsDowntimeResponse",
  },
  "SyntheticsApi.V2.UpdateSyntheticsDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsDowntimeRequest",
      format: "",
    },
    operationResponseType: "SyntheticsDowntimeResponse",
  },
  "SyntheticsApi.V2.DeleteSyntheticsDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SyntheticsApi.V2.AddTestToSyntheticsDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    testId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsDowntimeResponse",
  },
  "SyntheticsApi.V2.RemoveTestFromSyntheticsDowntime": {
    downtimeId: {
      type: "string",
      format: "",
    },
    testId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsDowntimeResponse",
  },
  "SyntheticsApi.V2.GetOnDemandConcurrencyCap": {
    operationResponseType: "OnDemandConcurrencyCapResponse",
  },
  "SyntheticsApi.V2.SetOnDemandConcurrencyCap": {
    body: {
      type: "OnDemandConcurrencyCapAttributes",
      format: "",
    },
    operationResponseType: "OnDemandConcurrencyCapResponse",
  },
  "SyntheticsApi.V2.CreateSyntheticsSuite": {
    body: {
      type: "SuiteCreateEditRequest",
      format: "",
    },
    operationResponseType: "SyntheticsSuiteResponse",
  },
  "SyntheticsApi.V2.DeleteSyntheticsSuites": {
    body: {
      type: "DeletedSuitesRequestDeleteRequest",
      format: "",
    },
    operationResponseType: "DeletedSuitesResponse",
  },
  "SyntheticsApi.V2.SearchSuites": {
    query: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    facetsOnly: {
      type: "boolean",
      format: "",
    },
    start: {
      type: "number",
      format: "int64",
    },
    count: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SyntheticsSuiteSearchResponse",
  },
  "SyntheticsApi.V2.GetSyntheticsSuite": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsSuiteResponse",
  },
  "SyntheticsApi.V2.EditSyntheticsSuite": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SuiteCreateEditRequest",
      format: "",
    },
    operationResponseType: "SyntheticsSuiteResponse",
  },
  "SyntheticsApi.V2.PatchTestSuite": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SuiteJsonPatchRequest",
      format: "",
    },
    operationResponseType: "SyntheticsSuiteResponse",
  },
  "SyntheticsApi.V2.ListSyntheticsBrowserTestLatestResults": {
    publicId: {
      type: "string",
      format: "",
    },
    fromTs: {
      type: "number",
      format: "int64",
    },
    toTs: {
      type: "number",
      format: "int64",
    },
    status: {
      type: "SyntheticsTestResultStatus",
      format: "",
    },
    runType: {
      type: "SyntheticsTestResultRunType",
      format: "",
    },
    probeDc: {
      type: "Array<string>",
      format: "",
    },
    deviceId: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "SyntheticsTestLatestResultsResponse",
  },
  "SyntheticsApi.V2.GetSyntheticsBrowserTestResult": {
    publicId: {
      type: "string",
      format: "",
    },
    resultId: {
      type: "string",
      format: "",
    },
    eventId: {
      type: "string",
      format: "",
    },
    timestamp: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SyntheticsTestResultResponse",
  },
  "SyntheticsApi.V2.DeleteSyntheticsTests": {
    body: {
      type: "DeletedTestsRequestDeleteRequest",
      format: "",
    },
    operationResponseType: "DeletedTestsResponse",
  },
  "SyntheticsApi.V2.GetSyntheticsFastTestResult": {
    id: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsFastTestResult",
  },
  "SyntheticsApi.V2.CreateSyntheticsNetworkTest": {
    body: {
      type: "SyntheticsNetworkTestEditRequest",
      format: "",
    },
    operationResponseType: "SyntheticsNetworkTestResponse",
  },
  "SyntheticsApi.V2.GetSyntheticsNetworkTest": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsNetworkTestResponse",
  },
  "SyntheticsApi.V2.UpdateSyntheticsNetworkTest": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsNetworkTestEditRequest",
      format: "",
    },
    operationResponseType: "SyntheticsNetworkTestResponse",
  },
  "SyntheticsApi.V2.PollSyntheticsTestResults": {
    resultIds: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsPollTestResultsResponse",
  },
  "SyntheticsApi.V2.GetTestFileDownloadUrl": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsTestFileDownloadRequest",
      format: "",
    },
    operationResponseType: "SyntheticsTestFileDownloadResponse",
  },
  "SyntheticsApi.V2.GetTestFileMultipartPresignedUrls": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsTestFileMultipartPresignedUrlsRequest",
      format: "",
    },
    operationResponseType: "SyntheticsTestFileMultipartPresignedUrlsResponse",
  },
  "SyntheticsApi.V2.AbortTestFileMultipartUpload": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsTestFileAbortMultipartUploadRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SyntheticsApi.V2.CompleteTestFileMultipartUpload": {
    publicId: {
      type: "string",
      format: "",
    },
    body: {
      type: "SyntheticsTestFileCompleteMultipartUploadRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "SyntheticsApi.V2.GetTestParentSuites": {
    publicId: {
      type: "string",
      format: "",
    },
    operationResponseType: "SyntheticsTestParentSuitesResponse",
  },
  "SyntheticsApi.V2.ListSyntheticsTestLatestResults": {
    publicId: {
      type: "string",
      format: "",
    },
    fromTs: {
      type: "number",
      format: "int64",
    },
    toTs: {
      type: "number",
      format: "int64",
    },
    status: {
      type: "SyntheticsTestResultStatus",
      format: "",
    },
    runType: {
      type: "SyntheticsTestResultRunType",
      format: "",
    },
    probeDc: {
      type: "Array<string>",
      format: "",
    },
    deviceId: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "SyntheticsTestLatestResultsResponse",
  },
  "SyntheticsApi.V2.GetSyntheticsTestResult": {
    publicId: {
      type: "string",
      format: "",
    },
    resultId: {
      type: "string",
      format: "",
    },
    eventId: {
      type: "string",
      format: "",
    },
    timestamp: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SyntheticsTestResultResponse",
  },
  "SyntheticsApi.V2.ListSyntheticsTestVersions": {
    publicId: {
      type: "string",
      format: "",
    },
    lastVersionNumber: {
      type: "number",
      format: "int64",
    },
    limit: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "SyntheticsTestVersionHistoryResponse",
  },
  "SyntheticsApi.V2.GetSyntheticsTestVersion": {
    publicId: {
      type: "string",
      format: "",
    },
    versionNumber: {
      type: "number",
      format: "int64",
    },
    includeChangeMetadata: {
      type: "boolean",
      format: "",
    },
    onlyCheckExistence: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "SyntheticsTestVersionResponse",
  },
  "SyntheticsApi.V2.PatchGlobalVariable": {
    variableId: {
      type: "string",
      format: "",
    },
    body: {
      type: "GlobalVariableJsonPatchRequest",
      format: "",
    },
    operationResponseType: "GlobalVariableResponse",
  },
  "TeamsApi.V2.ListTeams": {
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "ListTeamsSort",
      format: "",
    },
    include: {
      type: "Array<ListTeamsInclude>",
      format: "",
    },
    filterKeyword: {
      type: "string",
      format: "",
    },
    filterMe: {
      type: "boolean",
      format: "",
    },
    fieldsTeam: {
      type: "Array<TeamsField>",
      format: "",
    },
    operationResponseType: "TeamsResponse",
  },
  "TeamsApi.V2.CreateTeam": {
    body: {
      type: "TeamCreateRequest",
      format: "",
    },
    operationResponseType: "TeamResponse",
  },
  "TeamsApi.V2.ListTeamHierarchyLinks": {
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    filterParentTeam: {
      type: "string",
      format: "",
    },
    filterSubTeam: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamHierarchyLinksResponse",
  },
  "TeamsApi.V2.AddTeamHierarchyLink": {
    body: {
      type: "TeamHierarchyLinkCreateRequest",
      format: "",
    },
    operationResponseType: "TeamHierarchyLinkResponse",
  },
  "TeamsApi.V2.GetTeamHierarchyLink": {
    linkId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamHierarchyLinkResponse",
  },
  "TeamsApi.V2.RemoveTeamHierarchyLink": {
    linkId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.ListTeamConnections": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filterSources: {
      type: "Array<string>",
      format: "",
    },
    filterTeamIds: {
      type: "Array<string>",
      format: "",
    },
    filterConnectedTeamIds: {
      type: "Array<string>",
      format: "",
    },
    filterConnectionIds: {
      type: "Array<string>",
      format: "",
    },
    operationResponseType: "TeamConnectionsResponse",
  },
  "TeamsApi.V2.CreateTeamConnections": {
    body: {
      type: "TeamConnectionCreateRequest",
      format: "",
    },
    operationResponseType: "TeamConnectionsResponse",
  },
  "TeamsApi.V2.DeleteTeamConnections": {
    body: {
      type: "TeamConnectionDeleteRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.GetTeamSync": {
    filterSource: {
      type: "TeamSyncAttributesSource",
      format: "",
    },
    operationResponseType: "TeamSyncResponse",
  },
  "TeamsApi.V2.SyncTeams": {
    body: {
      type: "TeamSyncRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.ListMemberTeams": {
    superTeamId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    fieldsTeam: {
      type: "Array<TeamsField>",
      format: "",
    },
    operationResponseType: "TeamsResponse",
  },
  "TeamsApi.V2.AddMemberTeam": {
    superTeamId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AddMemberTeamRequest",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.RemoveMemberTeam": {
    superTeamId: {
      type: "string",
      format: "",
    },
    memberTeamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.GetTeam": {
    teamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamResponse",
  },
  "TeamsApi.V2.DeleteTeam": {
    teamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.UpdateTeam": {
    teamId: {
      type: "string",
      format: "",
    },
    body: {
      type: "TeamUpdateRequest",
      format: "",
    },
    operationResponseType: "TeamResponse",
  },
  "TeamsApi.V2.GetTeamLinks": {
    teamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamLinksResponse",
  },
  "TeamsApi.V2.CreateTeamLink": {
    teamId: {
      type: "string",
      format: "",
    },
    body: {
      type: "TeamLinkCreateRequest",
      format: "",
    },
    operationResponseType: "TeamLinkResponse",
  },
  "TeamsApi.V2.GetTeamLink": {
    teamId: {
      type: "string",
      format: "",
    },
    linkId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamLinkResponse",
  },
  "TeamsApi.V2.DeleteTeamLink": {
    teamId: {
      type: "string",
      format: "",
    },
    linkId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.UpdateTeamLink": {
    teamId: {
      type: "string",
      format: "",
    },
    linkId: {
      type: "string",
      format: "",
    },
    body: {
      type: "TeamLinkCreateRequest",
      format: "",
    },
    operationResponseType: "TeamLinkResponse",
  },
  "TeamsApi.V2.ListTeamHierarchyMembers": {
    teamId: {
      type: "string",
      format: "",
    },
    filterIsDirectOnly: {
      type: "boolean",
      format: "",
    },
    filterIncludeServiceAccounts: {
      type: "boolean",
      format: "",
    },
    filterKeyword: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "TeamHierarchyMembersResponse",
  },
  "TeamsApi.V2.GetTeamMemberships": {
    teamId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "GetTeamMembershipsSort",
      format: "",
    },
    filterKeyword: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserTeamsResponse",
  },
  "TeamsApi.V2.CreateTeamMembership": {
    teamId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UserTeamRequest",
      format: "",
    },
    operationResponseType: "UserTeamResponse",
  },
  "TeamsApi.V2.DeleteTeamMembership": {
    teamId: {
      type: "string",
      format: "",
    },
    userId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.UpdateTeamMembership": {
    teamId: {
      type: "string",
      format: "",
    },
    userId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UserTeamUpdateRequest",
      format: "",
    },
    operationResponseType: "UserTeamResponse",
  },
  "TeamsApi.V2.GetTeamNotificationRules": {
    teamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamNotificationRulesResponse",
  },
  "TeamsApi.V2.CreateTeamNotificationRule": {
    teamId: {
      type: "string",
      format: "",
    },
    body: {
      type: "TeamNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "TeamNotificationRuleResponse",
  },
  "TeamsApi.V2.GetTeamNotificationRule": {
    teamId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamNotificationRuleResponse",
  },
  "TeamsApi.V2.UpdateTeamNotificationRule": {
    teamId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    body: {
      type: "TeamNotificationRuleRequest",
      format: "",
    },
    operationResponseType: "TeamNotificationRuleResponse",
  },
  "TeamsApi.V2.DeleteTeamNotificationRule": {
    teamId: {
      type: "string",
      format: "",
    },
    ruleId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "TeamsApi.V2.GetTeamPermissionSettings": {
    teamId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TeamPermissionSettingsResponse",
  },
  "TeamsApi.V2.UpdateTeamPermissionSetting": {
    teamId: {
      type: "string",
      format: "",
    },
    action: {
      type: "string",
      format: "",
    },
    body: {
      type: "TeamPermissionSettingUpdateRequest",
      format: "",
    },
    operationResponseType: "TeamPermissionSettingResponse",
  },
  "TeamsApi.V2.GetUserMemberships": {
    userUuid: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserTeamsResponse",
  },
  "TimeseriesAnomalyInvestigationsApi.V2.CreateTimeseriesAnomalyInvestigation":
    {
      body: {
        type: "TimeseriesAnomalyInvestigationRequest",
        format: "",
      },
      operationResponseType: "TimeseriesAnomalyInvestigationResponse",
    },
  "UserAuthorizedClientsApi.V2.ListUserAuthorizedClients": {
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    filter: {
      type: "string",
      format: "",
    },
    filterDisabled: {
      type: "string",
      format: "",
    },
    include: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserAuthorizedClientsResponse",
  },
  "UserAuthorizedClientsApi.V2.DeleteUserAuthorizedClientsByClient": {
    clientId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "UserAuthorizedClientsApi.V2.GetUserAuthorizedClient": {
    userAuthorizedClientId: {
      type: "string",
      format: "",
    },
    operationResponseType: "UserAuthorizedClientResponse",
  },
  "UserAuthorizedClientsApi.V2.DeleteUserAuthorizedClient": {
    userAuthorizedClientId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "WebIntegrationsApi.V2.ListWebIntegrationAccounts": {
    integrationName: {
      type: "string",
      format: "",
    },
    operationResponseType: "WebIntegrationAccountsResponse",
  },
  "WebIntegrationsApi.V2.CreateWebIntegrationAccount": {
    integrationName: {
      type: "string",
      format: "",
    },
    body: {
      type: "WebIntegrationAccountCreateRequest",
      format: "",
    },
    operationResponseType: "WebIntegrationAccountResponse",
  },
  "WebIntegrationsApi.V2.GetWebIntegrationAccount": {
    integrationName: {
      type: "string",
      format: "",
    },
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "WebIntegrationAccountResponse",
  },
  "WebIntegrationsApi.V2.DeleteWebIntegrationAccount": {
    integrationName: {
      type: "string",
      format: "",
    },
    accountId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "WebIntegrationsApi.V2.UpdateWebIntegrationAccount": {
    integrationName: {
      type: "string",
      format: "",
    },
    accountId: {
      type: "string",
      format: "",
    },
    body: {
      type: "WebIntegrationAccountUpdateRequest",
      format: "",
    },
    operationResponseType: "WebIntegrationAccountResponse",
  },
  "WidgetsApi.V2.SearchWidgets": {
    experienceType: {
      type: "WidgetExperienceType",
      format: "",
    },
    filterWidgetType: {
      type: "WidgetType",
      format: "",
    },
    filterCreatorHandle: {
      type: "string",
      format: "",
    },
    filterIsFavorited: {
      type: "boolean",
      format: "",
    },
    filterTitle: {
      type: "string",
      format: "",
    },
    filterTags: {
      type: "string",
      format: "",
    },
    sort: {
      type: "string",
      format: "",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "WidgetListResponse",
  },
  "WidgetsApi.V2.CreateWidget": {
    experienceType: {
      type: "WidgetExperienceType",
      format: "",
    },
    body: {
      type: "CreateOrUpdateWidgetRequest",
      format: "",
    },
    operationResponseType: "WidgetResponse",
  },
  "WidgetsApi.V2.GetWidget": {
    experienceType: {
      type: "WidgetExperienceType",
      format: "",
    },
    uuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "WidgetResponse",
  },
  "WidgetsApi.V2.UpdateWidget": {
    experienceType: {
      type: "WidgetExperienceType",
      format: "",
    },
    uuid: {
      type: "string",
      format: "uuid",
    },
    body: {
      type: "CreateOrUpdateWidgetRequest",
      format: "",
    },
    operationResponseType: "WidgetResponse",
  },
  "WidgetsApi.V2.DeleteWidget": {
    experienceType: {
      type: "WidgetExperienceType",
      format: "",
    },
    uuid: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.ListAWSCloudAuthIntakeMappings": {
    operationResponseType: "AWSCloudAuthIntakeMappingsResponse",
  },
  "CloudAuthenticationApi.V2.CreateAWSCloudAuthIntakeMapping": {
    body: {
      type: "AWSCloudAuthIntakeMappingCreateRequest",
      format: "",
    },
    operationResponseType: "AWSCloudAuthIntakeMappingResponse",
  },
  "CloudAuthenticationApi.V2.GetAWSCloudAuthIntakeMapping": {
    intakeMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSCloudAuthIntakeMappingResponse",
  },
  "CloudAuthenticationApi.V2.DeleteAWSCloudAuthIntakeMapping": {
    intakeMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.UpdateAWSCloudAuthIntakeMapping": {
    intakeMappingId: {
      type: "string",
      format: "",
    },
    body: {
      type: "AWSCloudAuthIntakeMappingUpdateRequest",
      format: "",
    },
    operationResponseType: "AWSCloudAuthIntakeMappingResponse",
  },
  "CloudAuthenticationApi.V2.ListAWSCloudAuthPersonaMappings": {
    operationResponseType: "AWSCloudAuthPersonaMappingsResponse",
  },
  "CloudAuthenticationApi.V2.CreateAWSCloudAuthPersonaMapping": {
    body: {
      type: "AWSCloudAuthPersonaMappingCreateRequest",
      format: "",
    },
    operationResponseType: "AWSCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.GetAWSCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "AWSCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.DeleteAWSCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.ListGitHubCloudAuthIntakeMappings": {
    operationResponseType: "GitHubCloudAuthIntakeMappingsResponse",
  },
  "CloudAuthenticationApi.V2.CreateGitHubCloudAuthIntakeMapping": {
    body: {
      type: "GitHubCloudAuthIntakeMappingCreateRequest",
      format: "",
    },
    operationResponseType: "GitHubCloudAuthIntakeMappingResponse",
  },
  "CloudAuthenticationApi.V2.GetGitHubCloudAuthIntakeMapping": {
    intakeMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GitHubCloudAuthIntakeMappingResponse",
  },
  "CloudAuthenticationApi.V2.DeleteGitHubCloudAuthIntakeMapping": {
    intakeMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.ListGitHubCloudAuthPersonaMappings": {
    operationResponseType: "GitHubCloudAuthPersonaMappingsResponse",
  },
  "CloudAuthenticationApi.V2.CreateGitHubCloudAuthPersonaMapping": {
    body: {
      type: "GitHubCloudAuthPersonaMappingCreateRequest",
      format: "",
    },
    operationResponseType: "GitHubCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.GetGitHubCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GitHubCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.DeleteGitHubCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.ListOIDCCloudAuthIntakeMappings": {
    operationResponseType: "OIDCCloudAuthIntakeMappingsResponse",
  },
  "CloudAuthenticationApi.V2.CreateOIDCCloudAuthIntakeMapping": {
    body: {
      type: "OIDCCloudAuthIntakeMappingCreateRequest",
      format: "",
    },
    operationResponseType: "OIDCCloudAuthIntakeMappingResponse",
  },
  "CloudAuthenticationApi.V2.GetOIDCCloudAuthIntakeMapping": {
    intakeMappingId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OIDCCloudAuthIntakeMappingResponse",
  },
  "CloudAuthenticationApi.V2.DeleteOIDCCloudAuthIntakeMapping": {
    intakeMappingId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.ListOIDCCloudAuthPersonaMappings": {
    operationResponseType: "OIDCCloudAuthPersonaMappingsResponse",
  },
  "CloudAuthenticationApi.V2.CreateOIDCCloudAuthPersonaMapping": {
    body: {
      type: "OIDCCloudAuthPersonaMappingCreateRequest",
      format: "",
    },
    operationResponseType: "OIDCCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.GetOIDCCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OIDCCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.DeleteOIDCCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.ListOIDCCloudAuthProviders": {
    operationResponseType: "OIDCCloudAuthProvidersResponse",
  },
  "CloudAuthenticationApi.V2.CreateOIDCCloudAuthProvider": {
    body: {
      type: "OIDCCloudAuthProviderCreateRequest",
      format: "",
    },
    operationResponseType: "OIDCCloudAuthProviderResponse",
  },
  "CloudAuthenticationApi.V2.GetOIDCCloudAuthProvider": {
    providerId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "OIDCCloudAuthProviderResponse",
  },
  "CloudAuthenticationApi.V2.DeleteOIDCCloudAuthProvider": {
    providerId: {
      type: "string",
      format: "uuid",
    },
    operationResponseType: "{}",
  },
  "CloudAuthenticationApi.V2.ListTerraformCloudAuthPersonaMappings": {
    operationResponseType: "TerraformCloudAuthPersonaMappingsResponse",
  },
  "CloudAuthenticationApi.V2.CreateTerraformCloudAuthPersonaMapping": {
    body: {
      type: "TerraformCloudAuthPersonaMappingCreateRequest",
      format: "",
    },
    operationResponseType: "TerraformCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.GetTerraformCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "TerraformCloudAuthPersonaMappingResponse",
  },
  "CloudAuthenticationApi.V2.DeleteTerraformCloudAuthPersonaMapping": {
    personaMappingId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "WorkflowAutomationApi.V2.ListWorkflows": {
    limit: {
      type: "number",
      format: "int64",
    },
    page: {
      type: "number",
      format: "int64",
    },
    sort: {
      type: "string",
      format: "",
    },
    filterQuery: {
      type: "string",
      format: "",
    },
    filterTriggerIds: {
      type: "Array<string>",
      format: "",
    },
    filterIncludeUnpublished: {
      type: "boolean",
      format: "",
    },
    filterIncludeSpecs: {
      type: "boolean",
      format: "",
    },
    operationResponseType: "ListWorkflowsResponse",
  },
  "WorkflowAutomationApi.V2.CreateWorkflow": {
    body: {
      type: "CreateWorkflowRequest",
      format: "",
    },
    operationResponseType: "CreateWorkflowResponse",
  },
  "WorkflowAutomationApi.V2.GetWorkflow": {
    workflowId: {
      type: "string",
      format: "",
    },
    operationResponseType: "GetWorkflowResponse",
  },
  "WorkflowAutomationApi.V2.DeleteWorkflow": {
    workflowId: {
      type: "string",
      format: "",
    },
    operationResponseType: "{}",
  },
  "WorkflowAutomationApi.V2.UpdateWorkflow": {
    workflowId: {
      type: "string",
      format: "",
    },
    body: {
      type: "UpdateWorkflowRequest",
      format: "",
    },
    operationResponseType: "UpdateWorkflowResponse",
  },
  "WorkflowAutomationApi.V2.ListWorkflowInstances": {
    workflowId: {
      type: "string",
      format: "",
    },
    pageSize: {
      type: "number",
      format: "int64",
    },
    pageNumber: {
      type: "number",
      format: "int64",
    },
    operationResponseType: "WorkflowListInstancesResponse",
  },
  "WorkflowAutomationApi.V2.CreateWorkflowInstance": {
    workflowId: {
      type: "string",
      format: "",
    },
    body: {
      type: "WorkflowInstanceCreateRequest",
      format: "",
    },
    operationResponseType: "WorkflowInstanceCreateResponse",
  },
  "WorkflowAutomationApi.V2.GetWorkflowInstance": {
    workflowId: {
      type: "string",
      format: "",
    },
    instanceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "WorklflowGetInstanceResponse",
  },
  "WorkflowAutomationApi.V2.CancelWorkflowInstance": {
    workflowId: {
      type: "string",
      format: "",
    },
    instanceId: {
      type: "string",
      format: "",
    },
    operationResponseType: "WorklflowCancelInstanceResponse",
  },
};
