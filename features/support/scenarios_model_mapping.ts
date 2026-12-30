export const ScenariosModelMappings: {[key: string]: {[key: string]: any}} = {
    "v1.GetIPRanges": {
        "operationResponseType": "IPRanges",
    },
    "v1.ListAPIKeys": {
        "operationResponseType": "ApiKeyListResponse",
    },
    "v1.CreateAPIKey": {
        "body": {
            "type": "ApiKey",
            "format": "",
            },
        "operationResponseType": "ApiKeyResponse",
    },
    "v1.GetAPIKey": {
        "key": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApiKeyResponse",
    },
    "v1.UpdateAPIKey": {
        "key": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApiKey",
            "format": "",
            },
        "operationResponseType": "ApiKeyResponse",
    },
    "v1.DeleteAPIKey": {
        "key": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApiKeyResponse",
    },
    "v1.ListApplicationKeys": {
        "operationResponseType": "ApplicationKeyListResponse",
    },
    "v1.CreateApplicationKey": {
        "body": {
            "type": "ApplicationKey",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v1.GetApplicationKey": {
        "key": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v1.UpdateApplicationKey": {
        "key": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationKey",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v1.DeleteApplicationKey": {
        "key": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v1.SubmitServiceCheck": {
        "body": {
            "type": "Array<ServiceCheck>",
            "format": "",
            },
        "operationResponseType": "IntakePayloadAccepted",
    },
    "v1.ListDashboards": {
        "filterShared": {
            "type": "boolean",
            "format": "",
            },
        "filterDeleted": {
            "type": "boolean",
            "format": "",
            },
        "count": {
            "type": "number",
            "format": "int64",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "DashboardSummary",
    },
    "v1.CreateDashboard": {
        "body": {
            "type": "Dashboard",
            "format": "",
            },
        "operationResponseType": "Dashboard",
    },
    "v1.DeleteDashboards": {
        "body": {
            "type": "DashboardBulkDeleteRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.RestoreDashboards": {
        "body": {
            "type": "DashboardRestoreRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.CreatePublicDashboard": {
        "body": {
            "type": "SharedDashboard",
            "format": "",
            },
        "operationResponseType": "SharedDashboard",
    },
    "v1.GetPublicDashboard": {
        "token": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SharedDashboard",
    },
    "v1.UpdatePublicDashboard": {
        "token": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SharedDashboardUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SharedDashboard",
    },
    "v1.DeletePublicDashboard": {
        "token": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeleteSharedDashboardResponse",
    },
    "v1.GetPublicDashboardInvitations": {
        "token": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SharedDashboardInvites",
    },
    "v1.SendPublicDashboardInvitation": {
        "token": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SharedDashboardInvites",
            "format": "",
            },
        "operationResponseType": "SharedDashboardInvites",
    },
    "v1.DeletePublicDashboardInvitation": {
        "token": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SharedDashboardInvites",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.GetDashboard": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Dashboard",
    },
    "v1.UpdateDashboard": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "Dashboard",
            "format": "",
            },
        "operationResponseType": "Dashboard",
    },
    "v1.DeleteDashboard": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DashboardDeleteResponse",
    },
    "v1.ListDashboardLists": {
        "operationResponseType": "DashboardListListResponse",
    },
    "v1.CreateDashboardList": {
        "body": {
            "type": "DashboardList",
            "format": "",
            },
        "operationResponseType": "DashboardList",
    },
    "v1.GetDashboardList": {
        "listId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "DashboardList",
    },
    "v1.UpdateDashboardList": {
        "listId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "DashboardList",
            "format": "",
            },
        "operationResponseType": "DashboardList",
    },
    "v1.DeleteDashboardList": {
        "listId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "DashboardListDeleteResponse",
    },
    "v1.SubmitDistributionPoints": {
        "contentEncoding": {
            "type": "DistributionPointsContentEncoding",
            "format": "",
            },
        "body": {
            "type": "DistributionPointsPayload",
            "format": "",
            },
        "operationResponseType": "IntakePayloadAccepted",
    },
    "v1.ListActiveMetrics": {
        "from": {
            "type": "number",
            "format": "int64",
            },
        "host": {
            "type": "string",
            "format": "",
            },
        "tagFilter": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricsListResponse",
    },
    "v1.GetMetricMetadata": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricMetadata",
    },
    "v1.UpdateMetricMetadata": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricMetadata",
            "format": "",
            },
        "operationResponseType": "MetricMetadata",
    },
    "v1.QueryMetrics": {
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricsQueryResponse",
    },
    "v1.ListMetrics": {
        "q": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricSearchResponse",
    },
    "v1.SubmitMetrics": {
        "contentEncoding": {
            "type": "MetricContentEncoding",
            "format": "",
            },
        "body": {
            "type": "MetricsPayload",
            "format": "",
            },
        "operationResponseType": "IntakePayloadAccepted",
    },
    "v1.ListDowntimes": {
        "currentOnly": {
            "type": "boolean",
            "format": "",
            },
        "withCreator": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "Array<Downtime>",
    },
    "v1.CreateDowntime": {
        "body": {
            "type": "Downtime",
            "format": "",
            },
        "operationResponseType": "Downtime",
    },
    "v1.CancelDowntimesByScope": {
        "body": {
            "type": "CancelDowntimesByScopeRequest",
            "format": "",
            },
        "operationResponseType": "CanceledDowntimesIds",
    },
    "v1.GetDowntime": {
        "downtimeId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "Downtime",
    },
    "v1.UpdateDowntime": {
        "downtimeId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "Downtime",
            "format": "",
            },
        "operationResponseType": "Downtime",
    },
    "v1.CancelDowntime": {
        "downtimeId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v1.ListMonitorDowntimes": {
        "monitorId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "Array<Downtime>",
    },
    "v1.ListEvents": {
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "priority": {
            "type": "EventPriority",
            "format": "",
            },
        "sources": {
            "type": "string",
            "format": "",
            },
        "tags": {
            "type": "string",
            "format": "",
            },
        "unaggregated": {
            "type": "boolean",
            "format": "",
            },
        "excludeAggregate": {
            "type": "boolean",
            "format": "",
            },
        "page": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "EventListResponse",
    },
    "v1.CreateEvent": {
        "body": {
            "type": "EventCreateRequest",
            "format": "",
            },
        "operationResponseType": "EventCreateResponse",
    },
    "v1.GetEvent": {
        "eventId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "EventResponse",
    },
    "v1.GetGraphSnapshot": {
        "metricQuery": {
            "type": "string",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "eventQuery": {
            "type": "string",
            "format": "",
            },
        "graphDef": {
            "type": "string",
            "format": "",
            },
        "title": {
            "type": "string",
            "format": "",
            },
        "height": {
            "type": "number",
            "format": "int64",
            },
        "width": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GraphSnapshot",
    },
    "v1.MuteHost": {
        "hostName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "HostMuteSettings",
            "format": "",
            },
        "operationResponseType": "HostMuteResponse",
    },
    "v1.UnmuteHost": {
        "hostName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HostMuteResponse",
    },
    "v1.ListHosts": {
        "filter": {
            "type": "string",
            "format": "",
            },
        "sortField": {
            "type": "string",
            "format": "",
            },
        "sortDir": {
            "type": "string",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "count": {
            "type": "number",
            "format": "int64",
            },
        "from": {
            "type": "number",
            "format": "int64",
            },
        "includeMutedHostsData": {
            "type": "boolean",
            "format": "",
            },
        "includeHostsMetadata": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "HostListResponse",
    },
    "v1.GetHostTotals": {
        "from": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "HostTotals",
    },
    "v1.ListAWSAccounts": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "roleName": {
            "type": "string",
            "format": "",
            },
        "accessKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSAccountListResponse",
    },
    "v1.UpdateAWSAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "roleName": {
            "type": "string",
            "format": "",
            },
        "accessKeyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AWSAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.CreateAWSAccount": {
        "body": {
            "type": "AWSAccount",
            "format": "",
            },
        "operationResponseType": "AWSAccountCreateResponse",
    },
    "v1.DeleteAWSAccount": {
        "body": {
            "type": "AWSAccountDeleteRequest",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.ListAvailableAWSNamespaces": {
        "operationResponseType": "Array<string>",
    },
    "v1.ListAWSEventBridgeSources": {
        "operationResponseType": "AWSEventBridgeListResponse",
    },
    "v1.CreateAWSEventBridgeSource": {
        "body": {
            "type": "AWSEventBridgeCreateRequest",
            "format": "",
            },
        "operationResponseType": "AWSEventBridgeCreateResponse",
    },
    "v1.DeleteAWSEventBridgeSource": {
        "body": {
            "type": "AWSEventBridgeDeleteRequest",
            "format": "",
            },
        "operationResponseType": "AWSEventBridgeDeleteResponse",
    },
    "v1.ListAWSTagFilters": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSTagFilterListResponse",
    },
    "v1.CreateAWSTagFilter": {
        "body": {
            "type": "AWSTagFilterCreateRequest",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.DeleteAWSTagFilter": {
        "body": {
            "type": "AWSTagFilterDeleteRequest",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.CreateNewAWSExternalID": {
        "body": {
            "type": "AWSAccount",
            "format": "",
            },
        "operationResponseType": "AWSAccountCreateResponse",
    },
    "v1.ListAWSLogsIntegrations": {
        "operationResponseType": "Array<AWSLogsListResponse>",
    },
    "v1.CreateAWSLambdaARN": {
        "body": {
            "type": "AWSAccountAndLambdaRequest",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.DeleteAWSLambdaARN": {
        "body": {
            "type": "AWSAccountAndLambdaRequest",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.CheckAWSLogsLambdaAsync": {
        "body": {
            "type": "AWSAccountAndLambdaRequest",
            "format": "",
            },
        "operationResponseType": "AWSLogsAsyncResponse",
    },
    "v1.ListAWSLogsServices": {
        "operationResponseType": "Array<AWSLogsListServicesResponse>",
    },
    "v1.EnableAWSLogServices": {
        "body": {
            "type": "AWSLogsServicesRequest",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.CheckAWSLogsServicesAsync": {
        "body": {
            "type": "AWSLogsServicesRequest",
            "format": "",
            },
        "operationResponseType": "AWSLogsAsyncResponse",
    },
    "v1.ListAzureIntegration": {
        "operationResponseType": "Array<AzureAccount>",
    },
    "v1.UpdateAzureIntegration": {
        "body": {
            "type": "AzureAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.CreateAzureIntegration": {
        "body": {
            "type": "AzureAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.DeleteAzureIntegration": {
        "body": {
            "type": "AzureAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.UpdateAzureHostFilters": {
        "body": {
            "type": "AzureAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.ListGCPIntegration": {
        "operationResponseType": "Array<GCPAccount>",
    },
    "v1.UpdateGCPIntegration": {
        "body": {
            "type": "GCPAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.CreateGCPIntegration": {
        "body": {
            "type": "GCPAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.DeleteGCPIntegration": {
        "body": {
            "type": "GCPAccount",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.CreatePagerDutyIntegrationService": {
        "body": {
            "type": "PagerDutyService",
            "format": "",
            },
        "operationResponseType": "PagerDutyServiceName",
    },
    "v1.GetPagerDutyIntegrationService": {
        "serviceName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PagerDutyServiceName",
    },
    "v1.UpdatePagerDutyIntegrationService": {
        "serviceName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PagerDutyServiceKey",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.DeletePagerDutyIntegrationService": {
        "serviceName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.GetSlackIntegrationChannels": {
        "accountName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Array<SlackIntegrationChannel>",
    },
    "v1.CreateSlackIntegrationChannel": {
        "accountName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SlackIntegrationChannel",
            "format": "",
            },
        "operationResponseType": "SlackIntegrationChannel",
    },
    "v1.GetSlackIntegrationChannel": {
        "accountName": {
            "type": "string",
            "format": "",
            },
        "channelName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SlackIntegrationChannel",
    },
    "v1.RemoveSlackIntegrationChannel": {
        "accountName": {
            "type": "string",
            "format": "",
            },
        "channelName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.UpdateSlackIntegrationChannel": {
        "accountName": {
            "type": "string",
            "format": "",
            },
        "channelName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SlackIntegrationChannel",
            "format": "",
            },
        "operationResponseType": "SlackIntegrationChannel",
    },
    "v1.CreateWebhooksIntegrationCustomVariable": {
        "body": {
            "type": "WebhooksIntegrationCustomVariable",
            "format": "",
            },
        "operationResponseType": "WebhooksIntegrationCustomVariableResponse",
    },
    "v1.GetWebhooksIntegrationCustomVariable": {
        "customVariableName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WebhooksIntegrationCustomVariableResponse",
    },
    "v1.UpdateWebhooksIntegrationCustomVariable": {
        "customVariableName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "WebhooksIntegrationCustomVariableUpdateRequest",
            "format": "",
            },
        "operationResponseType": "WebhooksIntegrationCustomVariableResponse",
    },
    "v1.DeleteWebhooksIntegrationCustomVariable": {
        "customVariableName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.CreateWebhooksIntegration": {
        "body": {
            "type": "WebhooksIntegration",
            "format": "",
            },
        "operationResponseType": "WebhooksIntegration",
    },
    "v1.GetWebhooksIntegration": {
        "webhookName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WebhooksIntegration",
    },
    "v1.UpdateWebhooksIntegration": {
        "webhookName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "WebhooksIntegrationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "WebhooksIntegration",
    },
    "v1.DeleteWebhooksIntegration": {
        "webhookName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.ListLogs": {
        "body": {
            "type": "LogsListRequest",
            "format": "",
            },
        "operationResponseType": "LogsListResponse",
    },
    "v1.SubmitLog": {
        "contentEncoding": {
            "type": "ContentEncoding",
            "format": "",
            },
        "ddtags": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "Array<HTTPLogItem>",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.GetLogsIndexOrder": {
        "operationResponseType": "LogsIndexesOrder",
    },
    "v1.UpdateLogsIndexOrder": {
        "body": {
            "type": "LogsIndexesOrder",
            "format": "",
            },
        "operationResponseType": "LogsIndexesOrder",
    },
    "v1.ListLogIndexes": {
        "operationResponseType": "LogsIndexListResponse",
    },
    "v1.CreateLogsIndex": {
        "body": {
            "type": "LogsIndex",
            "format": "",
            },
        "operationResponseType": "LogsIndex",
    },
    "v1.GetLogsIndex": {
        "name": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LogsIndex",
    },
    "v1.UpdateLogsIndex": {
        "name": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LogsIndexUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LogsIndex",
    },
    "v1.DeleteLogsIndex": {
        "name": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.GetLogsPipelineOrder": {
        "operationResponseType": "LogsPipelinesOrder",
    },
    "v1.UpdateLogsPipelineOrder": {
        "body": {
            "type": "LogsPipelinesOrder",
            "format": "",
            },
        "operationResponseType": "LogsPipelinesOrder",
    },
    "v1.ListLogsPipelines": {
        "operationResponseType": "Array<LogsPipeline>",
    },
    "v1.CreateLogsPipeline": {
        "body": {
            "type": "LogsPipeline",
            "format": "",
            },
        "operationResponseType": "LogsPipeline",
    },
    "v1.GetLogsPipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LogsPipeline",
    },
    "v1.UpdateLogsPipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LogsPipeline",
            "format": "",
            },
        "operationResponseType": "LogsPipeline",
    },
    "v1.DeleteLogsPipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.ListMonitors": {
        "groupStates": {
            "type": "string",
            "format": "",
            },
        "name": {
            "type": "string",
            "format": "",
            },
        "tags": {
            "type": "string",
            "format": "",
            },
        "monitorTags": {
            "type": "string",
            "format": "",
            },
        "withDowntimes": {
            "type": "boolean",
            "format": "",
            },
        "idOffset": {
            "type": "number",
            "format": "int64",
            },
        "page": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "Array<Monitor>",
    },
    "v1.CreateMonitor": {
        "body": {
            "type": "Monitor",
            "format": "",
            },
        "operationResponseType": "Monitor",
    },
    "v1.CheckCanDeleteMonitor": {
        "monitorIds": {
            "type": "Array<number>",
            "format": "",
            },
        "operationResponseType": "CheckCanDeleteMonitorResponse",
    },
    "v1.SearchMonitorGroups": {
        "query": {
            "type": "string",
            "format": "",
            },
        "page": {
            "type": "number",
            "format": "int64",
            },
        "perPage": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MonitorGroupSearchResponse",
    },
    "v1.SearchMonitors": {
        "query": {
            "type": "string",
            "format": "",
            },
        "page": {
            "type": "number",
            "format": "int64",
            },
        "perPage": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MonitorSearchResponse",
    },
    "v1.ValidateMonitor": {
        "body": {
            "type": "Monitor",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.GetMonitor": {
        "monitorId": {
            "type": "number",
            "format": "int64",
            },
        "groupStates": {
            "type": "string",
            "format": "",
            },
        "withDowntimes": {
            "type": "boolean",
            "format": "",
            },
        "withAssets": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "Monitor",
    },
    "v1.UpdateMonitor": {
        "monitorId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "MonitorUpdateRequest",
            "format": "",
            },
        "operationResponseType": "Monitor",
    },
    "v1.DeleteMonitor": {
        "monitorId": {
            "type": "number",
            "format": "int64",
            },
        "force": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeletedMonitor",
    },
    "v1.ValidateExistingMonitor": {
        "monitorId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "Monitor",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v1.ListNotebooks": {
        "authorHandle": {
            "type": "string",
            "format": "",
            },
        "excludeAuthorHandle": {
            "type": "string",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "count": {
            "type": "number",
            "format": "int64",
            },
        "sortField": {
            "type": "string",
            "format": "",
            },
        "sortDir": {
            "type": "string",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "includeCells": {
            "type": "boolean",
            "format": "",
            },
        "isTemplate": {
            "type": "boolean",
            "format": "",
            },
        "type": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "NotebooksResponse",
    },
    "v1.CreateNotebook": {
        "body": {
            "type": "NotebookCreateRequest",
            "format": "",
            },
        "operationResponseType": "NotebookResponse",
    },
    "v1.GetNotebook": {
        "notebookId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "NotebookResponse",
    },
    "v1.UpdateNotebook": {
        "notebookId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "NotebookUpdateRequest",
            "format": "",
            },
        "operationResponseType": "NotebookResponse",
    },
    "v1.DeleteNotebook": {
        "notebookId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v1.ListOrgs": {
        "operationResponseType": "OrganizationListResponse",
    },
    "v1.CreateChildOrg": {
        "body": {
            "type": "OrganizationCreateBody",
            "format": "",
            },
        "operationResponseType": "OrganizationCreateResponse",
    },
    "v1.GetOrg": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OrganizationResponse",
    },
    "v1.UpdateOrg": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "Organization",
            "format": "",
            },
        "operationResponseType": "OrganizationResponse",
    },
    "v1.DowngradeOrg": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OrgDowngradedResponse",
    },
    "v1.UploadIdPForOrg": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "idpFile": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "IdpResponse",
    },
    "v1.AddSecurityMonitoringSignalToIncident": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AddSignalToIncidentRequest",
            "format": "",
            },
        "operationResponseType": "SuccessfulSignalUpdateResponse",
    },
    "v1.EditSecurityMonitoringSignalAssignee": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SignalAssigneeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SuccessfulSignalUpdateResponse",
    },
    "v1.EditSecurityMonitoringSignalState": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SignalStateUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SuccessfulSignalUpdateResponse",
    },
    "v1.ListSLOs": {
        "ids": {
            "type": "string",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "tagsQuery": {
            "type": "string",
            "format": "",
            },
        "metricsQuery": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "isDeleted": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SLOListResponse",
    },
    "v1.CreateSLO": {
        "body": {
            "type": "ServiceLevelObjectiveRequest",
            "format": "",
            },
        "operationResponseType": "SLOListResponse",
    },
    "v1.DeleteSLOTimeframeInBulk": {
        "body": {
            "type": "{ [key: string]: Array<SLOTimeframe>; }",
            "format": "",
            },
        "operationResponseType": "SLOBulkDeleteResponse",
    },
    "v1.CheckCanDeleteSLO": {
        "ids": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CheckCanDeleteSLOResponse",
    },
    "v1.SearchSLO": {
        "query": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "includeFacets": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SearchSLOResponse",
    },
    "v1.GetSLO": {
        "sloId": {
            "type": "string",
            "format": "",
            },
        "withConfiguredAlertIds": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SLOResponse",
    },
    "v1.UpdateSLO": {
        "sloId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ServiceLevelObjective",
            "format": "",
            },
        "operationResponseType": "SLOListResponse",
    },
    "v1.DeleteSLO": {
        "sloId": {
            "type": "string",
            "format": "",
            },
        "force": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SLODeleteResponse",
    },
    "v1.GetSLOCorrections": {
        "sloId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SLOCorrectionListResponse",
    },
    "v1.GetSLOHistory": {
        "sloId": {
            "type": "string",
            "format": "",
            },
        "fromTs": {
            "type": "number",
            "format": "int64",
            },
        "toTs": {
            "type": "number",
            "format": "int64",
            },
        "target": {
            "type": "number",
            "format": "double",
            },
        "applyCorrection": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SLOHistoryResponse",
    },
    "v1.ListSLOCorrection": {
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SLOCorrectionListResponse",
    },
    "v1.CreateSLOCorrection": {
        "body": {
            "type": "SLOCorrectionCreateRequest",
            "format": "",
            },
        "operationResponseType": "SLOCorrectionResponse",
    },
    "v1.GetSLOCorrection": {
        "sloCorrectionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SLOCorrectionResponse",
    },
    "v1.DeleteSLOCorrection": {
        "sloCorrectionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.UpdateSLOCorrection": {
        "sloCorrectionId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SLOCorrectionUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SLOCorrectionResponse",
    },
    "v1.GetSyntheticsCIBatch": {
        "batchId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsBatchDetails",
    },
    "v1.ListLocations": {
        "operationResponseType": "SyntheticsLocations",
    },
    "v1.CreatePrivateLocation": {
        "body": {
            "type": "SyntheticsPrivateLocation",
            "format": "",
            },
        "operationResponseType": "SyntheticsPrivateLocationCreationResponse",
    },
    "v1.GetPrivateLocation": {
        "locationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsPrivateLocation",
    },
    "v1.UpdatePrivateLocation": {
        "locationId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsPrivateLocation",
            "format": "",
            },
        "operationResponseType": "SyntheticsPrivateLocation",
    },
    "v1.DeletePrivateLocation": {
        "locationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.GetSyntheticsDefaultLocations": {
        "operationResponseType": "Array<string>",
    },
    "v1.ListTests": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SyntheticsListTestsResponse",
    },
    "v1.CreateSyntheticsAPITest": {
        "body": {
            "type": "SyntheticsAPITest",
            "format": "",
            },
        "operationResponseType": "SyntheticsAPITest",
    },
    "v1.GetAPITest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsAPITest",
    },
    "v1.UpdateAPITest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsAPITest",
            "format": "",
            },
        "operationResponseType": "SyntheticsAPITest",
    },
    "v1.CreateSyntheticsBrowserTest": {
        "body": {
            "type": "SyntheticsBrowserTest",
            "format": "",
            },
        "operationResponseType": "SyntheticsBrowserTest",
    },
    "v1.GetBrowserTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsBrowserTest",
    },
    "v1.UpdateBrowserTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsBrowserTest",
            "format": "",
            },
        "operationResponseType": "SyntheticsBrowserTest",
    },
    "v1.GetBrowserTestLatestResults": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "fromTs": {
            "type": "number",
            "format": "int64",
            },
        "toTs": {
            "type": "number",
            "format": "int64",
            },
        "probeDc": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "SyntheticsGetBrowserTestLatestResultsResponse",
    },
    "v1.GetBrowserTestResult": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "resultId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsBrowserTestResultFull",
    },
    "v1.DeleteTests": {
        "body": {
            "type": "SyntheticsDeleteTestsPayload",
            "format": "",
            },
        "operationResponseType": "SyntheticsDeleteTestsResponse",
    },
    "v1.CreateSyntheticsMobileTest": {
        "body": {
            "type": "SyntheticsMobileTest",
            "format": "",
            },
        "operationResponseType": "SyntheticsMobileTest",
    },
    "v1.GetMobileTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsMobileTest",
    },
    "v1.UpdateMobileTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsMobileTest",
            "format": "",
            },
        "operationResponseType": "SyntheticsMobileTest",
    },
    "v1.SearchTests": {
        "text": {
            "type": "string",
            "format": "",
            },
        "includeFullConfig": {
            "type": "boolean",
            "format": "",
            },
        "facetsOnly": {
            "type": "boolean",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "count": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsListTestsResponse",
    },
    "v1.TriggerTests": {
        "body": {
            "type": "SyntheticsTriggerBody",
            "format": "",
            },
        "operationResponseType": "SyntheticsTriggerCITestsResponse",
    },
    "v1.TriggerCITests": {
        "body": {
            "type": "SyntheticsCITestBody",
            "format": "",
            },
        "operationResponseType": "SyntheticsTriggerCITestsResponse",
    },
    "v1.FetchUptimes": {
        "body": {
            "type": "SyntheticsFetchUptimesPayload",
            "format": "",
            },
        "operationResponseType": "Array<SyntheticsTestUptime>",
    },
    "v1.GetTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestDetailsWithoutSteps",
    },
    "v1.PatchTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsPatchTestBody",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestDetails",
    },
    "v1.GetAPITestLatestResults": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "fromTs": {
            "type": "number",
            "format": "int64",
            },
        "toTs": {
            "type": "number",
            "format": "int64",
            },
        "probeDc": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "SyntheticsGetAPITestLatestResultsResponse",
    },
    "v1.GetAPITestResult": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "resultId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsAPITestResultFull",
    },
    "v1.UpdateTestPauseStatus": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsUpdateTestPauseStatusPayload",
            "format": "",
            },
        "operationResponseType": "boolean",
    },
    "v1.ListGlobalVariables": {
        "operationResponseType": "SyntheticsListGlobalVariablesResponse",
    },
    "v1.CreateGlobalVariable": {
        "body": {
            "type": "SyntheticsGlobalVariableRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsGlobalVariable",
    },
    "v1.GetGlobalVariable": {
        "variableId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsGlobalVariable",
    },
    "v1.EditGlobalVariable": {
        "variableId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsGlobalVariableRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsGlobalVariable",
    },
    "v1.DeleteGlobalVariable": {
        "variableId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.ListHostTags": {
        "source": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TagToHosts",
    },
    "v1.GetHostTags": {
        "hostName": {
            "type": "string",
            "format": "",
            },
        "source": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HostTags",
    },
    "v1.UpdateHostTags": {
        "hostName": {
            "type": "string",
            "format": "",
            },
        "source": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "HostTags",
            "format": "",
            },
        "operationResponseType": "HostTags",
    },
    "v1.CreateHostTags": {
        "hostName": {
            "type": "string",
            "format": "",
            },
        "source": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "HostTags",
            "format": "",
            },
        "operationResponseType": "HostTags",
    },
    "v1.DeleteHostTags": {
        "hostName": {
            "type": "string",
            "format": "",
            },
        "source": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v1.GetUsageBillableSummary": {
        "month": {
            "type": "Date",
            "format": "date-time",
            },
        "includeConnectedAccounts": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "UsageBillableSummaryResponse",
    },
    "v1.GetHourlyUsageAttribution": {
        "startHr": {
            "type": "Date",
            "format": "date-time",
            },
        "endHr": {
            "type": "Date",
            "format": "date-time",
            },
        "usageType": {
            "type": "HourlyUsageAttributionUsageType",
            "format": "",
            },
        "nextRecordId": {
            "type": "string",
            "format": "",
            },
        "tagBreakdownKeys": {
            "type": "string",
            "format": "",
            },
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "HourlyUsageAttributionResponse",
    },
    "v1.GetUsageLogsByIndex": {
        "startHr": {
            "type": "Date",
            "format": "date-time",
            },
        "endHr": {
            "type": "Date",
            "format": "date-time",
            },
        "indexName": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "UsageLogsByIndexResponse",
    },
    "v1.GetMonthlyUsageAttribution": {
        "startMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "endMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "fields": {
            "type": "MonthlyUsageAttributionSupportedMetrics",
            "format": "",
            },
        "sortDirection": {
            "type": "UsageSortDirection",
            "format": "",
            },
        "sortName": {
            "type": "MonthlyUsageAttributionSupportedMetrics",
            "format": "",
            },
        "tagBreakdownKeys": {
            "type": "string",
            "format": "",
            },
        "nextRecordId": {
            "type": "string",
            "format": "",
            },
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "MonthlyUsageAttributionResponse",
    },
    "v1.GetUsageSummary": {
        "startMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "endMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "includeOrgDetails": {
            "type": "boolean",
            "format": "",
            },
        "includeConnectedAccounts": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "UsageSummaryResponse",
    },
    "v1.GetUsageTopAvgMetrics": {
        "month": {
            "type": "Date",
            "format": "date-time",
            },
        "day": {
            "type": "Date",
            "format": "date-time",
            },
        "names": {
            "type": "Array<string>",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "nextRecordId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UsageTopAvgMetricsResponse",
    },
    "v1.ListUsers": {
        "operationResponseType": "UserListResponse",
    },
    "v1.CreateUser": {
        "body": {
            "type": "User",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v1.GetUser": {
        "userHandle": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v1.UpdateUser": {
        "userHandle": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "User",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v1.DisableUser": {
        "userHandle": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserDisableResponse",
    },
    "v1.Validate": {
        "operationResponseType": "AuthenticationValidationResponse",
    },
    "v2.ListFleetAgentTracers": {
        "agentKey": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sortAttribute": {
            "type": "string",
            "format": "",
            },
        "sortDescending": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "FleetTracersResponse",
    },
    "v2.CreateFleetSchedule": {
        "body": {
            "type": "FleetScheduleCreateRequest",
            "format": "",
            },
        "operationResponseType": "FleetScheduleResponse",
    },
    "v2.DeleteFleetSchedule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateFleetSchedule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "FleetSchedulePatchRequest",
            "format": "",
            },
        "operationResponseType": "FleetScheduleResponse",
    },
    "v2.TriggerFleetSchedule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetDeploymentResponse",
    },
    "v2.ListFleetTracers": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sortAttribute": {
            "type": "string",
            "format": "",
            },
        "sortDescending": {
            "type": "boolean",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetTracersResponse",
    },
    "v2.ListFleetAccessScopesV2": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "FleetAccessScopesResponse",
    },
    "v2.CreateFleetAccessScopeV2": {
        "body": {
            "type": "FleetAccessScopeCreateRequest",
            "format": "",
            },
        "operationResponseType": "FleetAccessScopeResponse",
    },
    "v2.GetFleetAccessScopeV2": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "FleetAccessScopeResponse",
    },
    "v2.DeleteFleetAccessScopeV2": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateFleetAccessScopeV2": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "FleetAccessScopeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "FleetAccessScopeResponse",
    },
    "v2.ListFleetAgentVersionsV2": {
        "operationResponseType": "FleetAgentVersionsV2Response",
    },
    "v2.ListFleetAgentsV2": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "tags": {
            "type": "string",
            "format": "",
            },
        "sortAttribute": {
            "type": "string",
            "format": "",
            },
        "sortDescending": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "FleetAgentsV2Response",
    },
    "v2.GetFleetAgentDetailV2": {
        "agentKey": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetAgentDetailV2Response",
    },
    "v2.ListFleetConfigPoliciesV2": {
        "operationResponseType": "FleetConfigPoliciesV2Response",
    },
    "v2.CreateFleetConfigPolicyV2": {
        "body": {
            "type": "FleetConfigPolicyV2CreateRequest",
            "format": "",
            },
        "operationResponseType": "FleetConfigPolicyV2WriteResponse",
    },
    "v2.GetFleetConfigPolicyV2": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetConfigPolicyV2Response",
    },
    "v2.UpdateFleetConfigPolicyV2": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "FleetConfigPolicyV2UpdateRequest",
            "format": "",
            },
        "operationResponseType": "FleetConfigPolicyV2WriteResponse",
    },
    "v2.DeleteFleetConfigPolicyV2": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListFleetDeploymentsV2": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "ascending": {
            "type": "boolean",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetDeploymentsV2Response",
    },
    "v2.CreateFleetDeploymentConfigureV2": {
        "body": {
            "type": "FleetDeploymentConfigureV2CreateRequest",
            "format": "",
            },
        "operationResponseType": "FleetDeploymentConfigureV2DryRunResponse",
    },
    "v2.CreateFleetDeploymentUpgradeV2": {
        "body": {
            "type": "FleetDeploymentPackageUpgradeV2CreateRequest",
            "format": "",
            },
        "operationResponseType": "FleetDeploymentV2CreateResponse",
    },
    "v2.GetFleetDeploymentV2": {
        "deploymentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetDeploymentV2DetailResponse",
    },
    "v2.CancelFleetDeploymentV2": {
        "deploymentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetDeploymentV2CancelResponse",
    },
    "v2.ListFleetSchedulesV2": {
        "operationResponseType": "FleetSchedulesV2Response",
    },
    "v2.GetFleetScheduleV2": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FleetScheduleV2Response",
    },
    "v2.ListDatastores": {
        "operationResponseType": "DatastoreArray",
    },
    "v2.CreateDatastore": {
        "body": {
            "type": "CreateAppsDatastoreRequest",
            "format": "",
            },
        "operationResponseType": "CreateAppsDatastoreResponse",
    },
    "v2.GetDatastore": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Datastore",
    },
    "v2.DeleteDatastore": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateDatastore": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateAppsDatastoreRequest",
            "format": "",
            },
        "operationResponseType": "Datastore",
    },
    "v2.ListDatastoreItems": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "itemKey": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ItemApiPayloadArray",
    },
    "v2.DeleteDatastoreItem": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DeleteAppsDatastoreItemRequest",
            "format": "",
            },
        "operationResponseType": "DeleteAppsDatastoreItemResponse",
    },
    "v2.UpdateDatastoreItem": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateAppsDatastoreItemRequest",
            "format": "",
            },
        "operationResponseType": "ItemApiPayload",
    },
    "v2.BulkWriteDatastoreItems": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "BulkPutAppsDatastoreItemsRequest",
            "format": "",
            },
        "operationResponseType": "PutAppsDatastoreItemResponseArray",
    },
    "v2.BulkDeleteDatastoreItems": {
        "datastoreId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "BulkDeleteAppsDatastoreItemsRequest",
            "format": "",
            },
        "operationResponseType": "DeleteAppsDatastoreItemResponseArray",
    },
    "v2.ListAppKeyRegistrations": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListAppKeyRegistrationsResponse",
    },
    "v2.GetAppKeyRegistration": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetAppKeyRegistrationResponse",
    },
    "v2.RegisterAppKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RegisterAppKeyResponse",
    },
    "v2.UnregisterAppKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateActionConnection": {
        "body": {
            "type": "CreateActionConnectionRequest",
            "format": "",
            },
        "operationResponseType": "CreateActionConnectionResponse",
    },
    "v2.GetActionConnection": {
        "connectionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetActionConnectionResponse",
    },
    "v2.DeleteActionConnection": {
        "connectionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateActionConnection": {
        "connectionId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateActionConnectionRequest",
            "format": "",
            },
        "operationResponseType": "UpdateActionConnectionResponse",
    },
    "v2.ListExecutionPolicies": {
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "pageNumber": {
            "type": "number",
            "format": "int32",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterIds": {
            "type": "Array<string>",
            "format": "",
            },
        "filterIntegration": {
            "type": "Array<ExecutionPolicyIntegration>",
            "format": "",
            },
        "filterEffects": {
            "type": "Array<ExecutionPolicyEffect>",
            "format": "",
            },
        "filterCreatorIds": {
            "type": "Array<string>",
            "format": "",
            },
        "sort": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "ExecutionPolicyListResponse",
    },
    "v2.CreateExecutionPolicy": {
        "body": {
            "type": "ExecutionPolicyCreateRequest",
            "format": "",
            },
        "operationResponseType": "ExecutionPolicyResponse",
    },
    "v2.GetExecutionPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExecutionPolicyResponse",
    },
    "v2.UpdateExecutionPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ExecutionPolicyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ExecutionPolicyResponse",
    },
    "v2.DeleteExecutionPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAgentHealthHostIssues": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "agentType": {
            "type": "AgentHealthAgentType",
            "format": "",
            },
        "operationResponseType": "AgentHealthHostIssuesResponse",
    },
    "v2.ListAgentHealthIssues": {
        "countBy": {
            "type": "AgentHealthIssuesCountBy",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "filterSeverity": {
            "type": "string",
            "format": "",
            },
        "filterCategory": {
            "type": "string",
            "format": "",
            },
        "filterIssueType": {
            "type": "string",
            "format": "",
            },
        "filterResourceKind": {
            "type": "string",
            "format": "",
            },
        "filterResourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AgentHealthIssuesResponse",
    },
    "v2.GetAgentHealthIssue": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AgentHealthIssueResponse",
    },
    "v2.ListAwsScanOptions": {
        "operationResponseType": "AwsScanOptionsListResponse",
    },
    "v2.CreateAwsScanOptions": {
        "body": {
            "type": "AwsScanOptionsCreateRequest",
            "format": "",
            },
        "operationResponseType": "AwsScanOptionsResponse",
    },
    "v2.GetAwsScanOptions": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AwsScanOptionsResponse",
    },
    "v2.DeleteAwsScanOptions": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAwsScanOptions": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AwsScanOptionsUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAzureScanOptions": {
        "operationResponseType": "AzureScanOptionsArray",
    },
    "v2.CreateAzureScanOptions": {
        "body": {
            "type": "AzureScanOptions",
            "format": "",
            },
        "operationResponseType": "AzureScanOptions",
    },
    "v2.GetAzureScanOptions": {
        "subscriptionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AzureScanOptions",
    },
    "v2.DeleteAzureScanOptions": {
        "subscriptionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAzureScanOptions": {
        "subscriptionId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AzureScanOptionsInputUpdate",
            "format": "",
            },
        "operationResponseType": "AzureScanOptions",
    },
    "v2.ListGcpScanOptions": {
        "operationResponseType": "GcpScanOptionsArray",
    },
    "v2.CreateGcpScanOptions": {
        "body": {
            "type": "GcpScanOptions",
            "format": "",
            },
        "operationResponseType": "GcpScanOptions",
    },
    "v2.GetGcpScanOptions": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GcpScanOptions",
    },
    "v2.DeleteGcpScanOptions": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateGcpScanOptions": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GcpScanOptionsInputUpdate",
            "format": "",
            },
        "operationResponseType": "GcpScanOptions",
    },
    "v2.ListAwsOnDemandTasks": {
        "operationResponseType": "AwsOnDemandListResponse",
    },
    "v2.CreateAwsOnDemandTask": {
        "body": {
            "type": "AwsOnDemandCreateRequest",
            "format": "",
            },
        "operationResponseType": "AwsOnDemandResponse",
    },
    "v2.GetAwsOnDemandTask": {
        "taskId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AwsOnDemandResponse",
    },
    "v2.EvaluateAIGuardRequest": {
        "body": {
            "type": "AIGuardEvaluateRequest",
            "format": "",
            },
        "operationResponseType": "AIGuardEvaluateResponse",
    },
    "v2.CreateAIImpactUserActivity": {
        "body": {
            "type": "AIImpactUserActivityRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateDORADeployment": {
        "body": {
            "type": "DORADeploymentRequest",
            "format": "",
            },
        "operationResponseType": "DORADeploymentResponse",
    },
    "v2.DeleteDORADeployment": {
        "deploymentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListDORADeployments": {
        "body": {
            "type": "DORAListDeploymentsRequest",
            "format": "",
            },
        "operationResponseType": "DORADeploymentsListResponse",
    },
    "v2.PatchDORADeploymentByVersion": {
        "body": {
            "type": "DORADeploymentPatchByVersionRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetDORADeployment": {
        "deploymentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DORADeploymentFetchResponse",
    },
    "v2.PatchDORADeployment": {
        "deploymentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DORADeploymentPatchRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateDORAFailure": {
        "body": {
            "type": "DORAFailureRequest",
            "format": "",
            },
        "operationResponseType": "DORAFailureResponse",
    },
    "v2.DeleteDORAFailure": {
        "failureId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListDORAFailures": {
        "body": {
            "type": "DORAListFailuresRequest",
            "format": "",
            },
        "operationResponseType": "DORAFailuresListResponse",
    },
    "v2.GetDORAFailure": {
        "failureId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DORAFailureFetchResponse",
    },
    "v2.CreateDORAIncident": {
        "body": {
            "type": "DORAFailureRequest",
            "format": "",
            },
        "operationResponseType": "DORAFailureResponse",
    },
    "v2.ListAnnotations": {
        "pageId": {
            "type": "string",
            "format": "",
            },
        "startTime": {
            "type": "number",
            "format": "int64",
            },
        "endTime": {
            "type": "number",
            "format": "int64",
            },
        "widgetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AnnotationsResponse",
    },
    "v2.CreateAnnotation": {
        "body": {
            "type": "AnnotationCreateRequest",
            "format": "",
            },
        "operationResponseType": "AnnotationResponse",
    },
    "v2.GetPageAnnotations": {
        "pageId": {
            "type": "string",
            "format": "",
            },
        "startTime": {
            "type": "number",
            "format": "int64",
            },
        "endTime": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "PageAnnotationsResponse",
    },
    "v2.UpdateAnnotation": {
        "annotationId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AnnotationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AnnotationResponse",
    },
    "v2.DeleteAnnotation": {
        "annotationId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.AnonymizeUsers": {
        "body": {
            "type": "AnonymizeUsersRequest",
            "format": "",
            },
        "operationResponseType": "AnonymizeUsersResponse",
    },
    "v2.GetCurrentUser": {
        "operationResponseType": "UserResponse",
    },
    "v2.UpdateCurrentUser": {
        "body": {
            "type": "UserUpdateRequest",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v2.SendInvitations": {
        "body": {
            "type": "UserInvitationsRequest",
            "format": "",
            },
        "operationResponseType": "UserInvitationsResponse",
    },
    "v2.GetInvitation": {
        "userInvitationUuid": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserInvitationResponse",
    },
    "v2.ListUsers": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "sortDir": {
            "type": "QuerySortOrder",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UsersResponse",
    },
    "v2.CreateUser": {
        "body": {
            "type": "UserCreateRequest",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v2.GetUser": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v2.DisableUser": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateUser": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UserUpdateRequest",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v2.GetUserIdentityProviders": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserOverrideIdentityProvidersResponse",
    },
    "v2.DeleteUserInvitations": {
        "userId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListUserOrganizations": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v2.ListUserPermissions": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PermissionsResponse",
    },
    "v2.UpdateUserIdentityProviders": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateUserIdentityProvidersRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAPIKeys": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "APIKeysSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtStart": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtEnd": {
            "type": "string",
            "format": "",
            },
        "filterModifiedAtStart": {
            "type": "string",
            "format": "",
            },
        "filterModifiedAtEnd": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "filterRemoteConfigReadEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterCategory": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "APIKeysResponse",
    },
    "v2.CreateAPIKey": {
        "body": {
            "type": "APIKeyCreateRequest",
            "format": "",
            },
        "operationResponseType": "APIKeyResponse",
    },
    "v2.GetAPIKey": {
        "apiKeyId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "APIKeyResponse",
    },
    "v2.DeleteAPIKey": {
        "apiKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAPIKey": {
        "apiKeyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "APIKeyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "APIKeyResponse",
    },
    "v2.ListApplicationKeys": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "ApplicationKeysSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtStart": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtEnd": {
            "type": "string",
            "format": "",
            },
        "filterOwnedBy": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListApplicationKeysResponse",
    },
    "v2.GetApplicationKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v2.DeleteApplicationKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateApplicationKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationKeyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v2.ListCurrentUserApplicationKeys": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "ApplicationKeysSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtStart": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtEnd": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListApplicationKeysResponse",
    },
    "v2.CreateCurrentUserApplicationKey": {
        "body": {
            "type": "ApplicationKeyCreateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v2.GetCurrentUserApplicationKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v2.DeleteCurrentUserApplicationKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCurrentUserApplicationKey": {
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationKeyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v2.ListPersonalAccessTokens": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "PersonalAccessTokensSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterOwnedBy": {
            "type": "Array<string>",
            "format": "",
            },
        "filterLeaked": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "Array<PersonalAccessTokensIncludeQueryParameterItem>",
            "format": "",
            },
        "operationResponseType": "ListPersonalAccessTokensResponse",
    },
    "v2.CreatePersonalAccessToken": {
        "body": {
            "type": "PersonalAccessTokenCreateRequest",
            "format": "",
            },
        "operationResponseType": "PersonalAccessTokenCreateResponse",
    },
    "v2.GetPersonalAccessToken": {
        "tokenId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<PersonalAccessTokensIncludeQueryParameterItem>",
            "format": "",
            },
        "operationResponseType": "PersonalAccessTokenResponse",
    },
    "v2.RevokePersonalAccessToken": {
        "tokenId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdatePersonalAccessToken": {
        "tokenId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PersonalAccessTokenUpdateRequest",
            "format": "",
            },
        "operationResponseType": "UpdatedPersonalAccessTokenResponse",
    },
    "v2.Validate": {
        "operationResponseType": "ValidateV2Response",
    },
    "v2.ValidateAPIKey": {
        "operationResponseType": "ValidateAPIKeyResponse",
    },
    "v2.ListAPIs": {
        "query": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListAPIsResponse",
    },
    "v2.DeleteOpenAPI": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetOpenAPI": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HttpFile",
    },
    "v2.UpdateOpenAPI": {
        "id": {
            "type": "string",
            "format": "",
            },
        "openapiSpecFile": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "UpdateOpenAPIResponse",
    },
    "v2.CreateOpenAPI": {
        "openapiSpecFile": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "CreateOpenAPIResponse",
    },
    "v2.ListSpansMetrics": {
        "operationResponseType": "SpansMetricsResponse",
    },
    "v2.CreateSpansMetric": {
        "body": {
            "type": "SpansMetricCreateRequest",
            "format": "",
            },
        "operationResponseType": "SpansMetricResponse",
    },
    "v2.GetSpansMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SpansMetricResponse",
    },
    "v2.DeleteSpansMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSpansMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SpansMetricUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SpansMetricResponse",
    },
    "v2.ListApmRetentionFilters": {
        "operationResponseType": "RetentionFiltersResponse",
    },
    "v2.CreateApmRetentionFilter": {
        "body": {
            "type": "RetentionFilterCreateRequest",
            "format": "",
            },
        "operationResponseType": "RetentionFilterCreateResponse",
    },
    "v2.ReorderApmRetentionFilters": {
        "body": {
            "type": "ReorderRetentionFiltersRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetApmRetentionFilter": {
        "filterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RetentionFilterResponse",
    },
    "v2.UpdateApmRetentionFilter": {
        "filterId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RetentionFilterUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RetentionFilterResponse",
    },
    "v2.DeleteApmRetentionFilter": {
        "filterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetServiceList": {
        "filterEnv": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ServiceList",
    },
    "v2.ListApps": {
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "page": {
            "type": "number",
            "format": "int64",
            },
        "filterUserName": {
            "type": "string",
            "format": "",
            },
        "filterUserUuid": {
            "type": "string",
            "format": "uuid",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterDeployed": {
            "type": "boolean",
            "format": "",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterFavorite": {
            "type": "boolean",
            "format": "",
            },
        "filterSelfService": {
            "type": "boolean",
            "format": "",
            },
        "sort": {
            "type": "Array<AppsSortField>",
            "format": "",
            },
        "operationResponseType": "ListAppsResponse",
    },
    "v2.CreateApp": {
        "body": {
            "type": "CreateAppRequest",
            "format": "",
            },
        "operationResponseType": "CreateAppResponse",
    },
    "v2.DeleteApps": {
        "body": {
            "type": "DeleteAppsRequest",
            "format": "",
            },
        "operationResponseType": "DeleteAppsResponse",
    },
    "v2.GetApp": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetAppResponse",
    },
    "v2.DeleteApp": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "DeleteAppResponse",
    },
    "v2.UpdateApp": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateAppRequest",
            "format": "",
            },
        "operationResponseType": "UpdateAppResponse",
    },
    "v2.PublishApp": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "PublishAppResponse",
    },
    "v2.UnpublishApp": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "UnpublishAppResponse",
    },
    "v2.UpdateAppFavorite": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateAppFavoriteRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateProtectionLevel": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateAppProtectionLevelRequest",
            "format": "",
            },
        "operationResponseType": "UpdateAppResponse",
    },
    "v2.CreatePublishRequest": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CreatePublishRequestRequest",
            "format": "",
            },
        "operationResponseType": "PublishAppResponse",
    },
    "v2.RevertApp": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UpdateAppResponse",
    },
    "v2.UpdateAppSelfService": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateAppSelfServiceRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAppTags": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateAppTagsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAppVersionName": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateAppVersionNameRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAppVersions": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "page": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListAppVersionsResponse",
    },
    "v2.GetBlueprint": {
        "blueprintId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GetBlueprintResponse",
    },
    "v2.ListBlueprints": {
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "page": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListBlueprintsResponse",
    },
    "v2.GetBlueprintsByIntegrationId": {
        "integrationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetBlueprintsResponse",
    },
    "v2.GetBlueprintsBySlugs": {
        "slugs": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetBlueprintsResponse",
    },
    "v2.ListTags": {
        "operationResponseType": "AppBuilderListTagsResponse",
    },
    "v2.ListAuditLogs": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "AuditLogsSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "AuditLogsEventsResponse",
    },
    "v2.SearchAuditLogs": {
        "body": {
            "type": "AuditLogsSearchEventsRequest",
            "format": "",
            },
        "operationResponseType": "AuditLogsEventsResponse",
    },
    "v2.ListAuthNMappings": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "AuthNMappingsSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "resourceType": {
            "type": "AuthNMappingResourceType",
            "format": "",
            },
        "operationResponseType": "AuthNMappingsResponse",
    },
    "v2.CreateAuthNMapping": {
        "body": {
            "type": "AuthNMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "AuthNMappingResponse",
    },
    "v2.GetAuthNMapping": {
        "authnMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AuthNMappingResponse",
    },
    "v2.DeleteAuthNMapping": {
        "authnMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAuthNMapping": {
        "authnMappingId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AuthNMappingUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AuthNMappingResponse",
    },
    "v2.ListInvestigations": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterMonitorId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListInvestigationsResponse",
    },
    "v2.TriggerInvestigation": {
        "body": {
            "type": "TriggerInvestigationRequest",
            "format": "",
            },
        "operationResponseType": "TriggerInvestigationResponse",
    },
    "v2.GetInvestigation": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetInvestigationResponse",
    },
    "v2.ListAiGatewayBudgets": {
        "operationResponseType": "AiGatewayBudgetListResponse",
    },
    "v2.CreateAiGatewayBudget": {
        "body": {
            "type": "AiGatewayBudgetCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayBudgetResponse",
    },
    "v2.GetAiGatewayBudget": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AiGatewayBudgetResponse",
    },
    "v2.DeleteAiGatewayBudget": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAiGatewayBudget": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AiGatewayBudgetUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayBudgetResponse",
    },
    "v2.GetAiGatewayBudgetCurrentPeriod": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AiGatewayBudgetPeriodResponse",
    },
    "v2.ListAiGatewayBudgetInstances": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "window": {
            "type": "Date",
            "format": "date-time",
            },
        "splitDim": {
            "type": "Array<string>",
            "format": "",
            },
        "sort": {
            "type": "AiGatewayBudgetInstanceSort",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiGatewayBudgetInstanceListResponse",
    },
    "v2.OverrideAiGatewayBudgetInstanceCapacity": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AiGatewayBudgetInstanceCapacityOverrideRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayBudgetInstanceResponse",
    },
    "v2.ListAiGatewayBudgetInstanceDimensions": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "window": {
            "type": "Date",
            "format": "date-time",
            },
        "splitDim": {
            "type": "Array<string>",
            "format": "",
            },
        "dim": {
            "type": "Array<string>",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "value": {
            "type": "Array<string>",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiGatewayBudgetInstanceDimensionListResponse",
    },
    "v2.ResetAiGatewayBudgetInstanceSpend": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AiGatewayBudgetInstanceResetRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayBudgetInstanceResponse",
    },
    "v2.GetAiGatewayBudgetInstancesSummary": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "window": {
            "type": "Date",
            "format": "date-time",
            },
        "splitDim": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "AiGatewayBudgetInstancesSummaryResponse",
    },
    "v2.GetAiGatewayDataCaptureConfiguration": {
        "operationResponseType": "AiGatewayCaptureConfigurationResponse",
    },
    "v2.CreateAiGatewayDataCaptureOverride": {
        "body": {
            "type": "AiGatewayCaptureCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayCaptureOverrideResponse",
    },
    "v2.UpdateAiGatewayDataCaptureOverride": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AiGatewayCaptureUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayCaptureOverrideResponse",
    },
    "v2.DeleteAiGatewayDataCaptureOverride": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AiGatewayCaptureDeleteRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetAiGatewayGovernance": {
        "operationResponseType": "AiGatewayGovernanceResponse",
    },
    "v2.UpdateAiGatewayGovernance": {
        "body": {
            "type": "AiGatewayGovernanceReplaceRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayGovernanceResponse",
    },
    "v2.ListAiGatewayModelGroups": {
        "operationResponseType": "AiGatewayModelGroupListResponse",
    },
    "v2.CreateAiGatewayModelGroup": {
        "body": {
            "type": "AiGatewayModelGroupCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelGroupResponse",
    },
    "v2.GetAiGatewayModelGroup": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelGroupResponse",
    },
    "v2.DeleteAiGatewayModelGroup": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAiGatewayModelGroup": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiGatewayModelGroupUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelGroupResponse",
    },
    "v2.ListAiGatewayModelsByCanonical": {
        "operationResponseType": "AiGatewayModelsByCanonicalListResponse",
    },
    "v2.ListAiGatewayPolicies": {
        "userId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AiGatewayPolicyListResponse",
    },
    "v2.UpsertAiGatewayPolicy": {
        "userId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AiGatewayPolicyRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayPolicyResponse",
    },
    "v2.GetAiGatewayPolicy": {
        "inbound": {
            "type": "string",
            "format": "",
            },
        "userId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AiGatewayPolicyResponse",
    },
    "v2.DeleteAiGatewayPolicy": {
        "inbound": {
            "type": "string",
            "format": "",
            },
        "userId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAiGatewayProviderModels": {
        "integrationType": {
            "type": "string",
            "format": "",
            },
        "integrationAccountId": {
            "type": "string",
            "format": "",
            },
        "projectId": {
            "type": "string",
            "format": "",
            },
        "location": {
            "type": "string",
            "format": "",
            },
        "bedrockRegion": {
            "type": "string",
            "format": "",
            },
        "foundryResourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiGatewayDiscoveredModelListResponse",
    },
    "v2.ListAiGatewayProviders": {
        "operationResponseType": "AiGatewayProviderListResponse",
    },
    "v2.CreateAiGatewayProvider": {
        "body": {
            "type": "AiGatewayProviderCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayProviderResponse",
    },
    "v2.GetAiGatewayProvider": {
        "id": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiGatewayProviderResponse",
    },
    "v2.DeleteAiGatewayProvider": {
        "id": {
            "type": "number",
            "format": "int64",
            },
        "force": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAiGatewayProvider": {
        "id": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "AiGatewayProviderUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayProviderResponse",
    },
    "v2.PreviewAIGatewayProviderDeletion": {
        "id": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiGatewayDeletionReviewResponse",
    },
    "v2.ConfirmAIGatewayProviderDeletion": {
        "id": {
            "type": "number",
            "format": "int64",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteAIGatewayModelByCanonical": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAIGatewayModelByCanonical": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiGatewayModelUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelCatalogEntryResponse",
    },
    "v2.GetAIGatewayModelPricingByCanonical": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelPricingResponse",
    },
    "v2.UpdateAIGatewayModelPricingByCanonical": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiGatewayModelPricingRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelPricingResponse",
    },
    "v2.DeleteAIGatewayModelPricingByCanonical": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAiGatewayModels": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiGatewayModelCatalogEntryListResponse",
    },
    "v2.CreateAiGatewayModel": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "AiGatewayModelCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelCatalogEntryResponse",
    },
    "v2.BulkCreateAiGatewayModels": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "AiGatewayModelsBulkCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelCatalogEntryListResponse",
    },
    "v2.DeleteAiGatewayModel": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAiGatewayModel": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiGatewayModelUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelCatalogEntryResponse",
    },
    "v2.GetAiGatewayModelPricing": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelPricingResponse",
    },
    "v2.UpdateAiGatewayModelPricing": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiGatewayModelPricingRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayModelPricingResponse",
    },
    "v2.DeleteAiGatewayModelPricing": {
        "providerId": {
            "type": "number",
            "format": "int64",
            },
        "canonical": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAiGatewayRateLimits": {
        "operationResponseType": "AiGatewayRateLimitListResponse",
    },
    "v2.CreateAiGatewayRateLimit": {
        "body": {
            "type": "AiGatewayRateLimitCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayRateLimitResponse",
    },
    "v2.ListAiGatewayRateLimitInstancesSummaries": {
        "operationResponseType": "AiGatewayRateLimitInstancesSummaryListResponse",
    },
    "v2.GetAiGatewayRateLimitUsage": {
        "operationResponseType": "AiGatewayRateLimitUsageListResponse",
    },
    "v2.GetAiGatewayRateLimit": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AiGatewayRateLimitResponse",
    },
    "v2.DeleteAiGatewayRateLimit": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAiGatewayRateLimit": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "AiGatewayRateLimitUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayRateLimitResponse",
    },
    "v2.ListAiGatewayRateLimitInstances": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "splitDim": {
            "type": "Array<string>",
            "format": "",
            },
        "sort": {
            "type": "AiGatewayRateLimitInstanceSort",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiGatewayRateLimitInstanceListResponse",
    },
    "v2.GetAiGatewayRateLimitInstancesSummary": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "splitDim": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "AiGatewayRateLimitInstancesSummaryResponse",
    },
    "v2.ListAiGatewayRoutingRules": {
        "operationResponseType": "AiGatewayRoutingRuleListResponse",
    },
    "v2.UpdateAiGatewayRoutingRule": {
        "slug": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiGatewayRoutingRuleReplaceRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayRoutingRuleResponse",
    },
    "v2.CreateAiGatewayRoutingRule": {
        "body": {
            "type": "AiGatewayRoutingRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "AiGatewayRoutingRuleResponse",
    },
    "v2.DeleteAiGatewayRoutingRule": {
        "slug": {
            "type": "string",
            "format": "",
            },
        "force": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.PreviewAIGatewayRoutingRuleDeletion": {
        "slug": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiGatewayDeletionReviewResponse",
    },
    "v2.ConfirmAIGatewayRoutingRuleDeletion": {
        "slug": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetAiGatewayRoutingRule": {
        "slug": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiGatewayRoutingRuleResponse",
    },
    "v2.SearchCases": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sortField": {
            "type": "CaseSortableField",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "sortAsc": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "CasesResponse",
    },
    "v2.CreateCase": {
        "body": {
            "type": "CaseCreateRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.AggregateCases": {
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "CaseAggregateRequest",
            "format": "",
            },
        "operationResponseType": "CaseAggregateResponse",
    },
    "v2.BulkUpdateCases": {
        "body": {
            "type": "CaseBulkUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CountCases": {
        "queryFilter": {
            "type": "string",
            "format": "",
            },
        "groupBys": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "CaseCountResponse",
    },
    "v2.ListCaseLinks": {
        "entityType": {
            "type": "string",
            "format": "",
            },
        "entityId": {
            "type": "string",
            "format": "",
            },
        "relationship": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CaseLinksResponse",
    },
    "v2.CreateCaseLink": {
        "body": {
            "type": "CaseLinkCreateRequest",
            "format": "",
            },
        "operationResponseType": "CaseLinkResponse",
    },
    "v2.DeleteCaseLink": {
        "linkId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetProjects": {
        "operationResponseType": "ProjectsResponse",
    },
    "v2.CreateProject": {
        "body": {
            "type": "ProjectCreateRequest",
            "format": "",
            },
        "operationResponseType": "ProjectResponse",
    },
    "v2.ListUserCaseProjectFavorites": {
        "operationResponseType": "ProjectFavoritesResponse",
    },
    "v2.GetProject": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ProjectResponse",
    },
    "v2.DeleteProject": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateProject": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ProjectUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ProjectResponse",
    },
    "v2.FavoriteCaseProject": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UnfavoriteCaseProject": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetProjectNotificationRules": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CaseNotificationRulesResponse",
    },
    "v2.CreateProjectNotificationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseNotificationRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "CaseNotificationRuleResponse",
    },
    "v2.UpdateProjectNotificationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "notificationRuleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseNotificationRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteProjectNotificationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "notificationRuleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListCaseAutomationRules": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AutomationRulesResponse",
    },
    "v2.CreateCaseAutomationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AutomationRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "AutomationRuleResponse",
    },
    "v2.GetCaseAutomationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AutomationRuleResponse",
    },
    "v2.UpdateCaseAutomationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AutomationRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AutomationRuleResponse",
    },
    "v2.DeleteCaseAutomationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DisableCaseAutomationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AutomationRuleResponse",
    },
    "v2.EnableCaseAutomationRule": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AutomationRuleResponse",
    },
    "v2.ListCaseViews": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CaseViewsResponse",
    },
    "v2.CreateCaseView": {
        "body": {
            "type": "CaseViewCreateRequest",
            "format": "",
            },
        "operationResponseType": "CaseViewResponse",
    },
    "v2.GetCaseView": {
        "viewId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CaseViewResponse",
    },
    "v2.UpdateCaseView": {
        "viewId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseViewUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CaseViewResponse",
    },
    "v2.DeleteCaseView": {
        "viewId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.ArchiveCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseEmptyRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.AssignCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseAssignRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.UpdateAttributes": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateAttributesRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.CommentCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseCommentRequest",
            "format": "",
            },
        "operationResponseType": "TimelineResponse",
    },
    "v2.UpdateCaseComment": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "cellId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateCommentRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteCaseComment": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "cellId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCaseCustomAttribute": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "customAttributeKey": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateCustomAttributeRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.DeleteCaseCustomAttribute": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "customAttributeKey": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.UpdateCaseDescription": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateDescriptionRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.UpdateCaseDueDate": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateDueDateRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.AddCaseInsights": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseInsightsRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.RemoveCaseInsights": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseInsightsRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.UpdatePriority": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdatePriorityRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.LinkIncident": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToIncidentRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.CreateCaseJiraIssue": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "JiraIssueCreateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UnlinkJiraIssue": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.LinkJiraIssueToCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "JiraIssueLinkRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateCaseNotebook": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseInvestigationNotebookCreateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.MoveCaseToProject": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ProjectRelationship",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.CreateCaseServiceNowTicket": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ServiceNowTicketCreateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCaseResolvedReason": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateResolvedReasonRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.UpdateStatus": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateStatusRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.ListCaseTimeline": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sortAscending": {
            "type": "boolean",
            "format": "",
            },
        "parentCellId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TimelineResponse",
    },
    "v2.UpdateCaseTitle": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseUpdateTitleRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.UnarchiveCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseEmptyRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.UnassignCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseEmptyRequest",
            "format": "",
            },
        "operationResponseType": "CaseResponse",
    },
    "v2.ListCaseWatchers": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CaseWatchersResponse",
    },
    "v2.WatchCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "userUuid": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UnwatchCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "userUuid": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListMaintenanceWindows": {
        "operationResponseType": "MaintenanceWindowsResponse",
    },
    "v2.CreateMaintenanceWindow": {
        "body": {
            "type": "MaintenanceWindowCreateRequest",
            "format": "",
            },
        "operationResponseType": "MaintenanceWindowResponse",
    },
    "v2.UpdateMaintenanceWindow": {
        "maintenanceWindowId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MaintenanceWindowUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MaintenanceWindowResponse",
    },
    "v2.DeleteMaintenanceWindow": {
        "maintenanceWindowId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetAllCaseTypes": {
        "operationResponseType": "CaseTypesResponse",
    },
    "v2.CreateCaseType": {
        "body": {
            "type": "CaseTypeCreateRequest",
            "format": "",
            },
        "operationResponseType": "CaseTypeResponse",
    },
    "v2.UpdateCaseType": {
        "caseTypeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CaseTypeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CaseTypeResponse",
    },
    "v2.DeleteCaseType": {
        "caseTypeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetAllCustomAttributes": {
        "operationResponseType": "CustomAttributeConfigsResponse",
    },
    "v2.GetAllCustomAttributeConfigsByCaseType": {
        "caseTypeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomAttributeConfigsResponse",
    },
    "v2.CreateCustomAttributeConfig": {
        "caseTypeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CustomAttributeConfigCreateRequest",
            "format": "",
            },
        "operationResponseType": "CustomAttributeConfigResponse",
    },
    "v2.UpdateCustomAttributeConfig": {
        "caseTypeId": {
            "type": "string",
            "format": "",
            },
        "customAttributeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CustomAttributeConfigUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CustomAttributeConfigResponse",
    },
    "v2.DeleteCustomAttributeConfig": {
        "caseTypeId": {
            "type": "string",
            "format": "",
            },
        "customAttributeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListCatalogEntity": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterId": {
            "type": "string",
            "format": "",
            },
        "filterRef": {
            "type": "string",
            "format": "",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterKind": {
            "type": "string",
            "format": "",
            },
        "filterOwner": {
            "type": "string",
            "format": "",
            },
        "filterRelationType": {
            "type": "RelationType",
            "format": "",
            },
        "filterExcludeSnapshot": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "IncludeType",
            "format": "",
            },
        "includeDiscovered": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ListEntityCatalogResponse",
    },
    "v2.UpsertCatalogEntity": {
        "body": {
            "type": "UpsertCatalogEntityRequest",
            "format": "",
            },
        "operationResponseType": "UpsertCatalogEntityResponse",
    },
    "v2.PreviewCatalogEntities": {
        "operationResponseType": "EntityResponseArray",
    },
    "v2.DeleteCatalogEntity": {
        "entityId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListCatalogKind": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterId": {
            "type": "string",
            "format": "",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListKindCatalogResponse",
    },
    "v2.UpsertCatalogKind": {
        "body": {
            "type": "UpsertCatalogKindRequest",
            "format": "",
            },
        "operationResponseType": "UpsertCatalogKindResponse",
    },
    "v2.DeleteCatalogKind": {
        "kindId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListCatalogRelation": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterType": {
            "type": "RelationType",
            "format": "",
            },
        "filterFromRef": {
            "type": "string",
            "format": "",
            },
        "filterToRef": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "RelationIncludeType",
            "format": "",
            },
        "includeDiscovered": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ListRelationCatalogResponse",
    },
    "v2.ListCIAppGitHubAccounts": {
        "operationResponseType": "CIAppGitHubAccountsResponse",
    },
    "v2.UpdateCIAppGitHubAccount": {
        "body": {
            "type": "CIAppGitHubAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CIAppGitHubAccountResponse",
    },
    "v2.CreateCIAppPipelineEvent": {
        "body": {
            "type": "CIAppCreatePipelineEventRequest",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v2.AggregateCIAppPipelineEvents": {
        "body": {
            "type": "CIAppPipelinesAggregateRequest",
            "format": "",
            },
        "operationResponseType": "CIAppPipelinesAnalyticsAggregateResponse",
    },
    "v2.ListCIAppPipelineEvents": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "CIAppSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "CIAppPipelineEventsResponse",
    },
    "v2.SearchCIAppPipelineEvents": {
        "body": {
            "type": "CIAppPipelineEventsRequest",
            "format": "",
            },
        "operationResponseType": "CIAppPipelineEventsResponse",
    },
    "v2.GetFlakyTestsManagementPolicies": {
        "body": {
            "type": "TestOptimizationFlakyTestsManagementPoliciesGetRequest",
            "format": "",
            },
        "operationResponseType": "TestOptimizationFlakyTestsManagementPoliciesResponse",
    },
    "v2.UpdateFlakyTestsManagementPolicies": {
        "body": {
            "type": "TestOptimizationFlakyTestsManagementPoliciesUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TestOptimizationFlakyTestsManagementPoliciesResponse",
    },
    "v2.GetTestOptimizationServiceSettings": {
        "body": {
            "type": "TestOptimizationGetServiceSettingsRequest",
            "format": "",
            },
        "operationResponseType": "TestOptimizationServiceSettingsResponse",
    },
    "v2.DeleteTestOptimizationServiceSettings": {
        "body": {
            "type": "TestOptimizationDeleteServiceSettingsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTestOptimizationServiceSettings": {
        "body": {
            "type": "TestOptimizationUpdateServiceSettingsRequest",
            "format": "",
            },
        "operationResponseType": "TestOptimizationServiceSettingsResponse",
    },
    "v2.SearchFlakyTests": {
        "body": {
            "type": "FlakyTestsSearchRequest",
            "format": "",
            },
        "operationResponseType": "FlakyTestsSearchResponse",
    },
    "v2.UpdateFlakyTests": {
        "body": {
            "type": "UpdateFlakyTestsRequest",
            "format": "",
            },
        "operationResponseType": "UpdateFlakyTestsResponse",
    },
    "v2.AggregateCIAppTestEvents": {
        "body": {
            "type": "CIAppTestsAggregateRequest",
            "format": "",
            },
        "operationResponseType": "CIAppTestsAnalyticsAggregateResponse",
    },
    "v2.ListCIAppTestEvents": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "CIAppSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "CIAppTestEventsResponse",
    },
    "v2.SearchCIAppTestEvents": {
        "body": {
            "type": "CIAppTestEventsRequest",
            "format": "",
            },
        "operationResponseType": "CIAppTestEventsResponse",
    },
    "v2.SubmitCILog": {
        "contentEncoding": {
            "type": "CILogContentEncoding",
            "format": "",
            },
        "body": {
            "type": "Array<CILogItem>",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v2.ListCloudIntegrationAccounts": {
        "integration": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudIntegrationAccountsResponse",
    },
    "v2.CreateCloudIntegrationAccount": {
        "integration": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CloudIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "CloudIntegrationAccountResponse",
    },
    "v2.GetCloudIntegrationAccount": {
        "integration": {
            "type": "string",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudIntegrationAccountResponse",
    },
    "v2.DeleteCloudIntegrationAccount": {
        "integration": {
            "type": "string",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCloudIntegrationAccount": {
        "integration": {
            "type": "string",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CloudIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CloudIntegrationAccountResponse",
    },
    "v2.GetCloudIntegrationAccountSchema": {
        "integration": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudIntegrationSchemaResponse",
    },
    "v2.CreateCustomFramework": {
        "body": {
            "type": "CreateCustomFrameworkRequest",
            "format": "",
            },
        "operationResponseType": "CreateCustomFrameworkResponse",
    },
    "v2.GetCustomFramework": {
        "handle": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetCustomFrameworkResponse",
    },
    "v2.UpdateCustomFramework": {
        "handle": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateCustomFrameworkRequest",
            "format": "",
            },
        "operationResponseType": "UpdateCustomFrameworkResponse",
    },
    "v2.DeleteCustomFramework": {
        "handle": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeleteCustomFrameworkResponse",
    },
    "v2.GetResourceEvaluationFilters": {
        "cloudProvider": {
            "type": "string",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "skipCache": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "GetResourceEvaluationFiltersResponse",
    },
    "v2.UpdateResourceEvaluationFilters": {
        "body": {
            "type": "UpdateResourceEvaluationFiltersRequest",
            "format": "",
            },
        "operationResponseType": "UpdateResourceEvaluationFiltersResponse",
    },
    "v2.ListFindings": {
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "snapshotTimestamp": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterEvaluationChangedAt": {
            "type": "string",
            "format": "",
            },
        "filterMuted": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleId": {
            "type": "string",
            "format": "",
            },
        "filterRuleName": {
            "type": "string",
            "format": "",
            },
        "filterResourceType": {
            "type": "string",
            "format": "",
            },
        "filterResourceId": {
            "type": "string",
            "format": "",
            },
        "filterDiscoveryTimestamp": {
            "type": "string",
            "format": "",
            },
        "filterEvaluation": {
            "type": "FindingEvaluation",
            "format": "",
            },
        "filterStatus": {
            "type": "FindingStatus",
            "format": "",
            },
        "filterVulnerabilityType": {
            "type": "Array<FindingVulnerabilityType>",
            "format": "",
            },
        "detailedFindings": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ListFindingsResponse",
    },
    "v2.GetFinding": {
        "findingId": {
            "type": "string",
            "format": "",
            },
        "snapshotTimestamp": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GetFindingResponse",
    },
    "v2.ListSecurityFindings": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "SecurityFindingsSort",
            "format": "",
            },
        "operationResponseType": "ListSecurityFindingsResponse",
    },
    "v2.UpdateFindingsAssignee": {
        "body": {
            "type": "AssigneeRequest",
            "format": "",
            },
        "operationResponseType": "AssigneeResponse",
    },
    "v2.ListSecurityFindingsAutomationDefaultInboxRules": {
        "operationResponseType": "DefaultInboxRulesResponse",
    },
    "v2.GetSecurityFindingsAutomationDefaultInboxRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DefaultInboxRuleResponse",
    },
    "v2.DisableSecurityFindingsAutomationDefaultInboxRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DefaultInboxRuleResponse",
    },
    "v2.EnableSecurityFindingsAutomationDefaultInboxRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DefaultInboxRuleResponse",
    },
    "v2.ListSecurityFindingsAutomationDueDateRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "DueDateRulesResponse",
    },
    "v2.CreateSecurityFindingsAutomationDueDateRule": {
        "body": {
            "type": "DueDateRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "DueDateRuleResponse",
    },
    "v2.ReorderSecurityFindingsAutomationDueDateRules": {
        "body": {
            "type": "DueDateRuleReorderRequest",
            "format": "",
            },
        "operationResponseType": "DueDateRuleReorderResponse",
    },
    "v2.GetSecurityFindingsAutomationDueDateRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "DueDateRuleResponse",
    },
    "v2.UpdateSecurityFindingsAutomationDueDateRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "DueDateRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "DueDateRuleResponse",
    },
    "v2.DeleteSecurityFindingsAutomationDueDateRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityFindingsAutomationInboxRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "InboxRulesResponse",
    },
    "v2.CreateSecurityFindingsAutomationInboxRule": {
        "body": {
            "type": "InboxRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "InboxRuleResponse",
    },
    "v2.ReorderSecurityFindingsAutomationInboxRules": {
        "body": {
            "type": "InboxRuleReorderRequest",
            "format": "",
            },
        "operationResponseType": "InboxRuleReorderResponse",
    },
    "v2.GetSecurityFindingsAutomationInboxRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "InboxRuleResponse",
    },
    "v2.UpdateSecurityFindingsAutomationInboxRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "InboxRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "InboxRuleResponse",
    },
    "v2.DeleteSecurityFindingsAutomationInboxRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityFindingsAutomationMuteRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "MuteRulesResponse",
    },
    "v2.CreateSecurityFindingsAutomationMuteRule": {
        "body": {
            "type": "MuteRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "MuteRuleResponse",
    },
    "v2.ReorderSecurityFindingsAutomationMuteRules": {
        "body": {
            "type": "MuteRuleReorderRequest",
            "format": "",
            },
        "operationResponseType": "MuteRuleReorderResponse",
    },
    "v2.GetSecurityFindingsAutomationMuteRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "MuteRuleResponse",
    },
    "v2.UpdateSecurityFindingsAutomationMuteRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "MuteRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MuteRuleResponse",
    },
    "v2.DeleteSecurityFindingsAutomationMuteRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityFindingsAutomationSeverityModifierRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SeverityModifierRulesResponse",
    },
    "v2.CreateSecurityFindingsAutomationSeverityModifierRule": {
        "body": {
            "type": "SeverityModifierRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "SeverityModifierRuleResponse",
    },
    "v2.ReorderSecurityFindingsAutomationSeverityModifierRules": {
        "body": {
            "type": "SeverityModifierRuleReorderRequest",
            "format": "",
            },
        "operationResponseType": "SeverityModifierRuleReorderResponse",
    },
    "v2.GetSecurityFindingsAutomationSeverityModifierRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "SeverityModifierRuleResponse",
    },
    "v2.UpdateSecurityFindingsAutomationSeverityModifierRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "SeverityModifierRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SeverityModifierRuleResponse",
    },
    "v2.DeleteSecurityFindingsAutomationSeverityModifierRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityFindingsAutomationTicketCreationRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "TicketCreationRulesResponse",
    },
    "v2.CreateSecurityFindingsAutomationTicketCreationRule": {
        "body": {
            "type": "TicketCreationRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "TicketCreationRuleResponse",
    },
    "v2.ReorderSecurityFindingsAutomationTicketCreationRules": {
        "body": {
            "type": "TicketCreationRuleReorderRequest",
            "format": "",
            },
        "operationResponseType": "TicketCreationRuleReorderResponse",
    },
    "v2.GetSecurityFindingsAutomationTicketCreationRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "TicketCreationRuleResponse",
    },
    "v2.UpdateSecurityFindingsAutomationTicketCreationRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "TicketCreationRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TicketCreationRuleResponse",
    },
    "v2.DeleteSecurityFindingsAutomationTicketCreationRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateCases": {
        "body": {
            "type": "CreateCaseRequestArray",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponseArray",
    },
    "v2.DetachCase": {
        "body": {
            "type": "DetachCaseRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.AttachCase": {
        "caseId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AttachCaseRequest",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponse",
    },
    "v2.CreateJiraIssues": {
        "body": {
            "type": "CreateJiraIssueRequestArray",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponseArray",
    },
    "v2.AttachJiraIssue": {
        "body": {
            "type": "AttachJiraIssueRequest",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponse",
    },
    "v2.CreateLinearIssues": {
        "body": {
            "type": "CreateLinearIssueRequestArray",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponseArray",
    },
    "v2.AttachLinearIssue": {
        "body": {
            "type": "AttachLinearIssueRequest",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponse",
    },
    "v2.MuteSecurityFindings": {
        "body": {
            "type": "MuteFindingsRequest",
            "format": "",
            },
        "operationResponseType": "MuteFindingsResponse",
    },
    "v2.ListSecurityFindingsNotificationRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "FindingNotificationRuleListResponse",
    },
    "v2.CreateSecurityFindingsNotificationRule": {
        "body": {
            "type": "CreateFindingNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "FindingNotificationRuleResponse",
    },
    "v2.SendSecurityFindingsNotificationPreview": {
        "body": {
            "type": "PreviewFindingNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "FindingNotificationPreviewResponse",
    },
    "v2.GetSecurityFindingsNotificationRule": {
        "notificationRuleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FindingNotificationRuleResponse",
    },
    "v2.UpdateSecurityFindingsNotificationRule": {
        "notificationRuleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateFindingNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "FindingNotificationRuleResponse",
    },
    "v2.DeleteSecurityFindingsNotificationRule": {
        "notificationRuleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.SearchSecurityFindings": {
        "body": {
            "type": "SecurityFindingsSearchRequest",
            "format": "",
            },
        "operationResponseType": "ListSecurityFindingsResponse",
    },
    "v2.CreateServiceNowTickets": {
        "body": {
            "type": "CreateServiceNowTicketRequestArray",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponseArray",
    },
    "v2.AttachServiceNowTicket": {
        "body": {
            "type": "AttachServiceNowTicketRequest",
            "format": "",
            },
        "operationResponseType": "FindingCaseResponse",
    },
    "v2.UpdateFindingsSeverity": {
        "body": {
            "type": "SeverityOverrideRequest",
            "format": "",
            },
        "operationResponseType": "SeverityOverrideResponse",
    },
    "v2.SearchRemediationGroups": {
        "filterFindingType": {
            "type": "Array<RemediationGroupFindingType>",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "Array<RemediationGroupStatus>",
            "format": "",
            },
        "filterAssigneeId": {
            "type": "Array<string>",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "include": {
            "type": "RemediationGroupInclude",
            "format": "",
            },
        "operationResponseType": "SearchRemediationGroupsResponse",
    },
    "v2.GetRemediationGroup": {
        "remediationGroupId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetRemediationGroupResponse",
    },
    "v2.ListAssetsSBOMs": {
        "pageToken": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterAssetType": {
            "type": "AssetType",
            "format": "",
            },
        "filterAssetName": {
            "type": "string",
            "format": "",
            },
        "filterPackageName": {
            "type": "string",
            "format": "",
            },
        "filterPackageVersion": {
            "type": "string",
            "format": "",
            },
        "filterLicenseName": {
            "type": "string",
            "format": "",
            },
        "filterLicenseType": {
            "type": "SBOMComponentLicenseType",
            "format": "",
            },
        "operationResponseType": "ListAssetsSBOMsResponse",
    },
    "v2.GetSBOM": {
        "assetType": {
            "type": "AssetType",
            "format": "",
            },
        "filterAssetName": {
            "type": "string",
            "format": "",
            },
        "filterRepoDigest": {
            "type": "string",
            "format": "",
            },
        "extFormat": {
            "type": "SBOMFormat",
            "format": "",
            },
        "operationResponseType": "GetSBOMResponse",
    },
    "v2.ListScannedAssetsMetadata": {
        "pageToken": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterAssetType": {
            "type": "CloudAssetType",
            "format": "",
            },
        "filterAssetName": {
            "type": "string",
            "format": "",
            },
        "filterLastSuccessOrigin": {
            "type": "string",
            "format": "",
            },
        "filterLastSuccessEnv": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ScannedAssetsMetadata",
    },
    "v2.ListIndicatorsOfCompromise": {
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "offset": {
            "type": "number",
            "format": "int32",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "sortColumn": {
            "type": "string",
            "format": "",
            },
        "sortOrder": {
            "type": "string",
            "format": "",
            },
        "ocsf": {
            "type": "boolean",
            "format": "",
            },
        "workedBy": {
            "type": "string",
            "format": "",
            },
        "triageState": {
            "type": "IoCTriageState",
            "format": "",
            },
        "operationResponseType": "IoCExplorerListResponse",
    },
    "v2.GetIndicatorOfCompromise": {
        "indicator": {
            "type": "string",
            "format": "",
            },
        "ocsf": {
            "type": "boolean",
            "format": "",
            },
        "includeTriageHistory": {
            "type": "boolean",
            "format": "",
            },
        "triageHistoryLimit": {
            "type": "number",
            "format": "int32",
            },
        "triageHistoryOffset": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "GetIoCIndicatorResponse",
    },
    "v2.CreateIoCTriageState": {
        "body": {
            "type": "IoCTriageWriteRequest",
            "format": "",
            },
        "operationResponseType": "IoCTriageWriteResponse",
    },
    "v2.GetSignalNotificationRules": {
        "operationResponseType": "NotificationRulesListResponse",
    },
    "v2.CreateSignalNotificationRule": {
        "body": {
            "type": "CreateNotificationRuleParameters",
            "format": "",
            },
        "operationResponseType": "NotificationRuleResponse",
    },
    "v2.GetSignalNotificationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "NotificationRuleResponse",
    },
    "v2.DeleteSignalNotificationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.PatchSignalNotificationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchNotificationRuleParameters",
            "format": "",
            },
        "operationResponseType": "NotificationRuleResponse",
    },
    "v2.ListVulnerabilities": {
        "pageToken": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterType": {
            "type": "VulnerabilityType",
            "format": "",
            },
        "filterCvssBaseScoreOp": {
            "type": "number",
            "format": "double",
            },
        "filterCvssBaseSeverity": {
            "type": "VulnerabilitySeverity",
            "format": "",
            },
        "filterCvssBaseVector": {
            "type": "string",
            "format": "",
            },
        "filterCvssDatadogScoreOp": {
            "type": "number",
            "format": "double",
            },
        "filterCvssDatadogSeverity": {
            "type": "VulnerabilitySeverity",
            "format": "",
            },
        "filterCvssDatadogVector": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "VulnerabilityStatus",
            "format": "",
            },
        "filterTool": {
            "type": "VulnerabilityTool",
            "format": "",
            },
        "filterLibraryName": {
            "type": "string",
            "format": "",
            },
        "filterLibraryVersion": {
            "type": "string",
            "format": "",
            },
        "filterAdvisoryId": {
            "type": "string",
            "format": "",
            },
        "filterRisksExploitationProbability": {
            "type": "boolean",
            "format": "",
            },
        "filterRisksPocExploitAvailable": {
            "type": "boolean",
            "format": "",
            },
        "filterRisksExploitAvailable": {
            "type": "boolean",
            "format": "",
            },
        "filterRisksEpssScoreOp": {
            "type": "number",
            "format": "double",
            },
        "filterRisksEpssSeverity": {
            "type": "VulnerabilitySeverity",
            "format": "",
            },
        "filterLanguage": {
            "type": "string",
            "format": "",
            },
        "filterEcosystem": {
            "type": "VulnerabilityEcosystem",
            "format": "",
            },
        "filterCodeLocationLocation": {
            "type": "string",
            "format": "",
            },
        "filterCodeLocationFilePath": {
            "type": "string",
            "format": "",
            },
        "filterCodeLocationMethod": {
            "type": "string",
            "format": "",
            },
        "filterFixAvailable": {
            "type": "boolean",
            "format": "",
            },
        "filterRepoDigests": {
            "type": "string",
            "format": "",
            },
        "filterOrigin": {
            "type": "string",
            "format": "",
            },
        "filterRunningKernel": {
            "type": "boolean",
            "format": "",
            },
        "filterAssetName": {
            "type": "string",
            "format": "",
            },
        "filterAssetType": {
            "type": "AssetType",
            "format": "",
            },
        "filterAssetVersionFirst": {
            "type": "string",
            "format": "",
            },
        "filterAssetVersionLast": {
            "type": "string",
            "format": "",
            },
        "filterAssetRepositoryUrl": {
            "type": "string",
            "format": "",
            },
        "filterAssetRisksInProduction": {
            "type": "boolean",
            "format": "",
            },
        "filterAssetRisksUnderAttack": {
            "type": "boolean",
            "format": "",
            },
        "filterAssetRisksIsPubliclyAccessible": {
            "type": "boolean",
            "format": "",
            },
        "filterAssetRisksHasPrivilegedAccess": {
            "type": "boolean",
            "format": "",
            },
        "filterAssetRisksHasAccessToSensitiveData": {
            "type": "boolean",
            "format": "",
            },
        "filterAssetEnvironments": {
            "type": "string",
            "format": "",
            },
        "filterAssetTeams": {
            "type": "string",
            "format": "",
            },
        "filterAssetArch": {
            "type": "string",
            "format": "",
            },
        "filterAssetOperatingSystemName": {
            "type": "string",
            "format": "",
            },
        "filterAssetOperatingSystemVersion": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListVulnerabilitiesResponse",
    },
    "v2.ImportSecurityVulnerabilities": {
        "body": {
            "type": "CycloneDXBom",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetVulnerabilityNotificationRules": {
        "operationResponseType": "NotificationRulesListResponse",
    },
    "v2.CreateVulnerabilityNotificationRule": {
        "body": {
            "type": "CreateNotificationRuleParameters",
            "format": "",
            },
        "operationResponseType": "NotificationRuleResponse",
    },
    "v2.GetVulnerabilityNotificationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "NotificationRuleResponse",
    },
    "v2.DeleteVulnerabilityNotificationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.PatchVulnerabilityNotificationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchNotificationRuleParameters",
            "format": "",
            },
        "operationResponseType": "NotificationRuleResponse",
    },
    "v2.ListVulnerableAssets": {
        "pageToken": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterType": {
            "type": "AssetType",
            "format": "",
            },
        "filterVersionFirst": {
            "type": "string",
            "format": "",
            },
        "filterVersionLast": {
            "type": "string",
            "format": "",
            },
        "filterRepositoryUrl": {
            "type": "string",
            "format": "",
            },
        "filterRisksInProduction": {
            "type": "boolean",
            "format": "",
            },
        "filterRisksUnderAttack": {
            "type": "boolean",
            "format": "",
            },
        "filterRisksIsPubliclyAccessible": {
            "type": "boolean",
            "format": "",
            },
        "filterRisksHasPrivilegedAccess": {
            "type": "boolean",
            "format": "",
            },
        "filterRisksHasAccessToSensitiveData": {
            "type": "boolean",
            "format": "",
            },
        "filterEnvironments": {
            "type": "string",
            "format": "",
            },
        "filterTeams": {
            "type": "string",
            "format": "",
            },
        "filterArch": {
            "type": "string",
            "format": "",
            },
        "filterOperatingSystemName": {
            "type": "string",
            "format": "",
            },
        "filterOperatingSystemVersion": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListVulnerableAssetsResponse",
    },
    "v2.ListSecurityMonitoringBatchMigrations": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringBatchMigrationsListResponse",
    },
    "v2.CreateSecurityMonitoringBatchMigration": {
        "body": {
            "type": "SecurityMonitoringBatchMigrationCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringBatchMigrationResponse",
    },
    "v2.DeleteSecurityMonitoringBatchMigration": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityMonitoringBatchMigration": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "SecurityMonitoringBatchMigrationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringBatchMigrationResponse",
    },
    "v2.CancelSecurityMonitoringBatchMigration": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.PublishSecurityMonitoringBatchMigration": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "SecurityMonitoringBatchMigrationPublishRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringBatchMigrationPublishResponse",
    },
    "v2.ListSecurityMonitoringBatchMigrationResources": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringBatchMigrationResourcesListResponse",
    },
    "v2.CreateSecurityMonitoringBatchMigrationResources": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "SecurityMonitoringBatchMigrationResourcesCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringBatchMigrationResourcesCreateResponse",
    },
    "v2.DeleteSecurityMonitoringBatchMigrationResources": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "SecurityMonitoringBatchMigrationResourcesDeleteRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityMonitoringBatchMigrationResource": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "resourceId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "SecurityMonitoringBatchMigrationResourceUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringBatchMigrationResourceResponse",
    },
    "v2.StartSecurityMonitoringBatchMigration": {
        "batchId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityMonitoringCriticalAssets": {
        "operationResponseType": "SecurityMonitoringCriticalAssetsResponse",
    },
    "v2.CreateSecurityMonitoringCriticalAsset": {
        "body": {
            "type": "SecurityMonitoringCriticalAssetCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringCriticalAssetResponse",
    },
    "v2.GetCriticalAssetsAffectingRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringCriticalAssetsResponse",
    },
    "v2.GetSecurityMonitoringCriticalAsset": {
        "criticalAssetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringCriticalAssetResponse",
    },
    "v2.DeleteSecurityMonitoringCriticalAsset": {
        "criticalAssetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityMonitoringCriticalAsset": {
        "criticalAssetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringCriticalAssetUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringCriticalAssetResponse",
    },
    "v2.ListSecurityMonitoringIntegrationConfigs": {
        "filterIntegrationType": {
            "type": "SecurityMonitoringIntegrationType",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringIntegrationConfigsResponse",
    },
    "v2.CreateSecurityMonitoringIntegrationConfig": {
        "body": {
            "type": "SecurityMonitoringIntegrationConfigCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringIntegrationConfigResponse",
    },
    "v2.GetAWSIdentityCenterAWSAccounts": {
        "operationResponseType": "SecurityMonitoringAWSIdentityCenterAWSAccountsResponse",
    },
    "v2.GetEntraIdAzureAppRegistrations": {
        "operationResponseType": "SecurityMonitoringEntraIdAzureAppRegistrationsResponse",
    },
    "v2.ValidateSecurityMonitoringIntegrationCredentials": {
        "body": {
            "type": "SecurityMonitoringIntegrationCredentialsValidateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetSecurityMonitoringIntegrationConfig": {
        "integrationConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringIntegrationConfigResponse",
    },
    "v2.DeleteSecurityMonitoringIntegrationConfig": {
        "integrationConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityMonitoringIntegrationConfig": {
        "integrationConfigId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringIntegrationConfigUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringIntegrationConfigResponse",
    },
    "v2.ValidateSecurityMonitoringIntegrationConfig": {
        "integrationConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ActivateIntegration": {
        "integrationType": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringIntegrationActivateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringIntegrationConfigResponse",
    },
    "v2.DeactivateIntegration": {
        "integrationType": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringIntegrationConfigResponse",
    },
    "v2.SendSecurityMonitoringNotificationPreview": {
        "body": {
            "type": "CreateNotificationRuleParameters",
            "format": "",
            },
        "operationResponseType": "NotificationRulePreviewResponse",
    },
    "v2.ListSecurityFilters": {
        "operationResponseType": "SecurityFiltersResponse",
    },
    "v2.CreateSecurityFilter": {
        "body": {
            "type": "SecurityFilterCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityFilterResponse",
    },
    "v2.ListSecurityFilterVersions": {
        "operationResponseType": "SecurityFilterVersionsResponse",
    },
    "v2.GetSecurityFilter": {
        "securityFilterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityFilterResponse",
    },
    "v2.DeleteSecurityFilter": {
        "securityFilterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityFilter": {
        "securityFilterId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityFilterUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityFilterResponse",
    },
    "v2.ListSecurityMonitoringSuppressions": {
        "query": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "SecurityMonitoringSuppressionSort",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityMonitoringPaginatedSuppressionsResponse",
    },
    "v2.CreateSecurityMonitoringSuppression": {
        "body": {
            "type": "SecurityMonitoringSuppressionCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSuppressionResponse",
    },
    "v2.GetSuppressionsAffectingFutureRule": {
        "body": {
            "type": "SecurityMonitoringRuleCreatePayload",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSuppressionsResponse",
    },
    "v2.GetSuppressionsAffectingRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSuppressionsResponse",
    },
    "v2.ValidateSecurityMonitoringSuppression": {
        "body": {
            "type": "SecurityMonitoringSuppressionCreateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetSecurityMonitoringSuppression": {
        "suppressionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSuppressionResponse",
    },
    "v2.DeleteSecurityMonitoringSuppression": {
        "suppressionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityMonitoringSuppression": {
        "suppressionId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringSuppressionUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSuppressionResponse",
    },
    "v2.GetSuppressionVersionHistory": {
        "suppressionId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GetSuppressionVersionHistoryResponse",
    },
    "v2.GetContentPacksStates": {
        "operationResponseType": "SecurityMonitoringContentPackStatesResponse",
    },
    "v2.ActivateContentPack": {
        "contentPackId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeactivateContentPack": {
        "contentPackId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityMonitoringDatasets": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringDatasetsListResponse",
    },
    "v2.CreateSecurityMonitoringDataset": {
        "body": {
            "type": "SecurityMonitoringDatasetCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringDatasetCreateResponse",
    },
    "v2.BatchGetSecurityMonitoringDatasetDependencies": {
        "body": {
            "type": "SecurityMonitoringDatasetDependenciesRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringDatasetDependenciesResponse",
    },
    "v2.GetSecurityMonitoringDataset": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringDatasetResponse",
    },
    "v2.DeleteSecurityMonitoringDataset": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityMonitoringDataset": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringDatasetUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetSecurityMonitoringDatasetByVersion": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityMonitoringDatasetResponse",
    },
    "v2.GetSecurityMonitoringDatasetVersionHistory": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityMonitoringDatasetVersionHistoryResponse",
    },
    "v2.GetEntityContext": {
        "query": {
            "type": "string",
            "format": "",
            },
        "entityType": {
            "type": "EntityContextEntityType",
            "format": "",
            },
        "from": {
            "type": "string",
            "format": "",
            },
        "to": {
            "type": "string",
            "format": "",
            },
        "asOf": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "pageToken": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "EntityContextResponse",
    },
    "v2.GetEntityContextRecentlyUpdated": {
        "query": {
            "type": "string",
            "format": "",
            },
        "entityType": {
            "type": "EntityContextEntityType",
            "format": "",
            },
        "from": {
            "type": "string",
            "format": "",
            },
        "to": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "revisions": {
            "type": "EntityContextRevisionsMode",
            "format": "",
            },
        "operationResponseType": "RecentlyUpdatedEntitiesResponse",
    },
    "v2.GetSingleEntityContext": {
        "id": {
            "type": "string",
            "format": "",
            },
        "entityType": {
            "type": "EntityContextEntityType",
            "format": "",
            },
        "from": {
            "type": "string",
            "format": "",
            },
        "to": {
            "type": "string",
            "format": "",
            },
        "asOf": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SingleEntityContextResponse",
    },
    "v2.GetMatchingSignals": {
        "eventId": {
            "type": "string",
            "format": "",
            },
        "track": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MatchingSignalsResponse",
    },
    "v2.ListSecurityMonitoringRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "SecurityMonitoringRuleSort",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringListRulesResponse",
    },
    "v2.CreateSecurityMonitoringRule": {
        "body": {
            "type": "SecurityMonitoringRuleCreatePayload",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleResponse",
    },
    "v2.BulkDeleteSecurityMonitoringRules": {
        "body": {
            "type": "SecurityMonitoringRuleBulkDeletePayload",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleBulkDeleteResponse",
    },
    "v2.BulkExportSecurityMonitoringRules": {
        "body": {
            "type": "SecurityMonitoringRuleBulkExportPayload",
            "format": "",
            },
        "operationResponseType": "HttpFile",
    },
    "v2.ConvertSecurityMonitoringRuleFromJSONToTerraform": {
        "body": {
            "type": "SecurityMonitoringRuleConvertPayload",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleConvertResponse",
    },
    "v2.BulkConvertExistingSecurityMonitoringRules": {
        "body": {
            "type": "SecurityMonitoringRuleConvertBulkPayload",
            "format": "",
            },
        "operationResponseType": "HttpFile",
    },
    "v2.ListSecurityMonitoringRuleHealth": {
        "status": {
            "type": "SecurityMonitoringRuleHealthStatus",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleHealthListResponse",
    },
    "v2.BatchGetSecurityMonitoringRuleHealth": {
        "body": {
            "type": "SecurityMonitoringRuleHealthBatchGetRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleHealthListResponse",
    },
    "v2.BatchRecordSecurityMonitoringRuleHygieneActions": {
        "body": {
            "type": "SecurityMonitoringRuleHygieneActionBatchRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleHygieneActionListResponse",
    },
    "v2.StartSecurityMonitoringRuleProposal": {
        "body": {
            "type": "SecurityMonitoringRuleProposalStartRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleProposalStartResponse",
    },
    "v2.GetSecurityMonitoringRuleProposal": {
        "proposalId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "SecurityMonitoringRuleProposalResponse",
    },
    "v2.TestSecurityMonitoringRule": {
        "body": {
            "type": "SecurityMonitoringRuleTestRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleTestResponse",
    },
    "v2.ValidateSecurityMonitoringRule": {
        "body": {
            "type": "SecurityMonitoringRuleValidatePayload",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetSecurityMonitoringRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleResponse",
    },
    "v2.UpdateSecurityMonitoringRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringRuleUpdatePayload",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleResponse",
    },
    "v2.DeleteSecurityMonitoringRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ConvertExistingSecurityMonitoringRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleConvertResponse",
    },
    "v2.GetSecurityMonitoringRuleHealth": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "includeLogCounts": {
            "type": "boolean",
            "format": "",
            },
        "includeFieldGates": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleHealthResponse",
    },
    "v2.GetSecurityMonitoringRuleHygieneAction": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleHygieneActionResponse",
    },
    "v2.RecordSecurityMonitoringRuleHygieneAction": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringRuleHygieneActionRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleHygieneActionResponse",
    },
    "v2.RestoreSecurityMonitoringRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityMonitoringRuleResponse",
    },
    "v2.TestExistingSecurityMonitoringRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringRuleTestRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringRuleTestResponse",
    },
    "v2.GetRuleVersionHistory": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GetRuleVersionHistoryResponse",
    },
    "v2.ListSampleLogGenerationSubscriptions": {
        "status": {
            "type": "SampleLogGenerationSubscriptionsStatusFilter",
            "format": "",
            },
        "startTimestamp": {
            "type": "Date",
            "format": "date-time",
            },
        "endTimestamp": {
            "type": "Date",
            "format": "date-time",
            },
        "operationResponseType": "SampleLogGenerationSubscriptionsResponse",
    },
    "v2.CreateSampleLogGenerationSubscription": {
        "body": {
            "type": "SampleLogGenerationSubscriptionCreateRequest",
            "format": "",
            },
        "operationResponseType": "SampleLogGenerationSubscriptionResponse",
    },
    "v2.BulkCreateSampleLogGenerationSubscriptions": {
        "body": {
            "type": "SampleLogGenerationBulkSubscriptionRequest",
            "format": "",
            },
        "operationResponseType": "SampleLogGenerationBulkSubscriptionResponse",
    },
    "v2.DeleteSampleLogGenerationSubscription": {
        "contentPackId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SampleLogGenerationSubscriptionResponse",
    },
    "v2.ListSignalGroupingStrategies": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterStrategyType": {
            "type": "SignalGroupingStrategyType",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterId": {
            "type": "string",
            "format": "",
            },
        "filterUpdatedAtFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterUpdatedAtTo": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "SignalGroupingStrategySort",
            "format": "",
            },
        "operationResponseType": "SignalGroupingStrategyListResponse",
    },
    "v2.CreateSignalGroupingStrategy": {
        "body": {
            "type": "SignalGroupingStrategyCreateRequest",
            "format": "",
            },
        "operationResponseType": "SignalGroupingStrategyResponse",
    },
    "v2.GetSignalGroupingStrategy": {
        "strategyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SignalGroupingStrategyResponse",
    },
    "v2.DeleteSignalGroupingStrategy": {
        "strategyId": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSignalGroupingStrategy": {
        "strategyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SignalGroupingStrategyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SignalGroupingStrategyResponse",
    },
    "v2.GetSignalGroupingStrategyConfiguration": {
        "strategyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SignalGroupingStrategyConfigurationResponse",
    },
    "v2.UpdateSignalGroupingStrategyConfiguration": {
        "strategyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SignalGroupingStrategyConfigurationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SignalGroupingStrategyConfigurationResponse",
    },
    "v2.DeleteSignalGroupingStrategyConfiguration": {
        "strategyId": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityMonitoringSignals": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "SecurityMonitoringSignalsSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "SecurityMonitoringSignalsListResponse",
    },
    "v2.BulkEditSecurityMonitoringSignalsAssignee": {
        "body": {
            "type": "SecurityMonitoringSignalsBulkAssigneeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalsBulkTriageUpdateResponse",
    },
    "v2.BulkEditSecurityMonitoringSignalsState": {
        "body": {
            "type": "SecurityMonitoringSignalsBulkStateUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalsBulkTriageUpdateResponse",
    },
    "v2.BulkEditSecurityMonitoringSignals": {
        "body": {
            "type": "SecurityMonitoringSignalsBulkUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalsBulkTriageUpdateResponse",
    },
    "v2.SearchSecurityMonitoringSignals": {
        "body": {
            "type": "SecurityMonitoringSignalListRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalsListResponse",
    },
    "v2.GetSecurityMonitoringSignal": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalResponse",
    },
    "v2.EditSecurityMonitoringSignalAssignee": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringSignalAssigneeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalTriageUpdateResponse",
    },
    "v2.GetSignalEntities": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "SignalEntitiesResponse",
    },
    "v2.EditSecurityMonitoringSignalIncidents": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringSignalIncidentsUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalTriageUpdateResponse",
    },
    "v2.GetInvestigationLogQueriesMatchingSignal": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalSuggestedActionsResponse",
    },
    "v2.EditSecurityMonitoringSignalState": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringSignalStateUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalTriageUpdateResponse",
    },
    "v2.GetSuggestedActionsMatchingSignal": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalSuggestedActionsResponse",
    },
    "v2.EditSecurityMonitoringSignal": {
        "signalId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringSignalUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalTriageUpdateResponse",
    },
    "v2.BulkExportSecurityMonitoringTerraformResources": {
        "resourceType": {
            "type": "SecurityMonitoringTerraformResourceType",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringTerraformBulkExportRequest",
            "format": "",
            },
        "operationResponseType": "HttpFile",
    },
    "v2.ConvertSecurityMonitoringTerraformResource": {
        "resourceType": {
            "type": "SecurityMonitoringTerraformResourceType",
            "format": "",
            },
        "body": {
            "type": "SecurityMonitoringTerraformConvertRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringTerraformExportResponse",
    },
    "v2.ExportSecurityMonitoringTerraformResource": {
        "resourceType": {
            "type": "SecurityMonitoringTerraformResourceType",
            "format": "",
            },
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringTerraformExportResponse",
    },
    "v2.ListSecurityMonitoringHistsignals": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "SecurityMonitoringSignalsSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "SecurityMonitoringSignalsListResponse",
    },
    "v2.SearchSecurityMonitoringHistsignals": {
        "body": {
            "type": "SecurityMonitoringSignalListRequest",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalsListResponse",
    },
    "v2.GetSecurityMonitoringHistsignal": {
        "histsignalId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityMonitoringSignalResponse",
    },
    "v2.ListHistoricalJobs": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListHistoricalJobsResponse",
    },
    "v2.RunHistoricalJob": {
        "body": {
            "type": "RunHistoricalJobRequest",
            "format": "",
            },
        "operationResponseType": "JobCreateResponse",
    },
    "v2.ConvertJobResultToSignal": {
        "body": {
            "type": "ConvertJobResultsToSignalsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetHistoricalJob": {
        "jobId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HistoricalJobResponse",
    },
    "v2.DeleteHistoricalJob": {
        "jobId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CancelHistoricalJob": {
        "jobId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetSecurityMonitoringHistsignalsByJobId": {
        "jobId": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "SecurityMonitoringSignalsSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "SecurityMonitoringSignalsListResponse",
    },
    "v2.ListStaticAnalysisCodegenRulesets": {
        "operationResponseType": "SastRulesetsResponse",
    },
    "v2.GetStaticAnalysisDefaultRulesets": {
        "language": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DefaultRulesetsPerLanguageResponse",
    },
    "v2.ListMultipleRulesets": {
        "body": {
            "type": "GetMultipleRulesetsRequest",
            "format": "",
            },
        "operationResponseType": "GetMultipleRulesetsResponse",
    },
    "v2.GetStaticAnalysisRuleset": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "includeTests": {
            "type": "boolean",
            "format": "",
            },
        "includeTestingRules": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SastRulesetResponse",
    },
    "v2.GetSecretsRules": {
        "operationResponseType": "SecretRuleArray",
    },
    "v2.CreateStaticAnalysisServerAnalysis": {
        "body": {
            "type": "AnalysisRequest",
            "format": "",
            },
        "operationResponseType": "AnalysisResponse",
    },
    "v2.CreateStaticAnalysisAst": {
        "body": {
            "type": "GetAstRequest",
            "format": "",
            },
        "operationResponseType": "GetAstResponse",
    },
    "v2.GetStaticAnalysisNodeTypes": {
        "language": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "NodeTypesResponse",
    },
    "v2.GetStaticAnalysisTreeSitterWasm": {
        "file": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HttpFile",
    },
    "v2.UpsertSyncConfig": {
        "body": {
            "type": "UpsertCloudInventorySyncConfigRequest",
            "format": "",
            },
        "operationResponseType": "CloudInventorySyncConfigResponse",
    },
    "v2.DeleteSyncConfig": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetCodeCoverageBranchSummary": {
        "body": {
            "type": "BranchCoverageSummaryRequest",
            "format": "",
            },
        "operationResponseType": "CoverageSummaryResponse",
    },
    "v2.GetCodeCoverageCommitSummary": {
        "body": {
            "type": "CommitCoverageSummaryRequest",
            "format": "",
            },
        "operationResponseType": "CoverageSummaryResponse",
    },
    "v2.GetCodeCoverageFiles": {
        "body": {
            "type": "FilesCoverageRequest",
            "format": "",
            },
        "operationResponseType": "FilesCoverageResponse",
    },
    "v2.GetCodeCoveragePRSummary": {
        "body": {
            "type": "PRCoverageSummaryRequest",
            "format": "",
            },
        "operationResponseType": "CoverageSummaryResponse",
    },
    "v2.GetRuleBasedView": {
        "to": {
            "type": "number",
            "format": "int64",
            },
        "framework": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "queryFindingsWithoutFrameworkVersion": {
            "type": "boolean",
            "format": "",
            },
        "includeRulesWithoutFindings": {
            "type": "boolean",
            "format": "",
            },
        "isCustom": {
            "type": "boolean",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RuleBasedViewResponse",
    },
    "v2.ListContainerImages": {
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "groupBy": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ContainerImagesResponse",
    },
    "v2.ListContainers": {
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "groupBy": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ContainersResponse",
    },
    "v2.GetCostAccountFilters": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AccountFiltersResponse",
    },
    "v2.UpdateCostAccountFilters": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "AccountFiltersPatchRequest",
            "format": "",
            },
        "operationResponseType": "AccountFiltersResponse",
    },
    "v2.ListCostAnomalies": {
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "minAnomalousThreshold": {
            "type": "string",
            "format": "",
            },
        "minCostThreshold": {
            "type": "string",
            "format": "",
            },
        "dismissalCause": {
            "type": "string",
            "format": "",
            },
        "orderBy": {
            "type": "string",
            "format": "",
            },
        "order": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "providerIds": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "CostAnomaliesResponse",
    },
    "v2.GetCostAnomaly": {
        "anomalyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostAnomalyResponse",
    },
    "v2.ListCustomAllocationRules": {
        "operationResponseType": "ArbitraryRuleResponseArray",
    },
    "v2.CreateCustomAllocationRule": {
        "body": {
            "type": "ArbitraryCostUpsertRequest",
            "format": "",
            },
        "operationResponseType": "ArbitraryRuleResponse",
    },
    "v2.ReorderCustomAllocationRules": {
        "body": {
            "type": "ReorderRuleResourceArray",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListCustomAllocationRulesStatus": {
        "operationResponseType": "ArbitraryRuleStatusResponseArray",
    },
    "v2.GetCustomAllocationRule": {
        "ruleId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ArbitraryRuleResponse",
    },
    "v2.DeleteCustomAllocationRule": {
        "ruleId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCustomAllocationRule": {
        "ruleId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "ArbitraryCostUpsertRequest",
            "format": "",
            },
        "operationResponseType": "ArbitraryRuleResponse",
    },
    "v2.ListCostAWSCURConfigs": {
        "operationResponseType": "AwsCURConfigsResponse",
    },
    "v2.CreateCostAWSCURConfig": {
        "body": {
            "type": "AwsCURConfigPostRequest",
            "format": "",
            },
        "operationResponseType": "AwsCurConfigResponse",
    },
    "v2.GetCostAWSCURConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AwsCurConfigResponse",
    },
    "v2.DeleteCostAWSCURConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCostAWSCURConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "AwsCURConfigPatchRequest",
            "format": "",
            },
        "operationResponseType": "AwsCURConfigsResponse",
    },
    "v2.ListCostAzureUCConfigs": {
        "operationResponseType": "AzureUCConfigsResponse",
    },
    "v2.CreateCostAzureUCConfigs": {
        "body": {
            "type": "AzureUCConfigPostRequest",
            "format": "",
            },
        "operationResponseType": "AzureUCConfigPairsResponse",
    },
    "v2.GetCostAzureUCConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "UCConfigPair",
    },
    "v2.DeleteCostAzureUCConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCostAzureUCConfigs": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "AzureUCConfigPatchRequest",
            "format": "",
            },
        "operationResponseType": "AzureUCConfigPairsResponse",
    },
    "v2.UpsertBudget": {
        "body": {
            "type": "BudgetWithEntries",
            "format": "",
            },
        "operationResponseType": "BudgetWithEntries",
    },
    "v2.ValidateCsvBudget": {
        "operationResponseType": "ValidationResponse",
    },
    "v2.UpsertCustomForecast": {
        "body": {
            "type": "CustomForecastUpsertRequest",
            "format": "",
            },
        "operationResponseType": "CustomForecastResponse",
    },
    "v2.ValidateBudget": {
        "body": {
            "type": "BudgetValidationRequest",
            "format": "",
            },
        "operationResponseType": "BudgetValidationResponse",
    },
    "v2.GetBudget": {
        "budgetId": {
            "type": "string",
            "format": "",
            },
        "actual": {
            "type": "boolean",
            "format": "",
            },
        "forecast": {
            "type": "boolean",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "BudgetWithEntries",
    },
    "v2.DeleteBudget": {
        "budgetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetCustomForecast": {
        "budgetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomForecastResponse",
    },
    "v2.DeleteCustomForecast": {
        "budgetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListBudgets": {
        "operationResponseType": "BudgetArray",
    },
    "v2.ListCostCloudAccountsV2": {
        "filterCloud": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudCostAccountsResponse",
    },
    "v2.GetCommitmentsCommitmentList": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "commitmentType": {
            "type": "CommitmentsCommitmentType",
            "format": "",
            },
        "operationResponseType": "CommitmentsListResponse",
    },
    "v2.GetCommitmentsCoverageScalar": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CommitmentsCoverageScalarResponse",
    },
    "v2.GetCommitmentsCoverageTimeseries": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CommitmentsCoverageTimeseriesResponse",
    },
    "v2.GetCommitmentsOnDemandHotspotsScalar": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CommitmentsOnDemandHotspotsScalarResponse",
    },
    "v2.GetCommitmentsSavingsScalar": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CommitmentsSavingsScalarResponse",
    },
    "v2.GetCommitmentsSavingsTimeseries": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CommitmentsSavingsTimeseriesResponse",
    },
    "v2.GetCommitmentsUtilizationScalar": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "commitmentType": {
            "type": "CommitmentsCommitmentType",
            "format": "",
            },
        "operationResponseType": "CommitmentsUtilizationScalarResponse",
    },
    "v2.GetCommitmentsUtilizationTimeseries": {
        "provider": {
            "type": "CommitmentsProvider",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "productScope": {
            "type": "CommitmentsProductScope",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "end": {
            "type": "number",
            "format": "int64",
            },
        "filterBy": {
            "type": "string",
            "format": "",
            },
        "commitmentType": {
            "type": "CommitmentsCommitmentType",
            "format": "",
            },
        "operationResponseType": "CommitmentsUtilizationTimeseriesResponse",
    },
    "v2.ListCustomCostsFiles": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "filterStatus": {
            "type": "string",
            "format": "",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterProvider": {
            "type": "Array<string>",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomCostsFileListResponse",
    },
    "v2.UploadCustomCostsFile": {
        "aiProvider": {
            "type": "boolean",
            "format": "",
            },
        "body": {
            "type": "Array<CustomCostsFileLineItem>",
            "format": "",
            },
        "operationResponseType": "CustomCostsFileUploadResponse",
    },
    "v2.GetCustomCostsFile": {
        "fileId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomCostsFileGetResponse",
    },
    "v2.DeleteCustomCostsFile": {
        "fileId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCustomCostsFile": {
        "fileId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CustomCostsFileUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CustomCostsFileUploadResponse",
    },
    "v2.ListCostGCPUsageCostConfigs": {
        "operationResponseType": "GCPUsageCostConfigsResponse",
    },
    "v2.CreateCostGCPUsageCostConfig": {
        "body": {
            "type": "GCPUsageCostConfigPostRequest",
            "format": "",
            },
        "operationResponseType": "GCPUsageCostConfigResponse",
    },
    "v2.GetCostGCPUsageCostConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GcpUcConfigResponse",
    },
    "v2.DeleteCostGCPUsageCostConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCostGCPUsageCostConfig": {
        "cloudAccountId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "GCPUsageCostConfigPatchRequest",
            "format": "",
            },
        "operationResponseType": "GCPUsageCostConfigResponse",
    },
    "v2.ListCostOCIConfigs": {
        "operationResponseType": "OCIConfigsResponse",
    },
    "v2.SearchCostRecommendations": {
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "pageToken": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RecommendationsFilterRequest",
            "format": "",
            },
        "operationResponseType": "CostRecommendationArray",
    },
    "v2.AggregateCostRecommendations": {
        "body": {
            "type": "RecommendationsAggregateRequest",
            "format": "",
            },
        "operationResponseType": "RecommendationsAggregateResponse",
    },
    "v2.ListCostTagDescriptions": {
        "filterCloud": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostTagDescriptionsResponse",
    },
    "v2.GetCostTagDescriptionByKey": {
        "tagKey": {
            "type": "string",
            "format": "",
            },
        "filterCloud": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostTagDescriptionResponse",
    },
    "v2.UpsertCostTagDescriptionByKey": {
        "tagKey": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CostTagDescriptionUpsertRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteCostTagDescriptionByKey": {
        "tagKey": {
            "type": "string",
            "format": "",
            },
        "cloud": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GenerateCostTagDescriptionByKey": {
        "tagKey": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GenerateCostTagDescriptionResponse",
    },
    "v2.ListCostTagKeys": {
        "filterMetric": {
            "type": "string",
            "format": "",
            },
        "filterTags": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "CostTagKeysResponse",
    },
    "v2.GetCostTagKey": {
        "tagKey": {
            "type": "string",
            "format": "",
            },
        "filterMetric": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "CostTagKeyResponse",
    },
    "v2.ListCostTagMetadata": {
        "filterMonth": {
            "type": "string",
            "format": "",
            },
        "filterProvider": {
            "type": "string",
            "format": "",
            },
        "filterMetric": {
            "type": "string",
            "format": "",
            },
        "filterTagKey": {
            "type": "string",
            "format": "",
            },
        "filterDaily": {
            "type": "CostTagMetadataDailyFilter",
            "format": "",
            },
        "operationResponseType": "CostTagKeyMetadataResponse",
    },
    "v2.GetCostTagMetadataCurrency": {
        "filterMonth": {
            "type": "string",
            "format": "",
            },
        "filterProvider": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostCurrencyResponse",
    },
    "v2.ListCostTagMetadataMetrics": {
        "filterMonth": {
            "type": "string",
            "format": "",
            },
        "filterProvider": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostMetricsResponse",
    },
    "v2.ListCostTagMetadataMonths": {
        "filterProvider": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostTagMetadataMonthsResponse",
    },
    "v2.ListCostTagMetadataOrchestrators": {
        "filterMonth": {
            "type": "string",
            "format": "",
            },
        "filterProvider": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostOrchestratorsResponse",
    },
    "v2.ListCostTagKeySources": {
        "filterMonth": {
            "type": "string",
            "format": "",
            },
        "filterProvider": {
            "type": "string",
            "format": "",
            },
        "filterMetric": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CostTagKeySourcesResponse",
    },
    "v2.ListCostTags": {
        "filterMetric": {
            "type": "string",
            "format": "",
            },
        "filterMatch": {
            "type": "string",
            "format": "",
            },
        "filterTags": {
            "type": "Array<string>",
            "format": "",
            },
        "filterTagKeys": {
            "type": "Array<string>",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "CostTagsResponse",
    },
    "v2.ListUnitCosts": {
        "operationResponseType": "UnitCostsResponse",
    },
    "v2.CreateUnitCost": {
        "body": {
            "type": "UnitCostCreateRequest",
            "format": "",
            },
        "operationResponseType": "UnitCostResponse",
    },
    "v2.GetUnitCost": {
        "unitCostId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "UnitCostResponse",
    },
    "v2.UpdateUnitCost": {
        "unitCostId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UnitCostUpdateRequest",
            "format": "",
            },
        "operationResponseType": "UnitCostResponse",
    },
    "v2.DeleteUnitCost": {
        "unitCostId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTagPipelinesRulesets": {
        "operationResponseType": "RulesetRespArray",
    },
    "v2.CreateTagPipelinesRuleset": {
        "body": {
            "type": "CreateRulesetRequest",
            "format": "",
            },
        "operationResponseType": "RulesetResp",
    },
    "v2.ReorderTagPipelinesRulesets": {
        "body": {
            "type": "ReorderRulesetResourceArray",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTagPipelinesRulesetsStatus": {
        "operationResponseType": "RulesetStatusRespArray",
    },
    "v2.ValidateQuery": {
        "body": {
            "type": "RulesValidateQueryRequest",
            "format": "",
            },
        "operationResponseType": "RulesValidateQueryResponse",
    },
    "v2.GetTagPipelinesRuleset": {
        "rulesetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RulesetResp",
    },
    "v2.DeleteTagPipelinesRuleset": {
        "rulesetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTagPipelinesRuleset": {
        "rulesetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateRulesetRequest",
            "format": "",
            },
        "operationResponseType": "RulesetResp",
    },
    "v2.GetActiveBillingDimensions": {
        "operationResponseType": "ActiveBillingDimensionsResponse",
    },
    "v2.GetMonthlyCostAttribution": {
        "startMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "endMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "fields": {
            "type": "string",
            "format": "",
            },
        "sortDirection": {
            "type": "SortDirection",
            "format": "",
            },
        "sortName": {
            "type": "string",
            "format": "",
            },
        "tagBreakdownKeys": {
            "type": "string",
            "format": "",
            },
        "nextRecordId": {
            "type": "string",
            "format": "",
            },
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "MonthlyCostAttributionResponse",
    },
    "v2.ListTemporaryGrantRequests": {
        "filterStatus": {
            "type": "TemporaryGrantRequestStatus",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "uuid",
            },
        "filterRequestedByUserId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "TemporaryGrantRequestListResponse",
    },
    "v2.GetTemporaryGrantRequest": {
        "requestId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "TemporaryGrantRequestResponse",
    },
    "v2.UpdateTemporaryGrantRequest": {
        "requestId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "TemporaryGrantRequestDecisionRequest",
            "format": "",
            },
        "operationResponseType": "TemporaryGrantRequestResponse",
    },
    "v2.DeleteRequestedTemporaryGrant": {
        "requestId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.GetBillingDimensionMapping": {
        "filterMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "filterView": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "BillingDimensionsMappingResponse",
    },
    "v2.GetCostByOrg": {
        "startMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "endMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "operationResponseType": "CostByOrgResponse",
    },
    "v2.GetEstimatedCostByOrg": {
        "view": {
            "type": "string",
            "format": "",
            },
        "startMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "endMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "startDate": {
            "type": "Date",
            "format": "date-time",
            },
        "endDate": {
            "type": "Date",
            "format": "date-time",
            },
        "costAggregation": {
            "type": "CostAggregationType",
            "format": "",
            },
        "includeConnectedAccounts": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "CostByOrgResponse",
    },
    "v2.GetHistoricalCostByOrg": {
        "startMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "view": {
            "type": "string",
            "format": "",
            },
        "endMonth": {
            "type": "Date",
            "format": "date-time",
            },
        "includeConnectedAccounts": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "CostByOrgResponse",
    },
    "v2.GetHourlyUsage": {
        "filterTimestampStart": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTimestampEnd": {
            "type": "Date",
            "format": "date-time",
            },
        "filterProductFamilies": {
            "type": "string",
            "format": "",
            },
        "filterIncludeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "filterIncludeConnectedAccounts": {
            "type": "boolean",
            "format": "",
            },
        "filterIncludeBreakdown": {
            "type": "boolean",
            "format": "",
            },
        "filterVersions": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "pageNextRecordId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HourlyUsageResponse",
    },
    "v2.GetUsageMonthlyResources": {
        "filterBillingDimension": {
            "type": "string",
            "format": "",
            },
        "filterMonth": {
            "type": "string",
            "format": "",
            },
        "filterView": {
            "type": "MonthlyResourcesView",
            "format": "",
            },
        "filterIncludeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageNextRecordId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MonthlyResourcesResponse",
    },
    "v2.GetProjectedCost": {
        "view": {
            "type": "string",
            "format": "",
            },
        "includeConnectedAccounts": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ProjectedCostResponse",
    },
    "v2.ListQuotas": {
        "quotaNamespace": {
            "type": "string",
            "format": "",
            },
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "UsageQuotasListResponse",
    },
    "v2.CreateQuotas": {
        "quotaNamespace": {
            "type": "string",
            "format": "",
            },
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "createOnly": {
            "type": "boolean",
            "format": "",
            },
        "body": {
            "type": "UsageQuotasCreateRequest",
            "format": "",
            },
        "operationResponseType": "UsageQuotasBulkResponse",
    },
    "v2.GetQuota": {
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "quotaNamespace": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UsageQuotaResponse",
    },
    "v2.DeleteQuota": {
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "quotaNamespace": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateQuota": {
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "quotaNamespace": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UsageQuotaUpdateRequest",
            "format": "",
            },
        "operationResponseType": "UsageQuotaResponse",
    },
    "v2.DeletePendingQuota": {
        "includeDescendants": {
            "type": "boolean",
            "format": "",
            },
        "quotaNamespace": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetUsageSummaryAvailableFields": {
        "operationResponseType": "UsageSummaryAvailableFieldsResponse",
    },
    "v2.ListMyTemporaryGrantRequests": {
        "filterStatus": {
            "type": "TemporaryGrantRequestStatus",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "TemporaryGrantRequestListResponse",
    },
    "v2.CreateTemporaryGrantRequest": {
        "body": {
            "type": "TemporaryGrantRequestCreateRequest",
            "format": "",
            },
        "operationResponseType": "TemporaryGrantRequestResponse",
    },
    "v2.GetMyTemporaryGrantRequest": {
        "requestId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "TemporaryGrantRequestResponse",
    },
    "v2.DeleteTemporaryGrantRequest": {
        "requestId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.GetUsageAttributionTypes": {
        "operationResponseType": "UsageAttributionTypesResponse",
    },
    "v2.ListAllCSMAgents": {
        "page": {
            "type": "number",
            "format": "int32",
            },
        "size": {
            "type": "number",
            "format": "int32",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "orderDirection": {
            "type": "OrderDirection",
            "format": "",
            },
        "operationResponseType": "CsmAgentsResponse",
    },
    "v2.ListAllCSMServerlessAgents": {
        "page": {
            "type": "number",
            "format": "int32",
            },
        "size": {
            "type": "number",
            "format": "int32",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "orderDirection": {
            "type": "OrderDirection",
            "format": "",
            },
        "operationResponseType": "CsmAgentsResponse",
    },
    "v2.GetCSMCloudAccountsCoverageAnalysis": {
        "operationResponseType": "CsmCloudAccountsCoverageAnalysisResponse",
    },
    "v2.GetCSMHostsAndContainersCoverageAnalysis": {
        "operationResponseType": "CsmHostsAndContainersCoverageAnalysisResponse",
    },
    "v2.GetCSMServerlessCoverageAnalysis": {
        "operationResponseType": "CsmServerlessCoverageAnalysisResponse",
    },
    "v2.GetOwnershipSettings": {
        "operationResponseType": "OwnershipSettingsResponse",
    },
    "v2.PostOwnershipSettings": {
        "body": {
            "type": "OwnershipSettingsRequest",
            "format": "",
            },
        "operationResponseType": "OwnershipSettingsResponse",
    },
    "v2.GetOwnershipUntaggedFindings": {
        "operationResponseType": "OwnershipUntaggedFindingsResponse",
    },
    "v2.ListOwnershipInferences": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OwnershipInferenceListResponse",
    },
    "v2.ListOwnershipHistory": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "cursor": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "OwnershipHistoryResponse",
    },
    "v2.GetOwnershipInference": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "ownerType": {
            "type": "OwnershipOwnerType",
            "format": "",
            },
        "ifNoneMatch": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OwnershipInferenceResponse",
    },
    "v2.GetOwnershipEvidence": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "ownerType": {
            "type": "OwnershipOwnerType",
            "format": "",
            },
        "ifNoneMatch": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OwnershipEvidenceResponse",
    },
    "v2.CreateOwnershipFeedback": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "ownerType": {
            "type": "OwnershipOwnerType",
            "format": "",
            },
        "body": {
            "type": "OwnershipFeedbackRequest",
            "format": "",
            },
        "operationResponseType": "OwnershipFeedbackResponse",
    },
    "v2.ListOwnershipHistoryByOwnerType": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "ownerType": {
            "type": "OwnershipOwnerType",
            "format": "",
            },
        "cursor": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "OwnershipHistoryResponse",
    },
    "v2.ListCSMAgentlessHosts": {
        "page": {
            "type": "number",
            "format": "int32",
            },
        "size": {
            "type": "number",
            "format": "int32",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CsmAgentlessHostsResponse",
    },
    "v2.GetCSMAgentlessHostFacetInfo": {
        "facet": {
            "type": "string",
            "format": "",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CsmHostFacetInfoResponse",
    },
    "v2.ListCSMAgentlessHostFacets": {
        "operationResponseType": "CsmAgentlessHostFacetsResponse",
    },
    "v2.ListCSMUnifiedHosts": {
        "page": {
            "type": "number",
            "format": "int32",
            },
        "size": {
            "type": "number",
            "format": "int32",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CsmUnifiedHostsResponse",
    },
    "v2.GetCSMUnifiedHostFacetInfo": {
        "facet": {
            "type": "string",
            "format": "",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CsmHostFacetInfoResponse",
    },
    "v2.ListCSMUnifiedHostFacets": {
        "operationResponseType": "CsmUnifiedHostFacetsResponse",
    },
    "v2.GetDashboardListItems": {
        "dashboardListId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "DashboardListItems",
    },
    "v2.UpdateDashboardListItems": {
        "dashboardListId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "DashboardListUpdateItemsRequest",
            "format": "",
            },
        "operationResponseType": "DashboardListUpdateItemsResponse",
    },
    "v2.CreateDashboardListItems": {
        "dashboardListId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "DashboardListAddItemsRequest",
            "format": "",
            },
        "operationResponseType": "DashboardListAddItemsResponse",
    },
    "v2.DeleteDashboardListItems": {
        "dashboardListId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "DashboardListDeleteItemsRequest",
            "format": "",
            },
        "operationResponseType": "DashboardListDeleteItemsResponse",
    },
    "v2.ListSharedDashboardsByDashboardId": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListSharedDashboardsResponse",
    },
    "v2.CreateDashboardSecureEmbed": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecureEmbedCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecureEmbedCreateResponse",
    },
    "v2.GetDashboardSecureEmbed": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "token": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecureEmbedGetResponse",
    },
    "v2.DeleteDashboardSecureEmbed": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "token": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateDashboardSecureEmbed": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "token": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecureEmbedUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecureEmbedUpdateResponse",
    },
    "v2.ListDashboardsUsage": {
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "filterEditedBefore": {
            "type": "string",
            "format": "",
            },
        "filterViewedBefore": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListDashboardsUsageResponse",
    },
    "v2.GetDashboardUsage": {
        "dashboardId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DashboardUsageResponse",
    },
    "v2.GetDataObservabilityMonitorRunStatus": {
        "runId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetDataObservabilityMonitorRunStatusResponse",
    },
    "v2.RunDataObservabilityMonitor": {
        "monitorId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "RunDataObservabilityMonitorResponse",
    },
    "v2.GetAllDatasets": {
        "operationResponseType": "DatasetResponseMulti",
    },
    "v2.CreateDataset": {
        "body": {
            "type": "DatasetCreateRequest",
            "format": "",
            },
        "operationResponseType": "DatasetResponseSingle",
    },
    "v2.GetDataset": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DatasetResponseSingle",
    },
    "v2.UpdateDataset": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DatasetUpdateRequest",
            "format": "",
            },
        "operationResponseType": "DatasetResponseSingle",
    },
    "v2.DeleteDataset": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ExecuteDdsqlTabularQuery": {
        "body": {
            "type": "DdsqlTabularQueryRequest",
            "format": "",
            },
        "operationResponseType": "DdsqlTabularQueryResponse",
    },
    "v2.FetchDdsqlTabularQuery": {
        "body": {
            "type": "DdsqlTabularQueryFetchRequest",
            "format": "",
            },
        "operationResponseType": "DdsqlTabularQueryResponse",
    },
    "v2.CreateDataDeletionRequest": {
        "product": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateDataDeletionRequestBody",
            "format": "",
            },
        "operationResponseType": "CreateDataDeletionResponseBody",
    },
    "v2.GetDataDeletionRequests": {
        "nextPage": {
            "type": "string",
            "format": "",
            },
        "product": {
            "type": "string",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "status": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GetDataDeletionsResponseBody",
    },
    "v2.CancelDataDeletionRequest": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CancelDataDeletionResponseBody",
    },
    "v2.CreateJourney": {
        "body": {
            "type": "DemJourneyCreateRequest",
            "format": "",
            },
        "operationResponseType": "DemJourneyResponse",
    },
    "v2.DeleteIgnoredInferredJourney": {
        "journeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.SearchInferredJourneys": {
        "status": {
            "type": "DemInferredJourneyStatus",
            "format": "",
            },
        "q": {
            "type": "string",
            "format": "",
            },
        "appId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DemSearchInferredJourneysResponse",
    },
    "v2.IgnoreInferredJourney": {
        "journeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.SearchJourneys": {
        "query": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "creator": {
            "type": "string",
            "format": "",
            },
        "team": {
            "type": "string",
            "format": "",
            },
        "appId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DemJourneysListResponse",
    },
    "v2.BatchGetJourneysByTestSuiteIDs": {
        "body": {
            "type": "DemBatchGetJourneysRequest",
            "format": "",
            },
        "operationResponseType": "DemJourneysListResponse",
    },
    "v2.UpdateJourneyVariant": {
        "variantId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DemVariantRequest",
            "format": "",
            },
        "operationResponseType": "DemVariantResponse",
    },
    "v2.DeleteJourneyVariant": {
        "variantId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetJourney": {
        "journeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DemJourneyResponse",
    },
    "v2.UpdateJourney": {
        "journeyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DemJourneyCreateRequest",
            "format": "",
            },
        "operationResponseType": "DemJourneyResponse",
    },
    "v2.DeleteJourney": {
        "journeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetJourneyRecommendedTests": {
        "journeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DemRecommendedTestsResponse",
    },
    "v2.CreateJourneyVariant": {
        "journeyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DemVariantRequest",
            "format": "",
            },
        "operationResponseType": "DemVariantResponse",
    },
    "v2.CreateTestSuiteForJourney": {
        "publicJourneyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DemCreateJourneyTestSuiteRequest",
            "format": "",
            },
        "operationResponseType": "DemJourneyTestSuiteResponse",
    },
    "v2.ListDeploymentGates": {
        "filterService": {
            "type": "string",
            "format": "",
            },
        "filterEnv": {
            "type": "string",
            "format": "",
            },
        "filterIdentifier": {
            "type": "string",
            "format": "",
            },
        "filterDryRun": {
            "type": "boolean",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "DeploymentGatesListResponse",
    },
    "v2.CreateDeploymentGate": {
        "body": {
            "type": "CreateDeploymentGateParams",
            "format": "",
            },
        "operationResponseType": "DeploymentGateResponse",
    },
    "v2.ListDeploymentGateEvaluations": {
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "filterService": {
            "type": "Array<string>",
            "format": "",
            },
        "filterEnv": {
            "type": "Array<string>",
            "format": "",
            },
        "filterIdentifier": {
            "type": "Array<string>",
            "format": "",
            },
        "filterStatus": {
            "type": "Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>",
            "format": "",
            },
        "filterDryRun": {
            "type": "boolean",
            "format": "",
            },
        "filterEvaluationId": {
            "type": "string",
            "format": "uuid",
            },
        "filterGateId": {
            "type": "string",
            "format": "uuid",
            },
        "filterVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeploymentGateEvaluationsResponse",
    },
    "v2.ListDeploymentRuleEvaluations": {
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "filterGateEvaluationId": {
            "type": "string",
            "format": "uuid",
            },
        "filterEvaluationId": {
            "type": "string",
            "format": "uuid",
            },
        "filterGateId": {
            "type": "string",
            "format": "uuid",
            },
        "filterRuleId": {
            "type": "string",
            "format": "uuid",
            },
        "filterService": {
            "type": "Array<string>",
            "format": "",
            },
        "filterEnv": {
            "type": "Array<string>",
            "format": "",
            },
        "filterIdentifier": {
            "type": "Array<string>",
            "format": "",
            },
        "filterVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "filterStatus": {
            "type": "Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>",
            "format": "",
            },
        "filterType": {
            "type": "Array<DeploymentGateRuleEvaluationType>",
            "format": "",
            },
        "filterDryRun": {
            "type": "boolean",
            "format": "",
            },
        "filterGateDryRun": {
            "type": "boolean",
            "format": "",
            },
        "filterName": {
            "type": "Array<string>",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeploymentGateRuleEvaluationsResponse",
    },
    "v2.GetDeploymentGateRules": {
        "gateId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeploymentGateRulesResponse",
    },
    "v2.CreateDeploymentRule": {
        "gateId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateDeploymentRuleParams",
            "format": "",
            },
        "operationResponseType": "DeploymentRuleResponse",
    },
    "v2.GetDeploymentRule": {
        "gateId": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeploymentRuleResponse",
    },
    "v2.UpdateDeploymentRule": {
        "gateId": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateDeploymentRuleParams",
            "format": "",
            },
        "operationResponseType": "DeploymentRuleResponse",
    },
    "v2.DeleteDeploymentRule": {
        "gateId": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetDeploymentGate": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeploymentGateResponse",
    },
    "v2.UpdateDeploymentGate": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateDeploymentGateParams",
            "format": "",
            },
        "operationResponseType": "DeploymentGateResponse",
    },
    "v2.DeleteDeploymentGate": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.TriggerDeploymentGatesEvaluation": {
        "body": {
            "type": "DeploymentGatesEvaluationRequest",
            "format": "",
            },
        "operationResponseType": "DeploymentGatesEvaluationResponse",
    },
    "v2.GetDeploymentGatesEvaluationResult": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "DeploymentGatesEvaluationResultResponse",
    },
    "v2.GetDomainAllowlist": {
        "operationResponseType": "DomainAllowlistResponse",
    },
    "v2.PatchDomainAllowlist": {
        "body": {
            "type": "DomainAllowlistRequest",
            "format": "",
            },
        "operationResponseType": "DomainAllowlistResponse",
    },
    "v2.ListDowntimes": {
        "currentOnly": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListDowntimesResponse",
    },
    "v2.CreateDowntime": {
        "body": {
            "type": "DowntimeCreateRequest",
            "format": "",
            },
        "operationResponseType": "DowntimeResponse",
    },
    "v2.GetDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "withRunAs": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "DowntimeResponse",
    },
    "v2.CancelDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DowntimeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "DowntimeResponse",
    },
    "v2.ListMonitorDowntimes": {
        "monitorId": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "MonitorDowntimeMatchResponse",
    },
    "v2.ListErrorTrackingSkipReasons": {
        "filterId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSource": {
            "type": "Array<ErrorTrackingIngestionSource>",
            "format": "",
            },
        "operationResponseType": "ErrorTrackingSkipReasonsResponse",
    },
    "v2.GetErrorTrackingIngestionSummary": {
        "filterFrom": {
            "type": "number",
            "format": "int64",
            },
        "filterTo": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterSource": {
            "type": "Array<ErrorTrackingIngestionSource>",
            "format": "",
            },
        "operationResponseType": "ErrorTrackingIngestionSummaryResponse",
    },
    "v2.SearchIssues": {
        "include": {
            "type": "Array<SearchIssuesIncludeQueryParameterItem>",
            "format": "",
            },
        "body": {
            "type": "IssuesSearchRequest",
            "format": "",
            },
        "operationResponseType": "IssuesSearchResponse",
    },
    "v2.GetIssue": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<GetIssueIncludeQueryParameterItem>",
            "format": "",
            },
        "filterSamplesBiases": {
            "type": "Array<IssueSampleBias>",
            "format": "",
            },
        "operationResponseType": "IssueResponse",
    },
    "v2.UpdateIssueAssignee": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IssueUpdateAssigneeRequest",
            "format": "",
            },
        "operationResponseType": "IssueResponse",
    },
    "v2.DeleteIssueAssignee": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetIssueImpact": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "number",
            "format": "int64",
            },
        "filterTo": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "IssueImpactResponse",
    },
    "v2.GetErrorTrackingIssueImpactedAccounts": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "number",
            "format": "int64",
            },
        "filterTo": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterSegmentIds": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSegmentNames": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSegmentOnly": {
            "type": "boolean",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "IssueImpactedAccountsResponse",
    },
    "v2.GetErrorTrackingIssueImpactedUsers": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "number",
            "format": "int64",
            },
        "filterTo": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterSegmentIds": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSegmentNames": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSegmentOnly": {
            "type": "boolean",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "IssueImpactedUsersResponse",
    },
    "v2.SnoozeIssue": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IssueSnoozeRequest",
            "format": "",
            },
        "operationResponseType": "IssueResponse",
    },
    "v2.UpdateIssueState": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IssueUpdateStateRequest",
            "format": "",
            },
        "operationResponseType": "IssueResponse",
    },
    "v2.AddErrorTrackingIssueTeamOwner": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IssueAddTeamOwnerRequest",
            "format": "",
            },
        "operationResponseType": "IssueResponse",
    },
    "v2.RemoveErrorTrackingIssueTeamOwner": {
        "issueId": {
            "type": "string",
            "format": "",
            },
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetEUDMDevices": {
        "bssid": {
            "type": "Array<string>",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeviceBaseArray",
    },
    "v2.GetEUDMDevice": {
        "deviceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DeviceDetails",
    },
    "v2.ListEvents": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "string",
            "format": "",
            },
        "filterTo": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "EventsSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "EventsListResponse",
    },
    "v2.CreateEvent": {
        "body": {
            "type": "EventCreateRequestPayload",
            "format": "",
            },
        "operationResponseType": "EventCreateResponsePayload",
    },
    "v2.SearchEvents": {
        "body": {
            "type": "EventsListRequest",
            "format": "",
            },
        "operationResponseType": "EventsListResponse",
    },
    "v2.GetEvent": {
        "eventId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "V2EventResponse",
    },
    "v2.GetEventPipelineOrder": {
        "operationResponseType": "EventPipelineOrderResponse",
    },
    "v2.UpdateEventPipelineOrder": {
        "body": {
            "type": "EventPipelineOrderUpdateRequest",
            "format": "",
            },
        "operationResponseType": "EventPipelineOrderResponse",
    },
    "v2.ListEventPipelines": {
        "operationResponseType": "EventPipelinesListResponse",
    },
    "v2.CreateEventPipeline": {
        "body": {
            "type": "EventPipelineCreateRequest",
            "format": "",
            },
        "operationResponseType": "EventPipelineResponse",
    },
    "v2.GetEventPipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "EventPipelineResponse",
    },
    "v2.UpdateEventPipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "EventPipelineUpdateRequest",
            "format": "",
            },
        "operationResponseType": "EventPipelineResponse",
    },
    "v2.DeleteEventPipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListExperiments": {
        "concludedSince": {
            "type": "Date",
            "format": "date-time",
            },
        "createdSince": {
            "type": "Date",
            "format": "date-time",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "protocolId": {
            "type": "Array<string>",
            "format": "",
            },
        "resultsUpdatedBefore": {
            "type": "Date",
            "format": "date-time",
            },
        "resultsUpdatedSince": {
            "type": "Date",
            "format": "date-time",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "status": {
            "type": "Array<string>",
            "format": "",
            },
        "tags": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "ExperimentsExperimentV2ListDTOArray",
    },
    "v2.CreateExperiment": {
        "body": {
            "type": "ExperimentsCreateExperimentV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsExperimentV2DTO",
    },
    "v2.ListBandits": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSubjectTypeId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterTags": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "ExperimentsBanditV2ListDTOArray",
    },
    "v2.CreateBandit": {
        "body": {
            "type": "ExperimentsCreateBanditV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsBanditV2DTO",
    },
    "v2.GetBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsBanditV2DTO",
    },
    "v2.DeleteBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.PatchBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsPatchBanditV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsBanditV2DTO",
    },
    "v2.PauseBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListBanditPolicies": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsBanditPolicyHistoryV2DTOArray",
    },
    "v2.RefreshBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "fullRefresh": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ExperimentsBanditRefreshV2DTO",
    },
    "v2.GetBanditResults": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "operationResponseType": "ExperimentsBanditResultsV2DTO",
    },
    "v2.ResumeBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.StartBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.StopBandit": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsStopBanditV2Request",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetBanditTrafficSummary": {
        "banditId": {
            "type": "string",
            "format": "uuid",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "operationResponseType": "ExperimentsBanditTrafficSummaryV2DTO",
    },
    "v2.ListExposureSQLModels": {
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "includeArchived": {
            "type": "boolean",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsExposureSQLModelV2DTOArray",
    },
    "v2.CreateExposureSQLModel": {
        "body": {
            "type": "ExperimentsCreateExposureSQLModelV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsExposureSQLModelV2DTO",
    },
    "v2.GetExposureSQLModel": {
        "exposureSqlModelId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "ExperimentsExposureSQLModelV2DTO",
    },
    "v2.UpdateExposureSQLModel": {
        "exposureSqlModelId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "body": {
            "type": "ExperimentsCreateExposureSQLModelV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsUpdateExposureSQLModelV2Response",
    },
    "v2.ArchiveExposureSQLModel": {
        "exposureSqlModelId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UnarchiveExposureSQLModel": {
        "exposureSqlModelId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListHoldouts": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "status": {
            "type": "Array<ExperimentsHoldoutFilterStatus>",
            "format": "",
            },
        "usesDatadogFeatureFlags": {
            "type": "boolean",
            "format": "",
            },
        "type": {
            "type": "Array<ExperimentsHoldoutFilterType>",
            "format": "",
            },
        "subjectTypeId": {
            "type": "Array<string>",
            "format": "",
            },
        "eligibleForExperimentId": {
            "type": "string",
            "format": "uuid",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsHoldoutV2DTOArray",
    },
    "v2.CreateHoldout": {
        "body": {
            "type": "ExperimentsCreateHoldoutV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsHoldoutV2DTO",
    },
    "v2.GetHoldout": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "ExperimentsHoldoutInclude",
            "format": "",
            },
        "operationResponseType": "ExperimentsHoldoutV2DTO",
    },
    "v2.DeleteHoldout": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateHoldout": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsUpdateHoldoutV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsHoldoutV2MutationResponse",
    },
    "v2.GetHoldoutAnalysisPlan": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsHoldoutAnalysisPlanV2Response",
    },
    "v2.UpdateHoldoutAnalysisPlan": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsHoldoutAnalysisPlanV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsHoldoutAnalysisPlanV2MutationResponse",
    },
    "v2.ListHoldoutExperiments": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ExperimentsCoveredExperimentV2DTOArray",
    },
    "v2.GetHoldoutResults": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "phase": {
            "type": "ExperimentsHoldoutResultsPhase",
            "format": "",
            },
        "operationResponseType": "ExperimentsHoldoutVariantResultsV2DTOArray",
    },
    "v2.RefreshHoldoutResults": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "fullRefresh": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ExperimentsHoldoutResultsRefreshV2DTO",
    },
    "v2.CancelHoldoutRun": {
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListMetricCollections": {
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricCollectionV2DTOArray",
    },
    "v2.CreateMetricCollection": {
        "body": {
            "type": "ExperimentsCreateMetricCollectionV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricCollectionV2DTO",
    },
    "v2.GetMetricCollection": {
        "metricCollectionId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsMetricCollectionV2DTO",
    },
    "v2.DeleteMetricCollection": {
        "metricCollectionId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateMetricCollection": {
        "metricCollectionId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsPatchMetricCollectionV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricCollectionV2DTO",
    },
    "v2.ListMetricSQLModels": {
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricSQLModelV2DTOArray",
    },
    "v2.CreateMetricSQLModel": {
        "body": {
            "type": "ExperimentsCreateMetricSQLModelV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricSQLModelV2DTO",
    },
    "v2.GetMetricSQLModel": {
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "metricSqlModelId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsMetricSQLModelV2DTO",
    },
    "v2.UpdateMetricSQLModel": {
        "metricSqlModelId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsCreateMetricSQLModelV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsUpdateMetricSQLModelV2Response",
    },
    "v2.ListMetrics": {
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricV2DTOArray",
    },
    "v2.CreateMetric": {
        "body": {
            "type": "ExperimentsCreateMetricV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricV2DTO",
    },
    "v2.GetMetric": {
        "include": {
            "type": "Array<string>",
            "format": "",
            },
        "metricId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsMetricV2DTO",
    },
    "v2.DeleteMetric": {
        "metricId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateMetric": {
        "metricId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsUpdateMetricV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsMetricV2DTO",
    },
    "v2.ListExperimentProtocols": {
        "filterStatus": {
            "type": "Array<ExperimentsPublicProtocolResponseDataAttributesStatus>",
            "format": "",
            },
        "filterPrimaryMetricId": {
            "type": "string",
            "format": "uuid",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterSubjectTypeId": {
            "type": "string",
            "format": "uuid",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsPublicProtocolListResponseArray",
    },
    "v2.CreateExperimentProtocol": {
        "body": {
            "type": "ExperimentsCreateExperimentProtocolRequest",
            "format": "",
            },
        "operationResponseType": "ExperimentsPublicProtocolResponse",
    },
    "v2.GetExperimentProtocol": {
        "protocolId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsPublicProtocolResponse",
    },
    "v2.ReplaceExperimentProtocol": {
        "protocolId": {
            "type": "string",
            "format": "uuid",
            },
        "expectedUpdatedAt": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ExperimentsReplaceExperimentProtocolRequest",
            "format": "",
            },
        "operationResponseType": "ExperimentsPublicProtocolResponse",
    },
    "v2.DeleteExperimentProtocol": {
        "protocolId": {
            "type": "string",
            "format": "uuid",
            },
        "expectedUpdatedAt": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.PatchExperimentProtocol": {
        "protocolId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsPatchExperimentProtocolRequest",
            "format": "",
            },
        "operationResponseType": "ExperimentsPublicProtocolResponse",
    },
    "v2.ArchiveExperimentProtocol": {
        "protocolId": {
            "type": "string",
            "format": "uuid",
            },
        "expectedUpdatedAt": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsPublicProtocolResponse",
    },
    "v2.PublishExperimentProtocol": {
        "protocolId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsPublicProtocolResponse",
    },
    "v2.RefreshExperimentResultsForOrg": {
        "fullRefresh": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ExperimentsRefreshExperimentResultsV2DTOArray",
    },
    "v2.ListSubjectTypes": {
        "include": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ExperimentsSubjectTypeV2DTOArray",
    },
    "v2.CreateSubjectType": {
        "body": {
            "type": "ExperimentsCreateSubjectTypeV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsSubjectTypeV2DTO",
    },
    "v2.GetSubjectType": {
        "include": {
            "type": "string",
            "format": "",
            },
        "subjectTypeId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsSubjectTypeV2DTO",
    },
    "v2.DeleteSubjectType": {
        "subjectTypeId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.PatchSubjectType": {
        "subjectTypeId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsPatchSubjectTypeV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsSubjectTypeV2DTO",
    },
    "v2.SetDefaultSubjectType": {
        "subjectTypeId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.GetExperiment": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsExperimentV2DTO",
    },
    "v2.DeleteExperiment": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.PatchExperiment": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsPatchExperimentV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsPatchExperimentV2Response",
    },
    "v2.GetExperimentAnalysisPlan": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsAnalysisPlanV2DTO",
    },
    "v2.UpdateExperimentAnalysisPlanAttributes": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsAnalysisPlanWriteV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsAnalysisPlanV2MutationResponse",
    },
    "v2.CancelExperiment": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsCancelExperimentV2Request",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ConcludeExperiment": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsConcludeExperimentV2Request",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetExperimentDiagnostics": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsExperimentDiagnosticsV2DTO",
    },
    "v2.ListExperimentHoldouts": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsExperimentHoldoutV2DTOArray",
    },
    "v2.UpdateExperimentHoldoutOrder": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsUpdateExperimentHoldoutOrderV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsExperimentHoldoutV2DTOArray",
    },
    "v2.AttachExperimentHoldout": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsAttachExperimentHoldoutV2Request",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DetachExperimentHoldout": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "holdoutId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListExperimentMetricGroups": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsExperimentMetricGroupV2DTOArray",
    },
    "v2.CreateExperimentMetricGroup": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsCreateExperimentMetricGroupV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsExperimentMetricGroupMutationV2",
    },
    "v2.CreateExperimentMetricGroupFromCollection": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "metricCollectionId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsExperimentMetricGroupMutationV2",
    },
    "v2.DeleteExperimentMetricGroup": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "metricGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateExperimentMetricGroup": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "metricGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsPatchExperimentMetricGroupV2Request",
            "format": "",
            },
        "operationResponseType": "ExperimentsExperimentMetricGroupMutationV2",
    },
    "v2.GetExperimentResults": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsVariantResultsV2DTOArray",
    },
    "v2.RefreshExperimentResults": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "fullRefresh": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ExperimentsRefreshExperimentResultsV2DTO",
    },
    "v2.StartExperiment": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ExperimentsStartExperimentV2Request",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetExperimentTrafficSummary": {
        "experimentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ExperimentsTrafficSummaryV2DTO",
    },
    "v2.ListFeatureFlags": {
        "key": {
            "type": "string",
            "format": "",
            },
        "isArchived": {
            "type": "boolean",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "tags": {
            "type": "Array<string>",
            "format": "",
            },
        "teams": {
            "type": "Array<string>",
            "format": "",
            },
        "productionStatus": {
            "type": "Array<FeatureFlagProductionStatus>",
            "format": "",
            },
        "distributionChannel": {
            "type": "FeatureFlagDistributionChannel",
            "format": "",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "valueType": {
            "type": "Array<ValueType>",
            "format": "",
            },
        "createdBy": {
            "type": "Array<string>",
            "format": "",
            },
        "flagIds": {
            "type": "Array<string>",
            "format": "",
            },
        "stalenessStatus": {
            "type": "FeatureFlagStalenessStatus",
            "format": "",
            },
        "savedFilterId": {
            "type": "string",
            "format": "uuid",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListFeatureFlagsResponse",
    },
    "v2.CreateFeatureFlag": {
        "creationSource": {
            "type": "FeatureFlagCreationSource",
            "format": "",
            },
        "body": {
            "type": "CreateFeatureFlagRequest",
            "format": "",
            },
        "operationResponseType": "FeatureFlagResponse",
    },
    "v2.ListFeatureFlagsEnvironments": {
        "name": {
            "type": "string",
            "format": "",
            },
        "key": {
            "type": "string",
            "format": "",
            },
        "ddEnv": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListEnvironmentsResponse",
    },
    "v2.CreateFeatureFlagsEnvironment": {
        "body": {
            "type": "CreateEnvironmentRequest",
            "format": "",
            },
        "operationResponseType": "EnvironmentResponse",
    },
    "v2.GetFeatureFlagsEnvironment": {
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "EnvironmentResponse",
    },
    "v2.UpdateFeatureFlagsEnvironment": {
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateEnvironmentRequest",
            "format": "",
            },
        "operationResponseType": "EnvironmentResponse",
    },
    "v2.DeleteFeatureFlagsEnvironment": {
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.PauseExposureSchedule": {
        "exposureScheduleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AllocationExposureScheduleResponse",
    },
    "v2.ResumeExposureSchedule": {
        "exposureScheduleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AllocationExposureScheduleResponse",
    },
    "v2.StartExposureSchedule": {
        "exposureScheduleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AllocationExposureScheduleResponse",
    },
    "v2.StopExposureSchedule": {
        "exposureScheduleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "AllocationExposureScheduleResponse",
    },
    "v2.ListFeatureFlagHistory": {
        "startDate": {
            "type": "Date",
            "format": "date-time",
            },
        "endDate": {
            "type": "Date",
            "format": "date-time",
            },
        "teams": {
            "type": "Array<string>",
            "format": "",
            },
        "tags": {
            "type": "Array<string>",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "includeSuggestionEvents": {
            "type": "boolean",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListFeatureFlagHistoryResponse",
    },
    "v2.ExportFeatureFlagHistory": {
        "startDate": {
            "type": "Date",
            "format": "date-time",
            },
        "endDate": {
            "type": "Date",
            "format": "date-time",
            },
        "teams": {
            "type": "Array<string>",
            "format": "",
            },
        "tags": {
            "type": "Array<string>",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "includeSuggestionEvents": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "string",
    },
    "v2.ListSavedFilters": {
        "search": {
            "type": "string",
            "format": "",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "includeArchived": {
            "type": "boolean",
            "format": "",
            },
        "includeRules": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SavedFiltersListResponse",
    },
    "v2.CreateSavedFilter": {
        "body": {
            "type": "CreateSavedFilterRequest",
            "format": "",
            },
        "operationResponseType": "SavedFilterResponse",
    },
    "v2.GetSavedFilter": {
        "savedFilterId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "SavedFilterResponse",
    },
    "v2.UpdateSavedFilterAttributes": {
        "savedFilterId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "PatchSavedFilterRequest",
            "format": "",
            },
        "operationResponseType": "SavedFilterResponse",
    },
    "v2.ArchiveSavedFilter": {
        "savedFilterId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.GetFlagSuggestion": {
        "suggestionId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "FeatureFlagSuggestionResponse",
    },
    "v2.DeleteFlagSuggestion": {
        "suggestionId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ApplyFlagSuggestion": {
        "suggestionId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "FeatureFlagSuggestionResponse",
    },
    "v2.ApproveFlagSuggestion": {
        "suggestionId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ApproveFlagSuggestionRequest",
            "format": "",
            },
        "operationResponseType": "FeatureFlagSuggestionResponse",
    },
    "v2.RejectFlagSuggestion": {
        "suggestionId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RejectFlagSuggestionRequest",
            "format": "",
            },
        "operationResponseType": "FeatureFlagSuggestionResponse",
    },
    "v2.GetFeatureFlag": {
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "FeatureFlagResponse",
    },
    "v2.UpdateFeatureFlag": {
        "creationSource": {
            "type": "FeatureFlagCreationSource",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateFeatureFlagRequest",
            "format": "",
            },
        "operationResponseType": "FeatureFlagResponse",
    },
    "v2.ArchiveFeatureFlag": {
        "creationSource": {
            "type": "FeatureFlagCreationSource",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "FeatureFlagResponse",
    },
    "v2.UpdateAllocationsForFeatureFlagInEnvironment": {
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "defaultVariantKey": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OverwriteAllocationsRequest",
            "format": "",
            },
        "operationResponseType": "ListAllocationsResponse",
    },
    "v2.CreateAllocationsForFeatureFlagInEnvironment": {
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CreateAllocationsRequest",
            "format": "",
            },
        "operationResponseType": "AllocationResponse",
    },
    "v2.DisableFeatureFlagEnvironment": {
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.EnableFeatureFlagEnvironment": {
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "environmentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateFeatureFlagApprovals": {
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateFeatureFlagApprovalsRequest",
            "format": "",
            },
        "operationResponseType": "FeatureFlagResponse",
    },
    "v2.CreateFlagSuggestion": {
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CreateFlagSuggestionRequest",
            "format": "",
            },
        "operationResponseType": "FeatureFlagSuggestionResponse",
    },
    "v2.UnarchiveFeatureFlag": {
        "creationSource": {
            "type": "FeatureFlagCreationSource",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "FeatureFlagResponse",
    },
    "v2.CreateVariantForFeatureFlag": {
        "creationSource": {
            "type": "FeatureFlagCreationSource",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CreateVariantRequest",
            "format": "",
            },
        "operationResponseType": "VariantResponse",
    },
    "v2.UpdateVariantForFeatureFlag": {
        "creationSource": {
            "type": "FeatureFlagCreationSource",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "variantId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateVariantRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteVariantFromFeatureFlag": {
        "creationSource": {
            "type": "FeatureFlagCreationSource",
            "format": "",
            },
        "featureFlagId": {
            "type": "string",
            "format": "uuid",
            },
        "variantId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListFolders": {
        "filterFavorited": {
            "type": "boolean",
            "format": "",
            },
        "filterQ": {
            "type": "string",
            "format": "",
            },
        "filterAuthorId": {
            "type": "string",
            "format": "",
            },
        "filterTeamId": {
            "type": "string",
            "format": "",
            },
        "filterRootOnly": {
            "type": "boolean",
            "format": "",
            },
        "filterResourceId": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FolderListResponse",
    },
    "v2.CreateFolder": {
        "body": {
            "type": "FolderCreateRequest",
            "format": "",
            },
        "operationResponseType": "FolderResponse",
    },
    "v2.AddFolderItemParent": {
        "item": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "FolderItemParentAddRequest",
            "format": "",
            },
        "operationResponseType": "FolderItemParentResponse",
    },
    "v2.RemoveFolderItemParent": {
        "item": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FolderItemParentResponse",
    },
    "v2.UpdateFolderItemParent": {
        "item": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "FolderItemParentRequest",
            "format": "",
            },
        "operationResponseType": "FolderItemParentResponse",
    },
    "v2.GetFolder": {
        "folderId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "FolderInclude",
            "format": "",
            },
        "operationResponseType": "FolderDetailResponse",
    },
    "v2.DeleteFolder": {
        "folderId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateFolder": {
        "folderId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "FolderUpdateRequest",
            "format": "",
            },
        "operationResponseType": "FolderResponse",
    },
    "v2.ListFolderItems": {
        "folderId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "FolderItemsResponse",
    },
    "v2.AddFolderItems": {
        "folderId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "FolderItemsRequest",
            "format": "",
            },
        "operationResponseType": "FolderDetailResponse",
    },
    "v2.RemoveFolderItems": {
        "folderId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "FolderItemsRequest",
            "format": "",
            },
        "operationResponseType": "FolderDetailResponse",
    },
    "v2.ListForms": {
        "operationResponseType": "FormsResponse",
    },
    "v2.CreateForm": {
        "body": {
            "type": "CreateFormRequest",
            "format": "",
            },
        "operationResponseType": "FormResponse",
    },
    "v2.CreateAndPublishForm": {
        "body": {
            "type": "CreateFormRequest",
            "format": "",
            },
        "operationResponseType": "FormResponse",
    },
    "v2.GetForm": {
        "formId": {
            "type": "string",
            "format": "uuid",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FormResponse",
    },
    "v2.DeleteForm": {
        "formId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "DeleteFormResponse",
    },
    "v2.UpdateForm": {
        "formId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpdateFormRequest",
            "format": "",
            },
        "operationResponseType": "FormResponse",
    },
    "v2.CloneForm": {
        "formId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CloneFormRequest",
            "format": "",
            },
        "operationResponseType": "FormResponse",
    },
    "v2.PublishForm": {
        "formId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "PublishFormRequest",
            "format": "",
            },
        "operationResponseType": "FormPublicationResponse",
    },
    "v2.UpsertFormVersion": {
        "formId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpsertFormVersionRequest",
            "format": "",
            },
        "operationResponseType": "FormVersionResponse",
    },
    "v2.UpsertAndPublishFormVersion": {
        "formId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpsertAndPublishFormVersionRequest",
            "format": "",
            },
        "operationResponseType": "FormResponse",
    },
    "v2.ListGlobalOrgs": {
        "userHandle": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GlobalOrgsResponse",
    },
    "v2.UpdateLoginOrgConfigsMaxSessionDuration": {
        "body": {
            "type": "MaxSessionDurationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOrgs": {
        "filterName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ManagedOrgsResponse",
    },
    "v2.UpdateOrgSamlConfigurations": {
        "body": {
            "type": "OrgSAMLPreferencesUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOrgConfigs": {
        "operationResponseType": "OrgConfigListResponse",
    },
    "v2.GetOrgConfig": {
        "orgConfigName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OrgConfigGetResponse",
    },
    "v2.UpdateOrgConfig": {
        "orgConfigName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OrgConfigWriteRequest",
            "format": "",
            },
        "operationResponseType": "OrgConfigGetResponse",
    },
    "v2.ListSAMLConfigurations": {
        "operationResponseType": "SAMLConfigurationsResponse",
    },
    "v2.UploadIdPMetadata": {
        "idpFile": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "{}",
    },
    "v2.GetSAMLConfiguration": {
        "samlConfigUuid": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SAMLConfigurationResponse",
    },
    "v2.UpdateSAMLConfiguration": {
        "samlConfigUuid": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SAMLConfigurationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SAMLConfigurationResponse",
    },
    "v2.GetGovernanceConfig": {
        "operationResponseType": "GovernanceConfigResponse",
    },
    "v2.ListGovernanceControls": {
        "operationResponseType": "GovernanceControlsResponse",
    },
    "v2.GetGovernanceControl": {
        "detectionType": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GovernanceControlResponse",
    },
    "v2.UpdateGovernanceControl": {
        "detectionType": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GovernanceControlUpdateRequest",
            "format": "",
            },
        "operationResponseType": "GovernanceControlResponse",
    },
    "v2.ListGovernanceControlDetections": {
        "detectionType": {
            "type": "string",
            "format": "",
            },
        "filterState": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GovernanceControlDetectionsResponse",
    },
    "v2.GetGovernanceControlNotificationSettings": {
        "detectionType": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ControlNotificationSettingsResponse",
    },
    "v2.UpdateGovernanceControlNotificationSettings": {
        "detectionType": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ControlNotificationSettingsUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ControlNotificationSettingsResponse",
    },
    "v2.MitigateGovernanceDetections": {
        "body": {
            "type": "GovernanceMitigationRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetGovernanceDetection": {
        "detectionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GovernanceControlDetectionResponse",
    },
    "v2.UpdateGovernanceDetection": {
        "detectionId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GovernanceControlDetectionUpdateRequest",
            "format": "",
            },
        "operationResponseType": "GovernanceControlDetectionResponse",
    },
    "v2.ListGovernanceInsights": {
        "filterProduct": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "GovernanceInsightsResponse",
    },
    "v2.GetGovernanceNotificationSettings": {
        "operationResponseType": "GovernanceNotificationSettingsResponse",
    },
    "v2.UpdateGovernanceNotificationSettings": {
        "body": {
            "type": "GovernanceNotificationSettingsUpdateRequest",
            "format": "",
            },
        "operationResponseType": "GovernanceNotificationSettingsResponse",
    },
    "v2.ListTelemetryQuotas": {
        "operationResponseType": "TelemetryQuotasResponse",
    },
    "v2.CreateTelemetryQuota": {
        "body": {
            "type": "TelemetryQuotaCreateRequest",
            "format": "",
            },
        "operationResponseType": "TelemetryQuotaResponse",
    },
    "v2.GetTelemetryQuota": {
        "quotaId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "TelemetryQuotaResponse",
    },
    "v2.DeleteTelemetryQuota": {
        "quotaId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTelemetryQuota": {
        "quotaId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "TelemetryQuotaUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TelemetryQuotaResponse",
    },
    "v2.ListTagRules": {
        "includeDisabled": {
            "type": "boolean",
            "format": "",
            },
        "includeDeleted": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "TagRuleInclude",
            "format": "",
            },
        "filterSource": {
            "type": "TagRuleSource",
            "format": "",
            },
        "tsStart": {
            "type": "number",
            "format": "int64",
            },
        "tsEnd": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "TagRulesListResponse",
    },
    "v2.CreateTagRule": {
        "body": {
            "type": "TagRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "TagRuleResponse",
    },
    "v2.GetTagRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "TagRuleInclude",
            "format": "",
            },
        "tsStart": {
            "type": "number",
            "format": "int64",
            },
        "tsEnd": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "TagRuleResponse",
    },
    "v2.DeleteTagRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "hardDelete": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTagRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TagRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TagRuleResponse",
    },
    "v2.GetTagRuleScore": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "tsStart": {
            "type": "number",
            "format": "int64",
            },
        "tsEnd": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "TagRuleScoreResponse",
    },
    "v2.ListGPUBenchmarks": {
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterDeploymentSource": {
            "type": "GpuBenchmarkDeploymentSource",
            "format": "",
            },
        "filterDeploymentTagKey": {
            "type": "GpuBenchmarkDeploymentTagKey",
            "format": "",
            },
        "filterDeploymentName": {
            "type": "string",
            "format": "",
            },
        "filterDeploymentEnv": {
            "type": "string",
            "format": "",
            },
        "filterDeploymentNamespace": {
            "type": "string",
            "format": "",
            },
        "filterDeploymentDatacenter": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GpuBenchmarksResponse",
    },
    "v2.CreateGPUBenchmark": {
        "body": {
            "type": "GpuBenchmarkCreateRequest",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkResponse",
    },
    "v2.ListGPUBenchmarkDatasets": {
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GpuBenchmarkDatasetsResponse",
    },
    "v2.CreateGPUBenchmarkDataset": {
        "body": {
            "type": "GpuBenchmarkDatasetCreateRequest",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkDatasetResponse",
    },
    "v2.GetGPUBenchmarkDataset": {
        "datasetId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkDatasetResponse",
    },
    "v2.DeleteGPUBenchmarkDataset": {
        "datasetId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.CompleteGPUBenchmarkDataset": {
        "datasetId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "GpuBenchmarkDatasetCompleteRequest",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkDatasetResponse",
    },
    "v2.UploadGPUBenchmarkDatasetPart": {
        "datasetId": {
            "type": "string",
            "format": "uuid",
            },
        "part": {
            "type": "number",
            "format": "int64",
            },
        "file": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "GpuBenchmarkDatasetPartResponse",
    },
    "v2.GetGPUBenchmarkRun": {
        "runId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkRunResponse",
    },
    "v2.CancelGPUBenchmarkRun": {
        "runId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkRunResponse",
    },
    "v2.CompareGPUBenchmarkRun": {
        "runId": {
            "type": "string",
            "format": "uuid",
            },
        "_with": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkRunComparisonResponse",
    },
    "v2.DeclareGPUBenchmarkRunEndpointConfig": {
        "runId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "GpuBenchmarkEndpointConfigRequest",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkRunResponse",
    },
    "v2.GetGPUBenchmarkSweep": {
        "sweepId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkSweepResponse",
    },
    "v2.CancelGPUBenchmarkSweep": {
        "sweepId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkSweepResponse",
    },
    "v2.CompareGPUBenchmarkSweep": {
        "sweepId": {
            "type": "string",
            "format": "uuid",
            },
        "_with": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkSweepComparisonResponse",
    },
    "v2.TestGPUBenchmarkConnection": {
        "body": {
            "type": "GpuBenchmarkConnectionTestRequest",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkConnectionTestResponse",
    },
    "v2.GetGPUBenchmark": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "GpuBenchmarkResponse",
    },
    "v2.DeleteGPUBenchmark": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateGPUBenchmark": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "GpuBenchmarkUpdateRequest",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkResponse",
    },
    "v2.ListGPUBenchmarkRuns": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "filterSweepId": {
            "type": "string",
            "format": "uuid",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GpuBenchmarkRunsResponse",
    },
    "v2.CreateGPUBenchmarkRun": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "idempotencyKey": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkRunResponse",
    },
    "v2.ImportGPUBenchmarkRun": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "file": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "GpuBenchmarkRunResponse",
    },
    "v2.ListGPUBenchmarkSweeps": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "GpuBenchmarkSweepsResponse",
    },
    "v2.CreateGPUBenchmarkSweep": {
        "benchmarkId": {
            "type": "string",
            "format": "uuid",
            },
        "idempotencyKey": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GpuBenchmarkSweepCreateRequest",
            "format": "",
            },
        "operationResponseType": "GpuBenchmarkSweepResponse",
    },
    "v2.GetHamrOrgConnection": {
        "operationResponseType": "HamrOrgConnectionResponse",
    },
    "v2.CreateHamrOrgConnection": {
        "body": {
            "type": "HamrOrgConnectionRequest",
            "format": "",
            },
        "operationResponseType": "HamrOrgConnectionResponse",
    },
    "v2.ListIdentityProviders": {
        "operationResponseType": "IdentityProvidersResponse",
    },
    "v2.UpdateIdentityProvider": {
        "idpId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IdentityProviderUpdateRequest",
            "format": "",
            },
        "operationResponseType": "IdentityProviderResponse",
    },
    "v2.ListIdentityProviderUsers": {
        "idpId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "sortDir": {
            "type": "QuerySortOrder",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UsersResponse",
    },
    "v2.GetEntityIntegrationConfig": {
        "integrationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "EntityIntegrationConfigResponse",
    },
    "v2.UpdateEntityIntegrationConfig": {
        "integrationId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "EntityIntegrationConfigRequest",
            "format": "",
            },
        "operationResponseType": "EntityIntegrationConfigResponse",
    },
    "v2.DeleteEntityIntegrationConfig": {
        "integrationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListIncidents": {
        "include": {
            "type": "Array<IncidentRelatedObject>",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "IncidentsResponse",
    },
    "v2.CreateIncident": {
        "body": {
            "type": "IncidentCreateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentResponse",
    },
    "v2.ListGlobalIncidentHandles": {
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentHandlesResponse",
    },
    "v2.UpdateGlobalIncidentHandle": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentHandleRequest",
            "format": "",
            },
        "operationResponseType": "IncidentHandleResponse",
    },
    "v2.CreateGlobalIncidentHandle": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentHandleRequest",
            "format": "",
            },
        "operationResponseType": "IncidentHandleResponse",
    },
    "v2.DeleteGlobalIncidentHandle": {
        "incidentHandleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.GetGlobalIncidentSettings": {
        "operationResponseType": "GlobalIncidentSettingsResponse",
    },
    "v2.UpdateGlobalIncidentSettings": {
        "body": {
            "type": "GlobalIncidentSettingsRequest",
            "format": "",
            },
        "operationResponseType": "GlobalIncidentSettingsResponse",
    },
    "v2.CreateIncidentGoogleChatConfiguration": {
        "body": {
            "type": "IncidentGoogleChatConfigurationRequest",
            "format": "",
            },
        "operationResponseType": "IncidentGoogleChatConfigurationResponse",
    },
    "v2.UpdateIncidentGoogleChatConfiguration": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "IncidentGoogleChatConfigurationPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentGoogleChatConfigurationResponse",
    },
    "v2.CreateIncidentGoogleMeetConfiguration": {
        "body": {
            "type": "IncidentGoogleMeetConfigurationRequest",
            "format": "",
            },
        "operationResponseType": "IncidentGoogleMeetConfigurationResponse",
    },
    "v2.UpdateIncidentGoogleMeetConfiguration": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "IncidentGoogleMeetConfigurationPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentGoogleMeetConfigurationResponse",
    },
    "v2.ListIncidentImpactFields": {
        "operationResponseType": "IncidentImpactFieldsResponse",
    },
    "v2.CreateIncidentImpactField": {
        "body": {
            "type": "IncidentImpactFieldRequest",
            "format": "",
            },
        "operationResponseType": "IncidentImpactFieldResponse",
    },
    "v2.UpdateIncidentImpactField": {
        "fieldId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "IncidentImpactFieldRequest",
            "format": "",
            },
        "operationResponseType": "IncidentImpactFieldResponse",
    },
    "v2.DeleteIncidentImpactField": {
        "fieldId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListIncidentNotificationRules": {
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationRuleArray",
    },
    "v2.CreateIncidentNotificationRule": {
        "body": {
            "type": "CreateIncidentNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationRule",
    },
    "v2.GetIncidentNotificationRule": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationRule",
    },
    "v2.UpdateIncidentNotificationRule": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PutIncidentNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationRule",
    },
    "v2.DeleteIncidentNotificationRule": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListIncidentNotificationTemplates": {
        "filterIncidentType": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationTemplateArray",
    },
    "v2.CreateIncidentNotificationTemplate": {
        "body": {
            "type": "CreateIncidentNotificationTemplateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationTemplate",
    },
    "v2.GetIncidentNotificationTemplate": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationTemplate",
    },
    "v2.DeleteIncidentNotificationTemplate": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentNotificationTemplate": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchIncidentNotificationTemplateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentNotificationTemplate",
    },
    "v2.ListIncidentPostmortemTemplates": {
        "filterIncidentType": {
            "type": "string",
            "format": "uuid",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PostmortemTemplatesResponse",
    },
    "v2.CreateIncidentPostmortemTemplate": {
        "body": {
            "type": "PostmortemTemplateRequest",
            "format": "",
            },
        "operationResponseType": "PostmortemTemplateResponse",
    },
    "v2.GetIncidentPostmortemTemplate": {
        "templateId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PostmortemTemplateResponse",
    },
    "v2.DeleteIncidentPostmortemTemplate": {
        "templateId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentPostmortemTemplate": {
        "templateId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PostmortemTemplateRequest",
            "format": "",
            },
        "operationResponseType": "PostmortemTemplateResponse",
    },
    "v2.ListIncidentRules": {
        "filterTaskId": {
            "type": "string",
            "format": "",
            },
        "filterTrigger": {
            "type": "string",
            "format": "",
            },
        "incidentTypeUuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "IncidentRulesResponse",
    },
    "v2.CreateIncidentRule": {
        "body": {
            "type": "IncidentRuleRequest",
            "format": "",
            },
        "operationResponseType": "IncidentRuleResponse",
    },
    "v2.GetIncidentRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "IncidentRuleResponse",
    },
    "v2.DeleteIncidentRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentRule": {
        "ruleId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "IncidentRulePatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentRuleResponse",
    },
    "v2.ListIncidentStatuses": {
        "filterIncidentType": {
            "type": "string",
            "format": "uuid",
            },
        "filterEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterWithArchived": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentStatusesResponse",
    },
    "v2.CreateIncidentStatus": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentStatusRequest",
            "format": "",
            },
        "operationResponseType": "IncidentStatusResponse",
    },
    "v2.GetIncidentStatus": {
        "statusId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentStatusResponse",
    },
    "v2.DeleteIncidentStatus": {
        "statusId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentStatus": {
        "statusId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentStatusPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentStatusResponse",
    },
    "v2.ListIncidentTransitionForms": {
        "filterIncidentType": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "IncidentTransitionFormsResponse",
    },
    "v2.CreateIncidentTransitionForm": {
        "body": {
            "type": "IncidentTransitionFormRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTransitionFormResponse",
    },
    "v2.UpdateIncidentTransitionForm": {
        "transitionFormId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "IncidentTransitionFormPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTransitionFormResponse",
    },
    "v2.ListIncidentTypes": {
        "includeDeleted": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "IncidentTypeListResponse",
    },
    "v2.CreateIncidentType": {
        "body": {
            "type": "IncidentTypeCreateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTypeResponse",
    },
    "v2.ListOrgSettings": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "includeDeleted": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentOrgSettingsListResponse",
    },
    "v2.GetIncidentType": {
        "incidentTypeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentTypeResponse",
    },
    "v2.DeleteIncidentType": {
        "incidentTypeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentType": {
        "incidentTypeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentTypePatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTypeResponse",
    },
    "v2.GetOrgSettingsByIncidentType": {
        "incidentTypeId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentOrgSettingsResponse",
    },
    "v2.ListIncidentUserDefinedFields": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "includeDeleted": {
            "type": "boolean",
            "format": "",
            },
        "filterIncidentType": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedFieldListResponse",
    },
    "v2.CreateIncidentUserDefinedField": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentUserDefinedFieldCreateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedFieldResponse",
    },
    "v2.GetIncidentUserDefinedField": {
        "fieldId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedFieldResponse",
    },
    "v2.DeleteIncidentUserDefinedField": {
        "fieldId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentUserDefinedField": {
        "fieldId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentUserDefinedFieldUpdateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedFieldResponse",
    },
    "v2.ListIncidentUserDefinedRoles": {
        "filterIncidentType": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedRolesResponse",
    },
    "v2.CreateIncidentUserDefinedRole": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentUserDefinedRoleRequest",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedRoleResponse",
    },
    "v2.GetIncidentUserDefinedRole": {
        "roleId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedRoleResponse",
    },
    "v2.DeleteIncidentUserDefinedRole": {
        "roleId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentUserDefinedRole": {
        "roleId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentUserDefinedRolePatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentUserDefinedRoleResponse",
    },
    "v2.ImportIncident": {
        "include": {
            "type": "Array<IncidentImportRelatedObject>",
            "format": "",
            },
        "body": {
            "type": "IncidentImportRequest",
            "format": "",
            },
        "operationResponseType": "IncidentImportResponse",
    },
    "v2.SearchIncidents": {
        "include": {
            "type": "IncidentRelatedObject",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "IncidentSearchSortOrder",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "IncidentSearchResponse",
    },
    "v2.GetIncident": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<IncidentRelatedObject>",
            "format": "",
            },
        "operationResponseType": "IncidentResponse",
    },
    "v2.DeleteIncident": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncident": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<IncidentRelatedObject>",
            "format": "",
            },
        "body": {
            "type": "IncidentUpdateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentResponse",
    },
    "v2.GetIncidentAIPostmortem": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentAIPostmortemResponse",
    },
    "v2.ListIncidentAttachments": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "filterAttachmentType": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AttachmentArray",
    },
    "v2.CreateIncidentAttachment": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateAttachmentRequest",
            "format": "",
            },
        "operationResponseType": "Attachment",
    },
    "v2.CreateIncidentPostmortemAttachment": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PostmortemAttachmentRequest",
            "format": "",
            },
        "operationResponseType": "Attachment",
    },
    "v2.DeleteIncidentAttachment": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "attachmentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentAttachment": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "attachmentId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchAttachmentRequest",
            "format": "",
            },
        "operationResponseType": "Attachment",
    },
    "v2.CreatePageFromIncident": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentCreatePageFromIncidentRequest",
            "format": "",
            },
        "operationResponseType": "IncidentPageUUIDResponse",
    },
    "v2.CreateIncidentConfiguration": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentConfigurationRequest",
            "format": "",
            },
        "operationResponseType": "IncidentConfigurationResponse",
    },
    "v2.UpdateIncidentConfiguration": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentConfigurationPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentConfigurationResponse",
    },
    "v2.ListIncidentImpacts": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<IncidentImpactRelatedObject>",
            "format": "",
            },
        "operationResponseType": "IncidentImpactsResponse",
    },
    "v2.CreateIncidentImpact": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<IncidentImpactRelatedObject>",
            "format": "",
            },
        "body": {
            "type": "IncidentImpactCreateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentImpactResponse",
    },
    "v2.DeleteIncidentImpact": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "impactId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.PatchIncidentImpact": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "impactId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<IncidentImpactRelatedObject>",
            "format": "",
            },
        "body": {
            "type": "IncidentImpactPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentImpactResponse",
    },
    "v2.CreateOnCallPageFromIncident": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentCreateOnCallPageRequest",
            "format": "",
            },
        "operationResponseType": "IncidentPageUUIDResponse",
    },
    "v2.LinkPageToIncident": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentOnCallPageLinkRequest",
            "format": "",
            },
        "operationResponseType": "IncidentIntegrationMetadataResponse",
    },
    "v2.ListIncidentIntegrations": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentIntegrationMetadataListResponse",
    },
    "v2.CreateIncidentIntegration": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentIntegrationMetadataCreateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentIntegrationMetadataResponse",
    },
    "v2.GetIncidentIntegration": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "integrationMetadataId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentIntegrationMetadataResponse",
    },
    "v2.DeleteIncidentIntegration": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "integrationMetadataId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentIntegration": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "integrationMetadataId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentIntegrationMetadataPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentIntegrationMetadataResponse",
    },
    "v2.ListIncidentTodos": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentTodoListResponse",
    },
    "v2.CreateIncidentTodo": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentTodoCreateRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTodoResponse",
    },
    "v2.GetIncidentTodo": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "todoId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentTodoResponse",
    },
    "v2.DeleteIncidentTodo": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "todoId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateIncidentTodo": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "todoId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentTodoPatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTodoResponse",
    },
    "v2.ListIncidentResponders": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<IncidentResponderRelatedObject>",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "IncidentRespondersResponse",
    },
    "v2.CreateIncidentResponder": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentResponderRequest",
            "format": "",
            },
        "operationResponseType": "IncidentResponderResponse",
    },
    "v2.GetIncidentResponder": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "responderId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "IncidentResponderResponse",
    },
    "v2.DeleteIncidentResponder": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "responderId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateIncidentServiceNowRecord": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentServiceNowRecordRequest",
            "format": "",
            },
        "operationResponseType": "IncidentIntegrationMetadataResponse",
    },
    "v2.ListTimestampOverrides": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "IncidentTimestampOverridesResponse",
    },
    "v2.CreateTimestampOverride": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "IncidentTimestampOverrideRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTimestampOverrideResponse",
    },
    "v2.DeleteTimestampOverride": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTimestampOverride": {
        "incidentId": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "IncidentTimestampOverridePatchRequest",
            "format": "",
            },
        "operationResponseType": "IncidentTimestampOverrideResponse",
    },
    "v2.ListAnthropicUsageAndCostsIntegrationAccounts": {
        "operationResponseType": "AnthropicUsageAndCostsIntegrationAccountsResponse",
    },
    "v2.CreateAnthropicUsageAndCostsIntegrationAccount": {
        "body": {
            "type": "AnthropicUsageAndCostsIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "AnthropicUsageAndCostsIntegrationAccountResponse",
    },
    "v2.GetAnthropicUsageAndCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AnthropicUsageAndCostsIntegrationAccountResponse",
    },
    "v2.DeleteAnthropicUsageAndCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAnthropicUsageAndCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AnthropicUsageAndCostsIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AnthropicUsageAndCostsIntegrationAccountResponse",
    },
    "v2.ListAzureOpenAIIntegrationAccounts": {
        "operationResponseType": "AzureOpenAIIntegrationAccountsResponse",
    },
    "v2.CreateAzureOpenAIIntegrationAccount": {
        "body": {
            "type": "AzureOpenAIIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "AzureOpenAIIntegrationAccountResponse",
    },
    "v2.GetAzureOpenAIIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AzureOpenAIIntegrationAccountResponse",
    },
    "v2.DeleteAzureOpenAIIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAzureOpenAIIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AzureOpenAIIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AzureOpenAIIntegrationAccountResponse",
    },
    "v2.ListChatGPTEnterpriseIntegrationAccounts": {
        "operationResponseType": "ChatGPTEnterpriseIntegrationAccountsResponse",
    },
    "v2.CreateChatGPTEnterpriseIntegrationAccount": {
        "body": {
            "type": "ChatGPTEnterpriseIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "ChatGPTEnterpriseIntegrationAccountResponse",
    },
    "v2.GetChatGPTEnterpriseIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ChatGPTEnterpriseIntegrationAccountResponse",
    },
    "v2.DeleteChatGPTEnterpriseIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateChatGPTEnterpriseIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ChatGPTEnterpriseIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ChatGPTEnterpriseIntegrationAccountResponse",
    },
    "v2.ListClaudeComplianceIntegrationAccounts": {
        "operationResponseType": "ClaudeComplianceIntegrationAccountsResponse",
    },
    "v2.CreateClaudeComplianceIntegrationAccount": {
        "body": {
            "type": "ClaudeComplianceIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "ClaudeComplianceIntegrationAccountResponse",
    },
    "v2.GetClaudeComplianceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ClaudeComplianceIntegrationAccountResponse",
    },
    "v2.DeleteClaudeComplianceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateClaudeComplianceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ClaudeComplianceIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ClaudeComplianceIntegrationAccountResponse",
    },
    "v2.ListCoreWeaveCloudIntegrationAccounts": {
        "operationResponseType": "CoreWeaveCloudIntegrationAccountsResponse",
    },
    "v2.CreateCoreWeaveCloudIntegrationAccount": {
        "body": {
            "type": "CoreWeaveCloudIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "CoreWeaveCloudIntegrationAccountResponse",
    },
    "v2.GetCoreWeaveCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CoreWeaveCloudIntegrationAccountResponse",
    },
    "v2.DeleteCoreWeaveCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCoreWeaveCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CoreWeaveCloudIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CoreWeaveCloudIntegrationAccountResponse",
    },
    "v2.ListDatabricksIntegrationAccounts": {
        "operationResponseType": "DatabricksIntegrationAccountsResponse",
    },
    "v2.CreateDatabricksIntegrationAccount": {
        "body": {
            "type": "DatabricksIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "DatabricksIntegrationAccountResponse",
    },
    "v2.GetDatabricksIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DatabricksIntegrationAccountResponse",
    },
    "v2.DeleteDatabricksIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateDatabricksIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DatabricksIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "DatabricksIntegrationAccountResponse",
    },
    "v2.ListElasticCloudIntegrationAccounts": {
        "operationResponseType": "ElasticCloudIntegrationAccountsResponse",
    },
    "v2.CreateElasticCloudIntegrationAccount": {
        "body": {
            "type": "ElasticCloudIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "ElasticCloudIntegrationAccountResponse",
    },
    "v2.GetElasticCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ElasticCloudIntegrationAccountResponse",
    },
    "v2.DeleteElasticCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateElasticCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ElasticCloudIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ElasticCloudIntegrationAccountResponse",
    },
    "v2.ListGitHubCostsIntegrationAccounts": {
        "operationResponseType": "GitHubCostsIntegrationAccountsResponse",
    },
    "v2.CreateGitHubCostsIntegrationAccount": {
        "body": {
            "type": "GitHubCostsIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "GitHubCostsIntegrationAccountResponse",
    },
    "v2.GetGitHubCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GitHubCostsIntegrationAccountResponse",
    },
    "v2.DeleteGitHubCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateGitHubCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GitHubCostsIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "GitHubCostsIntegrationAccountResponse",
    },
    "v2.ListNebiusCloudIntegrationAccounts": {
        "operationResponseType": "NebiusCloudIntegrationAccountsResponse",
    },
    "v2.CreateNebiusCloudIntegrationAccount": {
        "body": {
            "type": "NebiusCloudIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "NebiusCloudIntegrationAccountResponse",
    },
    "v2.GetNebiusCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "NebiusCloudIntegrationAccountResponse",
    },
    "v2.DeleteNebiusCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateNebiusCloudIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "NebiusCloudIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "NebiusCloudIntegrationAccountResponse",
    },
    "v2.ListOpenAIAuditLogsIntegrationAccounts": {
        "operationResponseType": "OpenAIAuditLogsIntegrationAccountsResponse",
    },
    "v2.CreateOpenAIAuditLogsIntegrationAccount": {
        "body": {
            "type": "OpenAIAuditLogsIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIAuditLogsIntegrationAccountResponse",
    },
    "v2.GetOpenAIAuditLogsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OpenAIAuditLogsIntegrationAccountResponse",
    },
    "v2.DeleteOpenAIAuditLogsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOpenAIAuditLogsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OpenAIAuditLogsIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIAuditLogsIntegrationAccountResponse",
    },
    "v2.ListOpenAICodexIntegrationAccounts": {
        "operationResponseType": "OpenAICodexIntegrationAccountsResponse",
    },
    "v2.CreateOpenAICodexIntegrationAccount": {
        "body": {
            "type": "OpenAICodexIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAICodexIntegrationAccountResponse",
    },
    "v2.GetOpenAICodexIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OpenAICodexIntegrationAccountResponse",
    },
    "v2.DeleteOpenAICodexIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOpenAICodexIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OpenAICodexIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAICodexIntegrationAccountResponse",
    },
    "v2.ListOpenAIComplianceIntegrationAccounts": {
        "operationResponseType": "OpenAIComplianceIntegrationAccountsResponse",
    },
    "v2.CreateOpenAIComplianceIntegrationAccount": {
        "body": {
            "type": "OpenAIComplianceIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIComplianceIntegrationAccountResponse",
    },
    "v2.GetOpenAIComplianceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OpenAIComplianceIntegrationAccountResponse",
    },
    "v2.DeleteOpenAIComplianceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOpenAIComplianceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OpenAIComplianceIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIComplianceIntegrationAccountResponse",
    },
    "v2.ListOpenAIModelInferenceIntegrationAccounts": {
        "operationResponseType": "OpenAIModelInferenceIntegrationAccountsResponse",
    },
    "v2.CreateOpenAIModelInferenceIntegrationAccount": {
        "body": {
            "type": "OpenAIModelInferenceIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIModelInferenceIntegrationAccountResponse",
    },
    "v2.GetOpenAIModelInferenceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OpenAIModelInferenceIntegrationAccountResponse",
    },
    "v2.DeleteOpenAIModelInferenceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOpenAIModelInferenceIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OpenAIModelInferenceIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIModelInferenceIntegrationAccountResponse",
    },
    "v2.ListOpenAIUsageAndCostsIntegrationAccounts": {
        "operationResponseType": "OpenAIUsageAndCostsIntegrationAccountsResponse",
    },
    "v2.CreateOpenAIUsageAndCostsIntegrationAccount": {
        "body": {
            "type": "OpenAIUsageAndCostsIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIUsageAndCostsIntegrationAccountResponse",
    },
    "v2.GetOpenAIUsageAndCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OpenAIUsageAndCostsIntegrationAccountResponse",
    },
    "v2.DeleteOpenAIUsageAndCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOpenAIUsageAndCostsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OpenAIUsageAndCostsIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OpenAIUsageAndCostsIntegrationAccountResponse",
    },
    "v2.ListSnowflakeIntegrationAccounts": {
        "operationResponseType": "SnowflakeIntegrationAccountsResponse",
    },
    "v2.CreateSnowflakeIntegrationAccount": {
        "body": {
            "type": "SnowflakeIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "SnowflakeIntegrationAccountResponse",
    },
    "v2.GetSnowflakeIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SnowflakeIntegrationAccountResponse",
    },
    "v2.DeleteSnowflakeIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSnowflakeIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SnowflakeIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SnowflakeIntegrationAccountResponse",
    },
    "v2.ListTemporalCloudOpenMetricsIntegrationAccounts": {
        "operationResponseType": "TemporalCloudOpenMetricsIntegrationAccountsResponse",
    },
    "v2.CreateTemporalCloudOpenMetricsIntegrationAccount": {
        "body": {
            "type": "TemporalCloudOpenMetricsIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "TemporalCloudOpenMetricsIntegrationAccountResponse",
    },
    "v2.GetTemporalCloudOpenMetricsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TemporalCloudOpenMetricsIntegrationAccountResponse",
    },
    "v2.DeleteTemporalCloudOpenMetricsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTemporalCloudOpenMetricsIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TemporalCloudOpenMetricsIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TemporalCloudOpenMetricsIntegrationAccountResponse",
    },
    "v2.ListTwilioIntegrationAccounts": {
        "operationResponseType": "TwilioIntegrationAccountsResponse",
    },
    "v2.CreateTwilioIntegrationAccount": {
        "body": {
            "type": "TwilioIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "TwilioIntegrationAccountResponse",
    },
    "v2.GetTwilioIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TwilioIntegrationAccountResponse",
    },
    "v2.DeleteTwilioIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTwilioIntegrationAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TwilioIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TwilioIntegrationAccountResponse",
    },
    "v2.ListAWSAccounts": {
        "awsAccountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSAccountsResponse",
    },
    "v2.CreateAWSAccount": {
        "body": {
            "type": "AWSAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "AWSAccountResponse",
    },
    "v2.GetAWSAccount": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSAccountResponse",
    },
    "v2.DeleteAWSAccount": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAWSAccount": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AWSAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AWSAccountResponse",
    },
    "v2.GetAWSAccountCCMConfig": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSCcmConfigResponse",
    },
    "v2.CreateAWSAccountCCMConfig": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AWSCcmConfigRequest",
            "format": "",
            },
        "operationResponseType": "AWSCcmConfigResponse",
    },
    "v2.DeleteAWSAccountCCMConfig": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAWSAccountCCMConfig": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AWSCcmConfigRequest",
            "format": "",
            },
        "operationResponseType": "AWSCcmConfigResponse",
    },
    "v2.GetAWSMetricNameFilterPreview": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSMetricNameFilterPreviewResponse",
    },
    "v2.PreviewAWSMetricNameFilter": {
        "awsAccountConfigId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AWSMetricNameFilterPreviewRequest",
            "format": "",
            },
        "operationResponseType": "AWSMetricNameFilterPreviewResponse",
    },
    "v2.ListAWSNamespaces": {
        "operationResponseType": "AWSNamespacesResponse",
    },
    "v2.ListAWSEventBridgeSources": {
        "operationResponseType": "AWSEventBridgeListResponse",
    },
    "v2.CreateAWSEventBridgeSource": {
        "body": {
            "type": "AWSEventBridgeCreateRequest",
            "format": "",
            },
        "operationResponseType": "AWSEventBridgeCreateResponse",
    },
    "v2.DeleteAWSEventBridgeSource": {
        "body": {
            "type": "AWSEventBridgeDeleteRequest",
            "format": "",
            },
        "operationResponseType": "AWSEventBridgeDeleteResponse",
    },
    "v2.CreateNewAWSExternalID": {
        "operationResponseType": "AWSNewExternalIDResponse",
    },
    "v2.GetAWSIntegrationIAMPermissions": {
        "operationResponseType": "AWSIntegrationIamPermissionsResponse",
    },
    "v2.GetAWSIntegrationIAMPermissionsResourceCollection": {
        "operationResponseType": "AWSIntegrationIamPermissionsResponse",
    },
    "v2.GetAWSIntegrationIAMPermissionsStandard": {
        "operationResponseType": "AWSIntegrationIamPermissionsResponse",
    },
    "v2.ValidateAWSCCMConfig": {
        "body": {
            "type": "AWSCcmConfigValidationRequest",
            "format": "",
            },
        "operationResponseType": "AWSCcmConfigValidationResponse",
    },
    "v2.ValidateAWSManagedPolicy": {
        "body": {
            "type": "AWSManagedPolicyValidationRequest",
            "format": "",
            },
        "operationResponseType": "AWSManagedPolicyValidationResponse",
    },
    "v2.ListAWSLogsServices": {
        "operationResponseType": "AWSLogsServicesResponse",
    },
    "v2.ListGCPSTSAccounts": {
        "operationResponseType": "GCPSTSServiceAccountsResponse",
    },
    "v2.CreateGCPSTSAccount": {
        "body": {
            "type": "GCPSTSServiceAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "GCPSTSServiceAccountResponse",
    },
    "v2.DeleteGCPSTSAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateGCPSTSAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GCPSTSServiceAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "GCPSTSServiceAccountResponse",
    },
    "v2.GetGCPSTSDelegate": {
        "operationResponseType": "GCPSTSDelegateAccountResponse",
    },
    "v2.MakeGCPSTSDelegate": {
        "body": {
            "type": "any",
            "format": "",
            },
        "operationResponseType": "GCPSTSDelegateAccountResponse",
    },
    "v2.ListGoogleChatOrganizations": {
        "operationResponseType": "GoogleChatOrganizationsResponse",
    },
    "v2.GetSpaceByDisplayName": {
        "domainName": {
            "type": "string",
            "format": "",
            },
        "spaceDisplayName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GoogleChatAppNamedSpaceResponse",
    },
    "v2.GetGoogleChatOrganization": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GoogleChatOrganizationResponse",
    },
    "v2.DeleteGoogleChatOrganization": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetGoogleChatDelegatedUser": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GoogleChatDelegatedUserResponse",
    },
    "v2.DeleteGoogleChatDelegatedUser": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOrganizationHandles": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GoogleChatOrganizationHandlesResponse",
    },
    "v2.CreateOrganizationHandle": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GoogleChatCreateOrganizationHandleRequest",
            "format": "",
            },
        "operationResponseType": "GoogleChatOrganizationHandleResponse",
    },
    "v2.GetOrganizationHandle": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "handleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GoogleChatOrganizationHandleResponse",
    },
    "v2.DeleteOrganizationHandle": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "handleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOrganizationHandle": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "handleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GoogleChatUpdateOrganizationHandleRequest",
            "format": "",
            },
        "operationResponseType": "GoogleChatOrganizationHandleResponse",
    },
    "v2.ListGoogleChatTargetAudiences": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GoogleChatTargetAudiencesResponse",
    },
    "v2.CreateGoogleChatTargetAudience": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GoogleChatTargetAudienceCreateRequest",
            "format": "",
            },
        "operationResponseType": "GoogleChatTargetAudienceResponse",
    },
    "v2.GetGoogleChatTargetAudience": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "targetAudienceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GoogleChatTargetAudienceResponse",
    },
    "v2.DeleteGoogleChatTargetAudience": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "targetAudienceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateGoogleChatTargetAudience": {
        "organizationBindingId": {
            "type": "string",
            "format": "",
            },
        "targetAudienceId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GoogleChatTargetAudienceUpdateRequest",
            "format": "",
            },
        "operationResponseType": "GoogleChatTargetAudienceResponse",
    },
    "v2.ListJiraAccounts": {
        "operationResponseType": "JiraAccountsResponse",
    },
    "v2.DeleteJiraAccount": {
        "accountId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListJiraIssueTemplates": {
        "operationResponseType": "JiraIssueTemplatesResponse",
    },
    "v2.CreateJiraIssueTemplate": {
        "body": {
            "type": "JiraIssueTemplateCreateRequest",
            "format": "",
            },
        "operationResponseType": "JiraIssueTemplateResponse",
    },
    "v2.GetJiraIssueTemplate": {
        "issueTemplateId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "JiraIssueTemplateResponse",
    },
    "v2.DeleteJiraIssueTemplate": {
        "issueTemplateId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateJiraIssueTemplate": {
        "issueTemplateId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "JiraIssueTemplateUpdateRequest",
            "format": "",
            },
        "operationResponseType": "JiraIssueTemplateResponse",
    },
    "v2.GetChannelByName": {
        "tenantName": {
            "type": "string",
            "format": "",
            },
        "teamName": {
            "type": "string",
            "format": "",
            },
        "channelName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsGetChannelByNameResponse",
    },
    "v2.ListTenantBasedHandles": {
        "tenantId": {
            "type": "string",
            "format": "",
            },
        "name": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsTenantBasedHandlesResponse",
    },
    "v2.CreateTenantBasedHandle": {
        "body": {
            "type": "MicrosoftTeamsCreateTenantBasedHandleRequest",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsTenantBasedHandleResponse",
    },
    "v2.GetTenantBasedHandle": {
        "handleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsTenantBasedHandleResponse",
    },
    "v2.DeleteTenantBasedHandle": {
        "handleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTenantBasedHandle": {
        "handleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MicrosoftTeamsUpdateTenantBasedHandleRequest",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsTenantBasedHandleResponse",
    },
    "v2.DeleteMSTeamsUserBinding": {
        "tenantId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListWorkflowsWebhookHandles": {
        "name": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsWorkflowsWebhookHandlesResponse",
    },
    "v2.CreateWorkflowsWebhookHandle": {
        "body": {
            "type": "MicrosoftTeamsCreateWorkflowsWebhookHandleRequest",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsWorkflowsWebhookHandleResponse",
    },
    "v2.GetWorkflowsWebhookHandle": {
        "handleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsWorkflowsWebhookHandleResponse",
    },
    "v2.DeleteWorkflowsWebhookHandle": {
        "handleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateWorkflowsWebhookHandle": {
        "handleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MicrosoftTeamsUpdateWorkflowsWebhookHandleRequest",
            "format": "",
            },
        "operationResponseType": "MicrosoftTeamsWorkflowsWebhookHandleResponse",
    },
    "v2.ListTenancyProducts": {
        "productKeys": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TenancyProductsList",
    },
    "v2.GetTenancyConfigs": {
        "operationResponseType": "TenancyConfigList",
    },
    "v2.CreateTenancyConfig": {
        "body": {
            "type": "CreateTenancyConfigRequest",
            "format": "",
            },
        "operationResponseType": "TenancyConfig",
    },
    "v2.GetTenancyConfig": {
        "tenancyOcid": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TenancyConfig",
    },
    "v2.DeleteTenancyConfig": {
        "tenancyOcid": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTenancyConfig": {
        "tenancyOcid": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateTenancyConfigRequest",
            "format": "",
            },
        "operationResponseType": "TenancyConfig",
    },
    "v2.ListOpsgenieAccounts": {
        "operationResponseType": "OpsgenieAccountsResponse",
    },
    "v2.CreateOpsgenieAccount": {
        "body": {
            "type": "OpsgenieAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "OpsgenieAccountResponse",
    },
    "v2.DeleteOpsgenieAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOpsgenieAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OpsgenieAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OpsgenieAccountResponse",
    },
    "v2.ListOpsgenieServices": {
        "operationResponseType": "OpsgenieServicesResponse",
    },
    "v2.CreateOpsgenieService": {
        "body": {
            "type": "OpsgenieServiceCreateRequest",
            "format": "",
            },
        "operationResponseType": "OpsgenieServiceResponse",
    },
    "v2.GetOpsgenieService": {
        "integrationServiceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OpsgenieServiceResponse",
    },
    "v2.DeleteOpsgenieService": {
        "integrationServiceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOpsgenieService": {
        "integrationServiceId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OpsgenieServiceUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OpsgenieServiceResponse",
    },
    "v2.ListServiceNowAssignmentGroups": {
        "instanceId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ServiceNowAssignmentGroupsResponse",
    },
    "v2.ListServiceNowBusinessServices": {
        "instanceId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ServiceNowBusinessServicesResponse",
    },
    "v2.ListServiceNowTemplates": {
        "operationResponseType": "ServiceNowTemplatesResponse",
    },
    "v2.CreateServiceNowTemplate": {
        "body": {
            "type": "ServiceNowTemplateCreateRequest",
            "format": "",
            },
        "operationResponseType": "ServiceNowTemplateResponse",
    },
    "v2.GetServiceNowTemplate": {
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ServiceNowTemplateResponse",
    },
    "v2.UpdateServiceNowTemplate": {
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ServiceNowTemplateUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ServiceNowTemplateResponse",
    },
    "v2.DeleteServiceNowTemplate": {
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListServiceNowInstances": {
        "operationResponseType": "ServiceNowInstancesResponse",
    },
    "v2.ListServiceNowUsers": {
        "instanceId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ServiceNowUsersResponse",
    },
    "v2.ListSlackUserBindings": {
        "userUuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "SlackUserBindingsResponse",
    },
    "v2.GetStatuspageAccount": {
        "operationResponseType": "StatuspageAccountResponse",
    },
    "v2.CreateStatuspageAccount": {
        "body": {
            "type": "StatuspageAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "StatuspageAccountResponse",
    },
    "v2.DeleteStatuspageAccount": {
        "operationResponseType": "{}",
    },
    "v2.UpdateStatuspageAccount": {
        "body": {
            "type": "StatuspageAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "StatuspageAccountResponse",
    },
    "v2.ListStatuspageUrlSettings": {
        "operationResponseType": "StatuspageUrlSettingsResponse",
    },
    "v2.CreateStatuspageUrlSetting": {
        "body": {
            "type": "StatuspageUrlSettingCreateRequest",
            "format": "",
            },
        "operationResponseType": "StatuspageUrlSettingResponse",
    },
    "v2.DeleteStatuspageUrlSetting": {
        "statuspageUrlSettingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateStatuspageUrlSetting": {
        "statuspageUrlSettingId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "StatuspageUrlSettingUpdateRequest",
            "format": "",
            },
        "operationResponseType": "StatuspageUrlSettingResponse",
    },
    "v2.GetAllAuthMethods": {
        "include": {
            "type": "WebhooksAuthMethodProtocol",
            "format": "",
            },
        "operationResponseType": "WebhooksAuthMethodsResponse",
    },
    "v2.CreateOAuth2ClientCredentials": {
        "body": {
            "type": "WebhooksOAuth2ClientCredentialsCreateRequest",
            "format": "",
            },
        "operationResponseType": "WebhooksOAuth2ClientCredentialsResponse",
    },
    "v2.GetOAuth2ClientCredentials": {
        "authMethodId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WebhooksOAuth2ClientCredentialsResponse",
    },
    "v2.DeleteOAuth2ClientCredentials": {
        "authMethodId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOAuth2ClientCredentials": {
        "authMethodId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "WebhooksOAuth2ClientCredentialsUpdateRequest",
            "format": "",
            },
        "operationResponseType": "WebhooksOAuth2ClientCredentialsResponse",
    },
    "v2.ListIntegrations": {
        "operationResponseType": "ListIntegrationsResponse",
    },
    "v2.ListCloudflareAccounts": {
        "operationResponseType": "CloudflareAccountsResponse",
    },
    "v2.CreateCloudflareAccount": {
        "body": {
            "type": "CloudflareAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "CloudflareAccountResponse",
    },
    "v2.GetCloudflareAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudflareAccountResponse",
    },
    "v2.DeleteCloudflareAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCloudflareAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CloudflareAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CloudflareAccountResponse",
    },
    "v2.ListConfluentAccount": {
        "operationResponseType": "ConfluentAccountsResponse",
    },
    "v2.CreateConfluentAccount": {
        "body": {
            "type": "ConfluentAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "ConfluentAccountResponse",
    },
    "v2.GetConfluentAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ConfluentAccountResponse",
    },
    "v2.DeleteConfluentAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateConfluentAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ConfluentAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ConfluentAccountResponse",
    },
    "v2.ListConfluentResource": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ConfluentResourcesResponse",
    },
    "v2.CreateConfluentResource": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ConfluentResourceRequest",
            "format": "",
            },
        "operationResponseType": "ConfluentResourceResponse",
    },
    "v2.GetConfluentResource": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ConfluentResourceResponse",
    },
    "v2.DeleteConfluentResource": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateConfluentResource": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ConfluentResourceRequest",
            "format": "",
            },
        "operationResponseType": "ConfluentResourceResponse",
    },
    "v2.ListFastlyAccounts": {
        "operationResponseType": "FastlyAccountsResponse",
    },
    "v2.CreateFastlyAccount": {
        "body": {
            "type": "FastlyAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "FastlyAccountResponse",
    },
    "v2.GetFastlyAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FastlyAccountResponse",
    },
    "v2.DeleteFastlyAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateFastlyAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "FastlyAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "FastlyAccountResponse",
    },
    "v2.ListFastlyServices": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FastlyServicesResponse",
    },
    "v2.CreateFastlyService": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "FastlyServiceRequest",
            "format": "",
            },
        "operationResponseType": "FastlyServiceResponse",
    },
    "v2.GetFastlyService": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "serviceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "FastlyServiceResponse",
    },
    "v2.DeleteFastlyService": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "serviceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateFastlyService": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "serviceId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "FastlyServiceRequest",
            "format": "",
            },
        "operationResponseType": "FastlyServiceResponse",
    },
    "v2.ListOktaAccounts": {
        "operationResponseType": "OktaAccountsResponse",
    },
    "v2.CreateOktaAccount": {
        "body": {
            "type": "OktaAccountRequest",
            "format": "",
            },
        "operationResponseType": "OktaAccountResponse",
    },
    "v2.GetOktaAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OktaAccountResponse",
    },
    "v2.DeleteOktaAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOktaAccount": {
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OktaAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OktaAccountResponse",
    },
    "v2.GetIPAllowlist": {
        "operationResponseType": "IPAllowlistResponse",
    },
    "v2.UpdateIPAllowlist": {
        "body": {
            "type": "IPAllowlistUpdateRequest",
            "format": "",
            },
        "operationResponseType": "IPAllowlistResponse",
    },
    "v2.GetClusterAutoscalingPeriodicRecommendations": {
        "clusterName": {
            "type": "string",
            "format": "",
            },
        "filterClusterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ClusterAutoscalingRecommendationsResponse",
    },
    "v2.GetLLMObsAnnotatedInteractionsByTraceIDs": {
        "contentIds": {
            "type": "Array<string>",
            "format": "",
            },
        "offset": {
            "type": "number",
            "format": "int32",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "LLMObsAnnotatedInteractionsByTraceResponse",
    },
    "v2.ListLLMObsAnnotationQueues": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "queueIds": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotationQueuesResponse",
    },
    "v2.CreateLLMObsAnnotationQueue": {
        "body": {
            "type": "LLMObsAnnotationQueueRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotationQueueResponse",
    },
    "v2.DeleteLLMObsAnnotationQueue": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateLLMObsAnnotationQueue": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsAnnotationQueueUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotationQueueResponse",
    },
    "v2.GetLLMObsAnnotatedInteractions": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotatedInteractionsResponse",
    },
    "v2.GetLLMObsAnnotatedInteraction": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "interactionId": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "cursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotatedInteractionResponse",
    },
    "v2.UpsertLLMObsAnnotations": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsAnnotationsRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotationsResponse",
    },
    "v2.DeleteLLMObsAnnotations": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDeleteAnnotationsRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsDeleteAnnotationsResponse",
    },
    "v2.CreateLLMObsAnnotationQueueInteractions": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsAnnotationQueueInteractionsRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotationQueueInteractionsResponse",
    },
    "v2.DeleteLLMObsAnnotationQueueInteractions": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDeleteAnnotationQueueInteractionsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetLLMObsAnnotationQueueLabelSchema": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotationQueueLabelSchemaResponse",
    },
    "v2.UpdateLLMObsAnnotationQueueLabelSchema": {
        "queueId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsAnnotationQueueLabelSchemaUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsAnnotationQueueLabelSchemaResponse",
    },
    "v2.ListLLMObsCustomEvalConfigs": {
        "operationResponseType": "LLMObsCustomEvalConfigListResponse",
    },
    "v2.GetLLMObsCustomEvalConfig": {
        "evalName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsCustomEvalConfigResponse",
    },
    "v2.UpdateLLMObsCustomEvalConfig": {
        "evalName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsCustomEvalConfigUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteLLMObsCustomEvalConfig": {
        "evalName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.AggregateLLMObsExperimentation": {
        "body": {
            "type": "LLMObsExperimentationAnalyticsRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentationAnalyticsResponse",
    },
    "v2.SearchLLMObsExperimentation": {
        "body": {
            "type": "LLMObsExperimentationSearchRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentationSearchResponse",
    },
    "v2.SimpleSearchLLMObsExperimentation": {
        "body": {
            "type": "LLMObsExperimentationSimpleSearchRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentationSimpleSearchResponse",
    },
    "v2.ListLLMObsExperiments": {
        "filterProjectId": {
            "type": "string",
            "format": "",
            },
        "filterDatasetId": {
            "type": "string",
            "format": "",
            },
        "filterId": {
            "type": "string",
            "format": "",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterExperiment": {
            "type": "string",
            "format": "",
            },
        "filterMetadata": {
            "type": "string",
            "format": "",
            },
        "filterParentExperimentId": {
            "type": "string",
            "format": "",
            },
        "filterIsDeleted": {
            "type": "boolean",
            "format": "",
            },
        "includeUserData": {
            "type": "boolean",
            "format": "",
            },
        "includeDatasetNames": {
            "type": "boolean",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "LLMObsExperimentsResponse",
    },
    "v2.CreateLLMObsExperiment": {
        "body": {
            "type": "LLMObsExperimentRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentResponse",
    },
    "v2.DeleteLLMObsExperiments": {
        "body": {
            "type": "LLMObsDeleteExperimentsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateLLMObsExperiment": {
        "experimentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsExperimentUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentResponse",
    },
    "v2.ListLLMObsExperimentEventsV1": {
        "experimentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentSpansResponse",
    },
    "v2.CreateLLMObsExperimentEvents": {
        "experimentId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsExperimentEventsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListLLMObsIntegrationAccounts": {
        "integration": {
            "type": "LLMObsIntegrationName",
            "format": "",
            },
        "operationResponseType": "Array<LLMObsIntegrationAccount>",
    },
    "v2.CreateLLMObsIntegrationInference": {
        "integration": {
            "type": "LLMObsIntegrationName",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsIntegrationInferenceRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsIntegrationInferenceResponse",
    },
    "v2.ListLLMObsIntegrationModels": {
        "integration": {
            "type": "LLMObsIntegrationName",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Array<LLMObsIntegrationModel>",
    },
    "v2.ListLLMObsProjects": {
        "filterId": {
            "type": "string",
            "format": "",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "LLMObsProjectsResponse",
    },
    "v2.CreateLLMObsProject": {
        "body": {
            "type": "LLMObsProjectRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsProjectResponse",
    },
    "v2.DeleteLLMObsProjects": {
        "body": {
            "type": "LLMObsDeleteProjectsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateLLMObsProject": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsProjectUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsProjectResponse",
    },
    "v2.ListLLMObsPrompts": {
        "filterPromptId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsPromptsResponse",
    },
    "v2.CreateLLMObsPrompt": {
        "body": {
            "type": "LLMObsCreatePromptRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsCreatePromptResponse",
    },
    "v2.GetLLMObsPrompt": {
        "promptId": {
            "type": "string",
            "format": "",
            },
        "label": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsPromptSDKResponse",
    },
    "v2.DeleteLLMObsPrompt": {
        "promptId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsDeletedPromptResponse",
    },
    "v2.UpdateLLMObsPrompt": {
        "promptId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsUpdatePromptRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsPromptResponse",
    },
    "v2.ListLLMObsPromptVersions": {
        "promptId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsPromptVersionsResponse",
    },
    "v2.CreateLLMObsPromptVersion": {
        "promptId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsCreatePromptVersionRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsPromptVersionResponse",
    },
    "v2.GetLLMObsPromptVersion": {
        "promptId": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "LLMObsPromptVersionResponse",
    },
    "v2.UpdateLLMObsPromptVersion": {
        "promptId": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "LLMObsUpdatePromptVersionRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsPromptVersionResponse",
    },
    "v2.ListLLMObsSpans": {
        "filterFrom": {
            "type": "string",
            "format": "",
            },
        "filterTo": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterSpanId": {
            "type": "string",
            "format": "",
            },
        "filterTraceId": {
            "type": "string",
            "format": "",
            },
        "filterSpanKind": {
            "type": "string",
            "format": "",
            },
        "filterSpanName": {
            "type": "string",
            "format": "",
            },
        "filterMlApp": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "includeAttachments": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "LLMObsSpansResponse",
    },
    "v2.SearchLLMObsSpans": {
        "body": {
            "type": "LLMObsSearchSpansRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsSpansResponse",
    },
    "v2.ListLLMObsPatternsClusteredPoints": {
        "topicId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageToken": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsPatternsClusteredPointsResponse",
    },
    "v2.ListLLMObsPatternsConfigs": {
        "operationResponseType": "LLMObsPatternsConfigsResponse",
    },
    "v2.UpsertLLMObsPatternsConfig": {
        "body": {
            "type": "LLMObsPatternsConfigUpsertRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsPatternsConfigResponse",
    },
    "v2.GetLLMObsPatternsConfig": {
        "operationResponseType": "LLMObsPatternsConfigResponse",
    },
    "v2.DeleteLLMObsPatternsConfig": {
        "configId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListLLMObsPatternsRuns": {
        "configId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsPatternsRunsResponse",
    },
    "v2.TriggerLLMObsPatterns": {
        "body": {
            "type": "LLMObsPatternsTriggerRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsPatternsTriggerResponse",
    },
    "v2.GetLLMObsPatternsRunStatus": {
        "configId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsPatternsRunStatusResponse",
    },
    "v2.ListLLMObsPatternsTemplates": {
        "operationResponseType": "LLMObsPatternsTemplatesResponse",
    },
    "v2.ListLLMObsPatternsTopics": {
        "configId": {
            "type": "string",
            "format": "",
            },
        "runId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsPatternsTopicsResponse",
    },
    "v2.ListLLMObsPatternsTopicsWithClusteredPoints": {
        "configId": {
            "type": "string",
            "format": "",
            },
        "runId": {
            "type": "string",
            "format": "",
            },
        "includeMetrics": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "LLMObsPatternsTopicsWithClusteredPointsResponse",
    },
    "v2.ListLLMObsDatasets": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "filterId": {
            "type": "string",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "LLMObsDatasetsResponse",
    },
    "v2.CreateLLMObsDataset": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDatasetRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetResponse",
    },
    "v2.DeleteLLMObsDatasets": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDeleteDatasetsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateLLMObsDataset": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDatasetUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetResponse",
    },
    "v2.BatchUpdateLLMObsDataset": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDatasetBatchUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetRecordsMutationResponse",
    },
    "v2.CloneLLMObsDataset": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDatasetCloneRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetResponse",
    },
    "v2.GetLLMObsDatasetDraftState": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetDraftStateResponse",
    },
    "v2.LockLLMObsDatasetDraftState": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetDraftStateResponse",
    },
    "v2.UnlockLLMObsDatasetDraftState": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ExportLLMObsDataset": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "format": {
            "type": "LLMObsDatasetExportFormat",
            "format": "",
            },
        "version": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "string",
    },
    "v2.ListLLMObsDatasetRecords": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "filterVersion": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "LLMObsDatasetRecordsListResponse",
    },
    "v2.CreateLLMObsDatasetRecords": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDatasetRecordsRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetRecordsMutationResponse",
    },
    "v2.UpdateLLMObsDatasetRecords": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDatasetRecordsUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetRecordsMutationResponse",
    },
    "v2.DeleteLLMObsDatasetRecords": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDeleteDatasetRecordsRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.RestoreLLMObsDatasetVersion": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LLMObsDatasetRestoreVersionRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListLLMObsDatasetVersions": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsDatasetVersionsResponse",
    },
    "v2.ListLLMObsExperimentEventsV2": {
        "experimentId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentEventsV2Response",
    },
    "v2.UploadLLMObsDatasetRecordsFile": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "deduplicate": {
            "type": "boolean",
            "format": "",
            },
        "overwrite": {
            "type": "boolean",
            "format": "",
            },
        "tags": {
            "type": "Array<string>",
            "format": "",
            },
        "includeUserData": {
            "type": "boolean",
            "format": "",
            },
        "file": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "{}",
    },
    "v2.ListLLMObsExperimentEvents": {
        "experimentId": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LLMObsExperimentEventsV2Response",
    },
    "v2.SubmitLog": {
        "contentEncoding": {
            "type": "ContentEncoding",
            "format": "",
            },
        "ddtags": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "Array<HTTPLogItem>",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v2.AggregateLogs": {
        "body": {
            "type": "LogsAggregateRequest",
            "format": "",
            },
        "operationResponseType": "LogsAggregateResponse",
    },
    "v2.ListLogsGet": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterIndexes": {
            "type": "Array<string>",
            "format": "",
            },
        "filterFrom": {
            "type": "Date",
            "format": "date-time",
            },
        "filterTo": {
            "type": "Date",
            "format": "date-time",
            },
        "filterStorageTier": {
            "type": "LogsStorageTier",
            "format": "",
            },
        "sort": {
            "type": "LogsSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "LogsListResponse",
    },
    "v2.ListLogs": {
        "body": {
            "type": "LogsListRequest",
            "format": "",
            },
        "operationResponseType": "LogsListResponse",
    },
    "v2.ListArchiveSearches": {
        "operationResponseType": "ArchiveSearchListResponse",
    },
    "v2.CreateArchiveSearch": {
        "body": {
            "type": "ArchiveSearchCreateRequest",
            "format": "",
            },
        "operationResponseType": "ArchiveSearchResponse",
    },
    "v2.GetArchiveSearch": {
        "archiveSearchId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ArchiveSearchResponse",
    },
    "v2.RehydrateArchiveSearch": {
        "archiveSearchId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ArchiveSearchRehydrateRequest",
            "format": "",
            },
        "operationResponseType": "ArchiveSearchResponse",
    },
    "v2.CancelArchiveSearch": {
        "archiveSearchId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ArchiveSearchResponse",
    },
    "v2.GetLogsArchiveOrder": {
        "operationResponseType": "LogsArchiveOrder",
    },
    "v2.UpdateLogsArchiveOrder": {
        "body": {
            "type": "LogsArchiveOrder",
            "format": "",
            },
        "operationResponseType": "LogsArchiveOrder",
    },
    "v2.ListLogsArchives": {
        "operationResponseType": "LogsArchives",
    },
    "v2.CreateLogsArchive": {
        "body": {
            "type": "LogsArchiveCreateRequest",
            "format": "",
            },
        "operationResponseType": "LogsArchive",
    },
    "v2.GetLogsArchive": {
        "archiveId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LogsArchive",
    },
    "v2.UpdateLogsArchive": {
        "archiveId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LogsArchiveCreateRequest",
            "format": "",
            },
        "operationResponseType": "LogsArchive",
    },
    "v2.DeleteLogsArchive": {
        "archiveId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListArchiveReadRoles": {
        "archiveId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RolesResponse",
    },
    "v2.AddReadRoleToArchive": {
        "archiveId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToRole",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.RemoveRoleFromArchive": {
        "archiveId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToRole",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListLogsCustomDestinations": {
        "operationResponseType": "CustomDestinationsResponse",
    },
    "v2.CreateLogsCustomDestination": {
        "body": {
            "type": "CustomDestinationCreateRequest",
            "format": "",
            },
        "operationResponseType": "CustomDestinationResponse",
    },
    "v2.GetLogsCustomDestination": {
        "customDestinationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomDestinationResponse",
    },
    "v2.DeleteLogsCustomDestination": {
        "customDestinationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateLogsCustomDestination": {
        "customDestinationId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CustomDestinationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CustomDestinationResponse",
    },
    "v2.ListLogsMetrics": {
        "operationResponseType": "LogsMetricsResponse",
    },
    "v2.CreateLogsMetric": {
        "body": {
            "type": "LogsMetricCreateRequest",
            "format": "",
            },
        "operationResponseType": "LogsMetricResponse",
    },
    "v2.GetLogsMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "LogsMetricResponse",
    },
    "v2.DeleteLogsMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateLogsMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "LogsMetricUpdateRequest",
            "format": "",
            },
        "operationResponseType": "LogsMetricResponse",
    },
    "v2.ListRestrictionQueries": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "RestrictionQueryListResponse",
    },
    "v2.CreateRestrictionQuery": {
        "body": {
            "type": "RestrictionQueryCreatePayload",
            "format": "",
            },
        "operationResponseType": "RestrictionQueryWithoutRelationshipsResponse",
    },
    "v2.GetRoleRestrictionQuery": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RestrictionQueryListResponse",
    },
    "v2.ListUserRestrictionQueries": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RestrictionQueryListResponse",
    },
    "v2.GetRestrictionQuery": {
        "restrictionQueryId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RestrictionQueryWithRelationshipsResponse",
    },
    "v2.ReplaceRestrictionQuery": {
        "restrictionQueryId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RestrictionQueryUpdatePayload",
            "format": "",
            },
        "operationResponseType": "RestrictionQueryWithoutRelationshipsResponse",
    },
    "v2.DeleteRestrictionQuery": {
        "restrictionQueryId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateRestrictionQuery": {
        "restrictionQueryId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RestrictionQueryUpdatePayload",
            "format": "",
            },
        "operationResponseType": "RestrictionQueryWithoutRelationshipsResponse",
    },
    "v2.ListRestrictionQueryRoles": {
        "restrictionQueryId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "RestrictionQueryRolesResponse",
    },
    "v2.AddRoleToRestrictionQuery": {
        "restrictionQueryId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToRole",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.RemoveRoleFromRestrictionQuery": {
        "restrictionQueryId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToRole",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTagConfigurations": {
        "filterConfigured": {
            "type": "boolean",
            "format": "",
            },
        "filterIsConfigurable": {
            "type": "boolean",
            "format": "",
            },
        "filterIsCustom": {
            "type": "boolean",
            "format": "",
            },
        "filterTagsConfigured": {
            "type": "string",
            "format": "",
            },
        "filterMetricType": {
            "type": "MetricTagConfigurationMetricTypeCategory",
            "format": "",
            },
        "filterIncludePercentiles": {
            "type": "boolean",
            "format": "",
            },
        "filterQueried": {
            "type": "boolean",
            "format": "",
            },
        "filterQueriedWindowSeconds": {
            "type": "number",
            "format": "int64",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterRelatedAssets": {
            "type": "boolean",
            "format": "",
            },
        "filterMetricsId": {
            "type": "string",
            "format": "",
            },
        "filterHistoricalMetrics": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "windowSeconds": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricsAndMetricTagConfigurationsResponse",
    },
    "v2.CreateDerivedMetric": {
        "body": {
            "type": "DerivedMetricCreateRequest",
            "format": "",
            },
        "operationResponseType": "DerivedMetricResponse",
    },
    "v2.GetDerivedMetric": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DerivedMetricResponse",
    },
    "v2.UpdateDerivedMetric": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "DerivedMetricCreateRequest",
            "format": "",
            },
        "operationResponseType": "DerivedMetricResponse",
    },
    "v2.DeleteDerivedMetric": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateHistoricalMetricsConfiguration": {
        "body": {
            "type": "HistoricalMetricsConfigurationCreateRequest",
            "format": "",
            },
        "operationResponseType": "HistoricalMetricsConfigurationResponse",
    },
    "v2.GetHistoricalMetricsConfiguration": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HistoricalMetricsConfigurationResponse",
    },
    "v2.DeleteHistoricalMetricsConfiguration": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTagIndexingRuleExemptions": {
        "filterMetricPrefix": {
            "type": "string",
            "format": "",
            },
        "filterSafe": {
            "type": "boolean",
            "format": "",
            },
        "filterTagIndexingRuleId": {
            "type": "string",
            "format": "uuid",
            },
        "sort": {
            "type": "TagIndexingRuleExemptionSort",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TagIndexingRuleExemptionsResponse",
    },
    "v2.ListMetricMetadata": {
        "filterMetricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricMetadataListResponse",
    },
    "v2.ListMetricTagAggregationEstimates": {
        "filterMetricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricTagAggregationEstimateListResponse",
    },
    "v2.ListTagAggregationRules": {
        "operationResponseType": "MetricTagAggregationRuleListResponse",
    },
    "v2.CreateTagAggregationRule": {
        "body": {
            "type": "MetricTagAggregationRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "MetricTagAggregationRuleMutationResponse",
    },
    "v2.GetTagAggregationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterSearch": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricTagAggregationRuleResponse",
    },
    "v2.DeleteTagAggregationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTagAggregationRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricTagAggregationRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MetricTagAggregationRuleMutationResponse",
    },
    "v2.ListTagIndexingRules": {
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "search": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TagIndexingRulesResponse",
    },
    "v2.CreateTagIndexingRule": {
        "body": {
            "type": "TagIndexingRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "TagIndexingRuleResponse",
    },
    "v2.ReorderTagIndexingRules": {
        "body": {
            "type": "TagIndexingRuleOrderRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetTagIndexingRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TagIndexingRuleResponse",
    },
    "v2.UpdateTagIndexingRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TagIndexingRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TagIndexingRuleResponse",
    },
    "v2.DeleteTagIndexingRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListActiveMetricConfigurations": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "windowSeconds": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "MetricSuggestedTagsAndAggregationsResponse",
    },
    "v2.ListTagsByMetricName": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "windowSeconds": {
            "type": "number",
            "format": "int64",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterMatch": {
            "type": "string",
            "format": "",
            },
        "filterIncludeTagValues": {
            "type": "boolean",
            "format": "",
            },
        "filterAllowPartial": {
            "type": "boolean",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "MetricAllTagsResponse",
    },
    "v2.ListMetricAssets": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricAssetsResponse",
    },
    "v2.EstimateMetricsOutputSeries": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "filterGroups": {
            "type": "string",
            "format": "",
            },
        "filterExcludeTagsMode": {
            "type": "boolean",
            "format": "",
            },
        "filterHoursAgo": {
            "type": "number",
            "format": "int32",
            },
        "filterNumAggregations": {
            "type": "number",
            "format": "int32",
            },
        "filterPct": {
            "type": "boolean",
            "format": "",
            },
        "filterTimespanH": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "MetricEstimateResponse",
    },
    "v2.GetMetricTagCardinalityDetails": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricTagCardinalitiesResponse",
    },
    "v2.GetTagIndexingRuleExemption": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TagIndexingRuleExemptionResponse",
    },
    "v2.UpdateTagIndexingRuleExemption": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TagIndexingRuleExemptionUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TagIndexingRuleExemptionResponse",
    },
    "v2.CreateTagIndexingRuleExemption": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TagIndexingRuleExemptionCreateRequest",
            "format": "",
            },
        "operationResponseType": "TagIndexingRuleExemptionResponse",
    },
    "v2.DeleteTagIndexingRuleExemption": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTagIndexingRulesForMetric": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TagIndexingRulesResponse",
    },
    "v2.ListTagConfigurationByName": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MetricTagConfigurationResponse",
    },
    "v2.CreateTagConfiguration": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricTagConfigurationCreateRequest",
            "format": "",
            },
        "operationResponseType": "MetricTagConfigurationResponse",
    },
    "v2.DeleteTagConfiguration": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTagConfiguration": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricTagConfigurationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MetricTagConfigurationResponse",
    },
    "v2.ListVolumesByMetricName": {
        "metricName": {
            "type": "string",
            "format": "",
            },
        "windowSeconds": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "MetricVolumesResponse",
    },
    "v2.QueryScalarData": {
        "body": {
            "type": "ScalarFormulaQueryRequest",
            "format": "",
            },
        "operationResponseType": "ScalarFormulaQueryResponse",
    },
    "v2.QueryTimeseriesData": {
        "body": {
            "type": "TimeseriesFormulaQueryRequest",
            "format": "",
            },
        "operationResponseType": "TimeseriesFormulaQueryResponse",
    },
    "v2.SubmitMetrics": {
        "contentEncoding": {
            "type": "MetricContentEncoding",
            "format": "",
            },
        "body": {
            "type": "MetricPayload",
            "format": "",
            },
        "operationResponseType": "IntakePayloadAccepted",
    },
    "v2.ListAgentFilteringEntries": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterSearch": {
            "type": "string",
            "format": "",
            },
        "filterType": {
            "type": "MetricAgentFilteringEntryType",
            "format": "",
            },
        "sort": {
            "type": "MetricFilteringEntrySort",
            "format": "",
            },
        "operationResponseType": "MetricAgentFilteringEntryListResponse",
    },
    "v2.ListAgentFilteringRules": {
        "sort": {
            "type": "MetricFilteringRuleSort",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "MetricAgentFilteringRuleListResponse",
    },
    "v2.CreateAgentFilteringRule": {
        "body": {
            "type": "MetricAgentFilteringRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "MetricAgentFilteringRuleMutationResponse",
    },
    "v2.GetAgentFilteringRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterSearch": {
            "type": "string",
            "format": "",
            },
        "filterType": {
            "type": "MetricAgentFilteringEntryType",
            "format": "",
            },
        "sort": {
            "type": "MetricFilteringEntrySort",
            "format": "",
            },
        "operationResponseType": "MetricAgentFilteringRuleResponse",
    },
    "v2.UpdateAgentFilteringRuleEntries": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricAgentFilteringRuleReplaceRequest",
            "format": "",
            },
        "operationResponseType": "MetricAgentFilteringRuleMutationResponse",
    },
    "v2.DeleteAgentFilteringRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAgentFilteringRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricAgentFilteringRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MetricAgentFilteringRuleMutationResponse",
    },
    "v2.ListFilteringRules": {
        "sort": {
            "type": "MetricFilteringRuleSort",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "MetricFilteringRuleListResponse",
    },
    "v2.ListServerFilteringEntries": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterSearch": {
            "type": "string",
            "format": "",
            },
        "filterType": {
            "type": "MetricServerFilteringEntryType",
            "format": "",
            },
        "sort": {
            "type": "MetricFilteringEntrySort",
            "format": "",
            },
        "operationResponseType": "MetricServerFilteringEntryListResponse",
    },
    "v2.ListServerFilteringRules": {
        "sort": {
            "type": "MetricFilteringRuleSort",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "MetricServerFilteringRuleListResponse",
    },
    "v2.CreateServerFilteringRule": {
        "body": {
            "type": "MetricServerFilteringRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "MetricServerFilteringRuleMutationResponse",
    },
    "v2.GetServerFilteringRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterSearch": {
            "type": "string",
            "format": "",
            },
        "filterType": {
            "type": "MetricServerFilteringEntryType",
            "format": "",
            },
        "sort": {
            "type": "MetricFilteringEntrySort",
            "format": "",
            },
        "operationResponseType": "MetricServerFilteringRuleResponse",
    },
    "v2.UpdateServerFilteringRuleEntries": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricServerFilteringRuleReplaceRequest",
            "format": "",
            },
        "operationResponseType": "MetricServerFilteringRuleMutationResponse",
    },
    "v2.DeleteServerFilteringRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateServerFilteringRule": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MetricServerFilteringRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MetricServerFilteringRuleMutationResponse",
    },
    "v2.GetModelLabArtifactContent": {
        "projectId": {
            "type": "string",
            "format": "",
            },
        "artifactPath": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "HttpFile",
    },
    "v2.ListModelLabRunFacetKeys": {
        "filterProjectId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ModelLabFacetKeysResponse",
    },
    "v2.ListModelLabRunFacetValues": {
        "filterProjectId": {
            "type": "number",
            "format": "int64",
            },
        "facetType": {
            "type": "ModelLabFacetType",
            "format": "",
            },
        "facetName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ModelLabFacetValuesResponse",
    },
    "v2.ListModelLabProjectFacetKeys": {
        "operationResponseType": "ModelLabFacetKeysResponse",
    },
    "v2.ListModelLabProjectFacetValues": {
        "facetType": {
            "type": "ModelLabProjectFacetType",
            "format": "",
            },
        "facetName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ModelLabFacetValuesResponse",
    },
    "v2.ListModelLabProjects": {
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterOwnerId": {
            "type": "string",
            "format": "uuid",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ModelLabProjectsResponse",
    },
    "v2.GetModelLabProject": {
        "projectId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ModelLabProjectResponse",
    },
    "v2.ListModelLabProjectArtifacts": {
        "projectId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ModelLabProjectArtifactsResponse",
    },
    "v2.AddModelLabProjectOwner": {
        "projectId": {
            "type": "number",
            "format": "int64",
            },
        "userId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.RemoveModelLabProjectOwner": {
        "projectId": {
            "type": "number",
            "format": "int64",
            },
        "userId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.StarModelLabProject": {
        "projectId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UnstarModelLabProject": {
        "projectId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.ListModelLabRuns": {
        "filterId": {
            "type": "string",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterOwnerId": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "ModelLabRunStatus",
            "format": "",
            },
        "filterProjectId": {
            "type": "number",
            "format": "int64",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterParams": {
            "type": "string",
            "format": "",
            },
        "filterParentRunId": {
            "type": "string",
            "format": "",
            },
        "pinnedFirst": {
            "type": "boolean",
            "format": "",
            },
        "includePinned": {
            "type": "boolean",
            "format": "",
            },
        "includeDescendantMatches": {
            "type": "boolean",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ModelLabRunsResponse",
    },
    "v2.GetModelLabRun": {
        "runId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ModelLabRunResponse",
    },
    "v2.DeleteModelLabRun": {
        "runId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateModelLabRun": {
        "runId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "ModelLabRunUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ModelLabRunResponse",
    },
    "v2.ListModelLabRunArtifacts": {
        "runId": {
            "type": "number",
            "format": "int64",
            },
        "path": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ModelLabRunArtifactsResponse",
    },
    "v2.PinModelLabRun": {
        "runId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.UnpinModelLabRun": {
        "runId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.GetMonitorNotificationRules": {
        "page": {
            "type": "number",
            "format": "int32",
            },
        "perPage": {
            "type": "number",
            "format": "int32",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filters": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MonitorNotificationRuleListResponse",
    },
    "v2.CreateMonitorNotificationRule": {
        "body": {
            "type": "MonitorNotificationRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "MonitorNotificationRuleResponse",
    },
    "v2.GetMonitorNotificationRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MonitorNotificationRuleResponse",
    },
    "v2.DeleteMonitorNotificationRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateMonitorNotificationRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MonitorNotificationRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MonitorNotificationRuleResponse",
    },
    "v2.ListMonitorConfigPolicies": {
        "operationResponseType": "MonitorConfigPolicyListResponse",
    },
    "v2.CreateMonitorConfigPolicy": {
        "body": {
            "type": "MonitorConfigPolicyCreateRequest",
            "format": "",
            },
        "operationResponseType": "MonitorConfigPolicyResponse",
    },
    "v2.GetMonitorConfigPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MonitorConfigPolicyResponse",
    },
    "v2.DeleteMonitorConfigPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateMonitorConfigPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MonitorConfigPolicyEditRequest",
            "format": "",
            },
        "operationResponseType": "MonitorConfigPolicyResponse",
    },
    "v2.ListMonitorUserTemplates": {
        "operationResponseType": "MonitorUserTemplateListResponse",
    },
    "v2.CreateMonitorUserTemplate": {
        "body": {
            "type": "MonitorUserTemplateCreateRequest",
            "format": "",
            },
        "operationResponseType": "MonitorUserTemplateCreateResponse",
    },
    "v2.ValidateMonitorUserTemplate": {
        "body": {
            "type": "MonitorUserTemplateCreateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetMonitorUserTemplate": {
        "templateId": {
            "type": "string",
            "format": "",
            },
        "withAllVersions": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "MonitorUserTemplateResponse",
    },
    "v2.UpdateMonitorUserTemplate": {
        "templateId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MonitorUserTemplateUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MonitorUserTemplateResponse",
    },
    "v2.DeleteMonitorUserTemplate": {
        "templateId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ValidateExistingMonitorUserTemplate": {
        "templateId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "MonitorUserTemplateUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListDevices": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filterTag": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListDevicesResponse",
    },
    "v2.GetDevice": {
        "deviceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetDeviceResponse",
    },
    "v2.GetInterfaces": {
        "deviceId": {
            "type": "string",
            "format": "",
            },
        "getIpAddresses": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "GetInterfacesResponse",
    },
    "v2.ListDeviceUserTags": {
        "deviceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListTagsResponse",
    },
    "v2.UpdateDeviceUserTags": {
        "deviceId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ListTagsResponse",
            "format": "",
            },
        "operationResponseType": "ListTagsResponse",
    },
    "v2.ListInterfaceUserTags": {
        "interfaceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListInterfaceTagsResponse",
    },
    "v2.UpdateInterfaceUserTags": {
        "interfaceId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ListInterfaceTagsResponse",
            "format": "",
            },
        "operationResponseType": "ListInterfaceTagsResponse",
    },
    "v2.GetAggregatedConnections": {
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "groupBy": {
            "type": "string",
            "format": "",
            },
        "tags": {
            "type": "string",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "SingleAggregatedConnectionResponseArray",
    },
    "v2.GetAggregatedDns": {
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "groupBy": {
            "type": "string",
            "format": "",
            },
        "tags": {
            "type": "string",
            "format": "",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "SingleAggregatedDnsResponseArray",
    },
    "v2.GetOIDCDiscoveryDocument": {
        "operationResponseType": "OIDCDiscoveryDocument",
    },
    "v2.GetOAuth2WellKnownSites": {
        "operationResponseType": "OAuth2WellKnownSitesResponse",
    },
    "v2.GetScopesRestriction": {
        "clientUuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OAuthScopesRestrictionResponse",
    },
    "v2.UpsertScopesRestriction": {
        "clientUuid": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "UpsertOAuthScopesRestrictionRequest",
            "format": "",
            },
        "operationResponseType": "OAuthScopesRestrictionResponse",
    },
    "v2.DeleteScopesRestriction": {
        "clientUuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.RegisterOAuthClient": {
        "body": {
            "type": "OAuthClientRegistrationRequest",
            "format": "",
            },
        "operationResponseType": "OAuthClientRegistrationResponse",
    },
    "v2.ListPipelines": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListPipelinesResponse",
    },
    "v2.CreatePipeline": {
        "body": {
            "type": "ObservabilityPipelineSpec",
            "format": "",
            },
        "operationResponseType": "ObservabilityPipeline",
    },
    "v2.ValidatePipeline": {
        "body": {
            "type": "ObservabilityPipelineSpec",
            "format": "",
            },
        "operationResponseType": "ValidationResponse",
    },
    "v2.GetPipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ObservabilityPipeline",
    },
    "v2.UpdatePipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ObservabilityPipeline",
            "format": "",
            },
        "operationResponseType": "ObservabilityPipeline",
    },
    "v2.DeletePipeline": {
        "pipelineId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOnCallEscalationPolicies": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterTeamId": {
            "type": "string",
            "format": "",
            },
        "filterUserId": {
            "type": "string",
            "format": "",
            },
        "filterScheduleId": {
            "type": "string",
            "format": "",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterTagsAny": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "EscalationPolicies",
    },
    "v2.CreateOnCallEscalationPolicy": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "EscalationPolicyCreateRequest",
            "format": "",
            },
        "operationResponseType": "EscalationPolicy",
    },
    "v2.GetOnCallEscalationPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "EscalationPolicy",
    },
    "v2.UpdateOnCallEscalationPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "EscalationPolicyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "EscalationPolicy",
    },
    "v2.DeleteOnCallEscalationPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOnCallPages": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "OnCallPagesSort",
            "format": "",
            },
        "operationResponseType": "OnCallPagesResponse",
    },
    "v2.GetOnCallPage": {
        "pageId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OnCallPageResponse",
    },
    "v2.CreateOnCallPageComment": {
        "pageId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateOnCallPageCommentRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOnCallSchedules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Schedules",
    },
    "v2.CreateOnCallSchedule": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ScheduleCreateRequest",
            "format": "",
            },
        "operationResponseType": "Schedule",
    },
    "v2.GetOnCallSchedule": {
        "include": {
            "type": "string",
            "format": "",
            },
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Schedule",
    },
    "v2.UpdateOnCallSchedule": {
        "include": {
            "type": "string",
            "format": "",
            },
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ScheduleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "Schedule",
    },
    "v2.DeleteOnCallSchedule": {
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetScheduleOnCallUser": {
        "include": {
            "type": "string",
            "format": "",
            },
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "filterAtTs": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Shift",
    },
    "v2.ListScheduleOverrides": {
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "filterStart": {
            "type": "Date",
            "format": "date-time",
            },
        "filterEnd": {
            "type": "Date",
            "format": "date-time",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "Overrides",
    },
    "v2.CreateScheduleOverrides": {
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateOverridesRequest",
            "format": "",
            },
        "operationResponseType": "OverrideCreateResponse",
    },
    "v2.DeleteScheduleOverride": {
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "overrideId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetScheduleOnCallResponders": {
        "include": {
            "type": "string",
            "format": "",
            },
        "scheduleId": {
            "type": "string",
            "format": "",
            },
        "filterPosition": {
            "type": "string",
            "format": "",
            },
        "filterAtTs": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ScheduleOnCallResponders",
    },
    "v2.ListOnCallTeams": {
        "operationResponseType": "OnCallTeamsResponse",
    },
    "v2.GetOnCallTeam": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OnCallTeamResponse",
    },
    "v2.GetTeamOnCallUsers": {
        "include": {
            "type": "string",
            "format": "",
            },
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamOnCallResponders",
    },
    "v2.GetOnCallTeamRoutingRules": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamRoutingRules",
    },
    "v2.SetOnCallTeamRoutingRules": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TeamRoutingRulesRequest",
            "format": "",
            },
        "operationResponseType": "TeamRoutingRules",
    },
    "v2.ListUserNotificationChannels": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListNotificationChannelsResponse",
    },
    "v2.CreateUserNotificationChannel": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateUserNotificationChannelRequest",
            "format": "",
            },
        "operationResponseType": "NotificationChannel",
    },
    "v2.GetUserNotificationChannel": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "channelId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "NotificationChannel",
    },
    "v2.DeleteUserNotificationChannel": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "channelId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListUserNotificationRules": {
        "include": {
            "type": "string",
            "format": "",
            },
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListOnCallNotificationRulesResponse",
    },
    "v2.CreateUserNotificationRule": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateOnCallNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "OnCallNotificationRule",
    },
    "v2.GetUserNotificationRule": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OnCallNotificationRule",
    },
    "v2.UpdateUserNotificationRule": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateOnCallNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "OnCallNotificationRule",
    },
    "v2.DeleteUserNotificationRule": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateOnCallPage": {
        "body": {
            "type": "CreatePageRequest",
            "format": "",
            },
        "operationResponseType": "CreatePageResponse",
    },
    "v2.AcknowledgeOnCallPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.EscalateOnCallPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.RerouteOnCallPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RerouteOnCallPageRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ResolveOnCallPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.DisableCustomerOrg": {
        "body": {
            "type": "CustomerOrgDisableRequest",
            "format": "",
            },
        "operationResponseType": "CustomerOrgDisableResponse",
    },
    "v2.ListOrgAuthorizedClients": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterOauth2ClientName": {
            "type": "string",
            "format": "",
            },
        "filterDisabled": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OrgAuthorizedClientsResponse",
    },
    "v2.GetOrgAuthorizedClient": {
        "orgAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "filterUserAuthorizedClientsDisabled": {
            "type": "string",
            "format": "",
            },
        "filterUserAuthorizedClientsUserDisabled": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OrgAuthorizedClientResponse",
    },
    "v2.DeleteOrgAuthorizedClient": {
        "orgAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOrgAuthorizedClient": {
        "orgAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "OrgAuthorizedClientUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OrgAuthorizedClientResponse",
    },
    "v2.DeleteOrgAuthorizedClientAllUserAuthorizations": {
        "orgAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOrgAuthorizedClientUserAuthorizations": {
        "orgAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "OrgAuthorizedClientUserAuthorizationsSort",
            "format": "",
            },
        "filterDisabled": {
            "type": "string",
            "format": "",
            },
        "filterUserName": {
            "type": "string",
            "format": "",
            },
        "filterUserEmail": {
            "type": "string",
            "format": "",
            },
        "filterUserDisabled": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserAuthorizedClientsResponse",
    },
    "v2.DeleteOrgAuthorizedClientUserAuthorization": {
        "orgAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "userAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOrgConnections": {
        "sinkOrgId": {
            "type": "string",
            "format": "",
            },
        "sourceOrgId": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "offset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "OrgConnectionListResponse",
    },
    "v2.CreateOrgConnections": {
        "body": {
            "type": "OrgConnectionCreateRequest",
            "format": "",
            },
        "operationResponseType": "OrgConnectionResponse",
    },
    "v2.DeleteOrgConnections": {
        "connectionId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOrgConnections": {
        "connectionId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "OrgConnectionUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OrgConnectionResponse",
    },
    "v2.ListOrgGroupMemberships": {
        "filterOrgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "filterOrgUuid": {
            "type": "string",
            "format": "uuid",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "OrgGroupMembershipSortOption",
            "format": "",
            },
        "operationResponseType": "OrgGroupMembershipListResponse",
    },
    "v2.CreateOrgGroupMemberships": {
        "body": {
            "type": "OrgGroupMembershipCreateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.BulkUpdateOrgGroupMemberships": {
        "body": {
            "type": "OrgGroupMembershipBulkUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupMembershipListResponse",
    },
    "v2.DeleteOrgGroupMemberships": {
        "filterOrgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "OrgGroupMembershipBulkDeleteRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetOrgGroupMembership": {
        "orgGroupMembershipId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OrgGroupMembershipResponse",
    },
    "v2.DeleteOrgGroupMembership": {
        "orgGroupMembershipId": {
            "type": "string",
            "format": "uuid",
            },
        "filterOrgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOrgGroupMembership": {
        "orgGroupMembershipId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "OrgGroupMembershipUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupMembershipResponse",
    },
    "v2.ListOrgGroupPolicies": {
        "filterOrgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "filterPolicyName": {
            "type": "string",
            "format": "",
            },
        "filterPolicyType": {
            "type": "OrgGroupPolicyFilterPolicyTypeValue",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "OrgGroupPolicySortOption",
            "format": "",
            },
        "operationResponseType": "OrgGroupPolicyListResponse",
    },
    "v2.CreateOrgGroupPolicy": {
        "body": {
            "type": "OrgGroupPolicyCreateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupPolicyResponse",
    },
    "v2.GetOrgGroupPolicy": {
        "orgGroupPolicyId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OrgGroupPolicyResponse",
    },
    "v2.DeleteOrgGroupPolicy": {
        "orgGroupPolicyId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOrgGroupPolicy": {
        "orgGroupPolicyId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "OrgGroupPolicyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupPolicyResponse",
    },
    "v2.ListOrgGroupPolicyConfigs": {
        "operationResponseType": "OrgGroupPolicyConfigListResponse",
    },
    "v2.ListOrgGroupPolicyOverrides": {
        "filterOrgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "filterPolicyId": {
            "type": "string",
            "format": "uuid",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "OrgGroupPolicyOverrideSortOption",
            "format": "",
            },
        "operationResponseType": "OrgGroupPolicyOverrideListResponse",
    },
    "v2.CreateOrgGroupPolicyOverride": {
        "body": {
            "type": "OrgGroupPolicyOverrideCreateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupPolicyOverrideResponse",
    },
    "v2.GetOrgGroupPolicyOverride": {
        "orgGroupPolicyOverrideId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OrgGroupPolicyOverrideResponse",
    },
    "v2.DeleteOrgGroupPolicyOverride": {
        "orgGroupPolicyOverrideId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOrgGroupPolicyOverride": {
        "orgGroupPolicyOverrideId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "OrgGroupPolicyOverrideUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupPolicyOverrideResponse",
    },
    "v2.ListOrgGroupPolicySuggestions": {
        "filterOrgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OrgGroupPolicySuggestionListResponse",
    },
    "v2.ListOrgGroups": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "OrgGroupSortOption",
            "format": "",
            },
        "operationResponseType": "OrgGroupListResponse",
    },
    "v2.CreateOrgGroup": {
        "body": {
            "type": "OrgGroupCreateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupResponse",
    },
    "v2.GetOrgGroup": {
        "orgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OrgGroupResponse",
    },
    "v2.DeleteOrgGroup": {
        "orgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateOrgGroup": {
        "orgGroupId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "OrgGroupUpdateRequest",
            "format": "",
            },
        "operationResponseType": "OrgGroupResponse",
    },
    "v2.ListPermissions": {
        "includeScopes": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "PermissionsResponse",
    },
    "v2.ListRoles": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "RolesSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RolesResponse",
    },
    "v2.CreateRole": {
        "body": {
            "type": "RoleCreateRequest",
            "format": "",
            },
        "operationResponseType": "RoleCreateResponse",
    },
    "v2.ListRoleTemplates": {
        "operationResponseType": "RoleTemplateArray",
    },
    "v2.GetRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RoleResponse",
    },
    "v2.DeleteRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RoleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RoleUpdateResponse",
    },
    "v2.CloneRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RoleCloneRequest",
            "format": "",
            },
        "operationResponseType": "RoleResponse",
    },
    "v2.ListRolePermissions": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PermissionsResponse",
    },
    "v2.AddPermissionToRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToPermission",
            "format": "",
            },
        "operationResponseType": "PermissionsResponse",
    },
    "v2.RemovePermissionFromRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToPermission",
            "format": "",
            },
        "operationResponseType": "PermissionsResponse",
    },
    "v2.ListRoleUsers": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UsersResponse",
    },
    "v2.AddUserToRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToUser",
            "format": "",
            },
        "operationResponseType": "UsersResponse",
    },
    "v2.RemoveUserFromRole": {
        "roleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RelationshipToUser",
            "format": "",
            },
        "operationResponseType": "UsersResponse",
    },
    "v2.ListPowerpacks": {
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListPowerpacksResponse",
    },
    "v2.CreatePowerpack": {
        "body": {
            "type": "Powerpack",
            "format": "",
            },
        "operationResponseType": "PowerpackResponse",
    },
    "v2.GetPowerpack": {
        "powerpackId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PowerpackResponse",
    },
    "v2.DeletePowerpack": {
        "powerpackId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdatePowerpack": {
        "powerpackId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "Powerpack",
            "format": "",
            },
        "operationResponseType": "PowerpackResponse",
    },
    "v2.ListProcesses": {
        "search": {
            "type": "string",
            "format": "",
            },
        "tags": {
            "type": "string",
            "format": "",
            },
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ProcessSummariesResponse",
    },
    "v2.SubmitProductAnalyticsEvent": {
        "body": {
            "type": "ProductAnalyticsServerSideEventItem",
            "format": "",
            },
        "operationResponseType": "any",
    },
    "v2.QueryProductAnalyticsList": {
        "body": {
            "type": "ProductAnalyticsAnalyticsListRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsAnalyticsListResponse",
    },
    "v2.QueryProductAnalyticsScalar": {
        "body": {
            "type": "ProductAnalyticsAnalyticsRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsScalarResponse",
    },
    "v2.QueryProductAnalyticsTimeseries": {
        "body": {
            "type": "ProductAnalyticsAnalyticsRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsTimeseriesResponse",
    },
    "v2.QueryProductAnalyticsJourneyFunnel": {
        "body": {
            "type": "ProductAnalyticsJourneyFunnelRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsJourneyFunnelResponse",
    },
    "v2.QueryProductAnalyticsJourneyList": {
        "body": {
            "type": "ProductAnalyticsJourneyListRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsJourneyListResponse",
    },
    "v2.QueryProductAnalyticsJourneyScalar": {
        "body": {
            "type": "ProductAnalyticsJourneyScalarRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsJourneyScalarResponse",
    },
    "v2.QueryProductAnalyticsJourneyTimeseries": {
        "body": {
            "type": "ProductAnalyticsFormulaJourneyRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsJourneyTimeseriesResponse",
    },
    "v2.QueryProductAnalyticsRetentionGrid": {
        "body": {
            "type": "ProductAnalyticsRetentionGridRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsRetentionGridResponse",
    },
    "v2.QueryProductAnalyticsRetentionList": {
        "body": {
            "type": "ProductAnalyticsRetentionListRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsRetentionListResponse",
    },
    "v2.QueryProductAnalyticsRetentionScalar": {
        "body": {
            "type": "ProductAnalyticsFormulaRetentionRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsScalarResponse",
    },
    "v2.QueryProductAnalyticsRetentionTimeseries": {
        "body": {
            "type": "ProductAnalyticsFormulaRetentionRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsTimeseriesResponse",
    },
    "v2.QueryProductAnalyticsSankey": {
        "body": {
            "type": "ProductAnalyticsSankeyRequest",
            "format": "",
            },
        "operationResponseType": "ProductAnalyticsSankeyResponse",
    },
    "v2.GetAccountFacetInfo": {
        "body": {
            "type": "FacetInfoRequest",
            "format": "",
            },
        "operationResponseType": "FacetInfoResponse",
    },
    "v2.QueryAccounts": {
        "body": {
            "type": "QueryAccountRequest",
            "format": "",
            },
        "operationResponseType": "QueryResponse",
    },
    "v2.QueryEventFilteredUsers": {
        "body": {
            "type": "QueryEventFilteredUsersRequest",
            "format": "",
            },
        "operationResponseType": "QueryResponse",
    },
    "v2.GetUserFacetInfo": {
        "body": {
            "type": "FacetInfoRequest",
            "format": "",
            },
        "operationResponseType": "FacetInfoResponse",
    },
    "v2.QueryUsers": {
        "body": {
            "type": "QueryUsersRequest",
            "format": "",
            },
        "operationResponseType": "QueryResponse",
    },
    "v2.DeleteUserProfile": {
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetMapping": {
        "entity": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetMappingResponse",
    },
    "v2.UpdateConnection": {
        "entity": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateConnectionRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateConnection": {
        "entity": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateConnectionRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteConnection": {
        "id": {
            "type": "string",
            "format": "",
            },
        "entity": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListConnections": {
        "entity": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListConnectionsResponse",
    },
    "v2.ListProductCatalogSKUs": {
        "version": {
            "type": "ProductCatalogSKUsAPIVersion",
            "format": "",
            },
        "asOfDate": {
            "type": "Date",
            "format": "date",
            },
        "operationResponseType": "ProductCatalogSKUsResponse",
    },
    "v2.GetPrunedTraceByID": {
        "traceId": {
            "type": "string",
            "format": "",
            },
        "expandSpanId": {
            "type": "number",
            "format": "int64",
            },
        "timeHint": {
            "type": "number",
            "format": "int32",
            },
        "forceSource": {
            "type": "string",
            "format": "",
            },
        "includePath": {
            "type": "Array<string>",
            "format": "",
            },
        "tagInclude": {
            "type": "Array<string>",
            "format": "",
            },
        "tagExclude": {
            "type": "Array<string>",
            "format": "",
            },
        "onlyServiceEntrySpans": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "PrunedTraceResponse",
    },
    "v2.GetTraceByID": {
        "traceId": {
            "type": "string",
            "format": "",
            },
        "includeFields": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "TraceResponse",
    },
    "v2.BatchRowsQuery": {
        "body": {
            "type": "BatchRowsQueryRequest",
            "format": "",
            },
        "operationResponseType": "BatchRowsQueryResponse",
    },
    "v2.ListTables": {
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "ReferenceTableSortType",
            "format": "",
            },
        "filterStatus": {
            "type": "string",
            "format": "",
            },
        "filterTableNameExact": {
            "type": "string",
            "format": "",
            },
        "filterTableNameContains": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TableResultV2Array",
    },
    "v2.CreateReferenceTable": {
        "body": {
            "type": "CreateTableRequest",
            "format": "",
            },
        "operationResponseType": "TableResultV2",
    },
    "v2.GetTable": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TableResultV2",
    },
    "v2.DeleteTable": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateReferenceTable": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchTableRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetRowsByID": {
        "id": {
            "type": "string",
            "format": "",
            },
        "rowId": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "TableRowResourceArray",
    },
    "v2.UpsertRows": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "BatchUpsertRowsRequestArray",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteRows": {
        "id": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "BatchDeleteRowsRequestArray",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListReferenceTableRows": {
        "id": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageContinuationToken": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListRowsResponse",
    },
    "v2.CreateReferenceTableUpload": {
        "body": {
            "type": "CreateUploadRequest",
            "format": "",
            },
        "operationResponseType": "CreateUploadResponse",
    },
    "v2.ListApplicationSecurityWAFCustomRules": {
        "operationResponseType": "ApplicationSecurityWafCustomRuleListResponse",
    },
    "v2.CreateApplicationSecurityWafCustomRule": {
        "body": {
            "type": "ApplicationSecurityWafCustomRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityWafCustomRuleResponse",
    },
    "v2.GetApplicationSecurityWafCustomRule": {
        "customRuleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityWafCustomRuleResponse",
    },
    "v2.UpdateApplicationSecurityWafCustomRule": {
        "customRuleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationSecurityWafCustomRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityWafCustomRuleResponse",
    },
    "v2.DeleteApplicationSecurityWafCustomRule": {
        "customRuleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListApplicationSecurityWafExclusionFilters": {
        "operationResponseType": "ApplicationSecurityWafExclusionFiltersResponse",
    },
    "v2.CreateApplicationSecurityWafExclusionFilter": {
        "body": {
            "type": "ApplicationSecurityWafExclusionFilterCreateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityWafExclusionFilterResponse",
    },
    "v2.GetApplicationSecurityWafExclusionFilter": {
        "exclusionFilterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityWafExclusionFilterResponse",
    },
    "v2.UpdateApplicationSecurityWafExclusionFilter": {
        "exclusionFilterId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationSecurityWafExclusionFilterUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityWafExclusionFilterResponse",
    },
    "v2.DeleteApplicationSecurityWafExclusionFilter": {
        "exclusionFilterId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListApplicationSecurityWAFPolicies": {
        "filterEnv": {
            "type": "string",
            "format": "",
            },
        "filterService": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityPolicyListResponse",
    },
    "v2.CreateApplicationSecurityWafPolicy": {
        "body": {
            "type": "ApplicationSecurityPolicyCreateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityPolicyResponse",
    },
    "v2.GetApplicationSecurityWafPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityPolicyResponse",
    },
    "v2.UpdateApplicationSecurityWafPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationSecurityPolicyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityPolicyResponse",
    },
    "v2.DeleteApplicationSecurityWafPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListApplicationSecurityDataScanners": {
        "operationResponseType": "ApplicationSecurityDataScannersResponse",
    },
    "v2.CreateApplicationSecurityDataScanner": {
        "body": {
            "type": "ApplicationSecurityDataScannerCreateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityDataScannerResponse",
    },
    "v2.GetApplicationSecurityDataScanner": {
        "scannerId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityDataScannerResponse",
    },
    "v2.UpdateApplicationSecurityDataScanner": {
        "scannerId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationSecurityDataScannerUpdateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityDataScannerResponse",
    },
    "v2.DeleteApplicationSecurityDataScanner": {
        "scannerId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetAsmServiceByName": {
        "serviceFilter": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ApplicationSecurityServicesResponse",
    },
    "v2.ListCSMThreatsAgentRules": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudWorkloadSecurityAgentRulesListResponse",
    },
    "v2.CreateCSMThreatsAgentRule": {
        "body": {
            "type": "CloudWorkloadSecurityAgentRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "CloudWorkloadSecurityAgentRuleResponse",
    },
    "v2.GetCSMThreatsAgentRule": {
        "agentRuleId": {
            "type": "string",
            "format": "",
            },
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudWorkloadSecurityAgentRuleResponse",
    },
    "v2.DeleteCSMThreatsAgentRule": {
        "agentRuleId": {
            "type": "string",
            "format": "",
            },
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCSMThreatsAgentRule": {
        "agentRuleId": {
            "type": "string",
            "format": "",
            },
        "policyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CloudWorkloadSecurityAgentRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CloudWorkloadSecurityAgentRuleResponse",
    },
    "v2.ListCSMThreatsAgentPolicies": {
        "operationResponseType": "CloudWorkloadSecurityAgentPoliciesListResponse",
    },
    "v2.CreateCSMThreatsAgentPolicy": {
        "body": {
            "type": "CloudWorkloadSecurityAgentPolicyCreateRequest",
            "format": "",
            },
        "operationResponseType": "CloudWorkloadSecurityAgentPolicyResponse",
    },
    "v2.DownloadCSMThreatsPolicy": {
        "operationResponseType": "HttpFile",
    },
    "v2.GetCSMThreatsAgentPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CloudWorkloadSecurityAgentPolicyResponse",
    },
    "v2.DeleteCSMThreatsAgentPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCSMThreatsAgentPolicy": {
        "policyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CloudWorkloadSecurityAgentPolicyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "CloudWorkloadSecurityAgentPolicyResponse",
    },
    "v2.SearchCSMThreatsAgentEvents": {
        "body": {
            "type": "CSMThreatsAgentEventsSearchRequest",
            "format": "",
            },
        "operationResponseType": "CSMThreatsAgentEventsResponse",
    },
    "v2.GetRUMSdkConfig": {
        "configId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RUMSdkConfigResponse",
    },
    "v2.UpdateRUMSdkConfig": {
        "configId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RUMSdkConfigUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMSdkConfigResponse",
    },
    "v2.ListReplayHeatmapSnapshots": {
        "filterDeviceType": {
            "type": "string",
            "format": "",
            },
        "filterViewName": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterApplicationId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "SnapshotArray",
    },
    "v2.CreateReplayHeatmapSnapshot": {
        "body": {
            "type": "SnapshotCreateRequest",
            "format": "",
            },
        "operationResponseType": "Snapshot",
    },
    "v2.DeleteReplayHeatmapSnapshot": {
        "snapshotId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateReplayHeatmapSnapshot": {
        "snapshotId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SnapshotUpdateRequest",
            "format": "",
            },
        "operationResponseType": "Snapshot",
    },
    "v2.ListDatasetReportSchedules": {
        "datasetId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DatasetReportScheduleListResponse",
    },
    "v2.PrintReport": {
        "body": {
            "type": "PrintReportRequest",
            "format": "",
            },
        "operationResponseType": "PrintReportResponse",
    },
    "v2.CreateReportSchedule": {
        "body": {
            "type": "ReportScheduleCreateRequest",
            "format": "",
            },
        "operationResponseType": "ReportScheduleResponse",
    },
    "v2.ListReportSchedules": {
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "filterTitle": {
            "type": "string",
            "format": "",
            },
        "filterAuthorUuid": {
            "type": "string",
            "format": "uuid",
            },
        "filterRecipients": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ReportScheduleListResponse",
    },
    "v2.GetReportSchedulesForResource": {
        "resourceType": {
            "type": "ReportScheduleResourceType",
            "format": "",
            },
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ReportScheduleListResponse",
    },
    "v2.GetReportSchedule": {
        "scheduleUuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ReportScheduleResponse",
    },
    "v2.DeleteReportSchedule": {
        "scheduleUuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ReportScheduleResponse",
    },
    "v2.PatchReportSchedule": {
        "scheduleUuid": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ReportSchedulePatchRequest",
            "format": "",
            },
        "operationResponseType": "ReportScheduleResponse",
    },
    "v2.ToggleReportSchedule": {
        "scheduleUuid": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "ReportScheduleToggleRequest",
            "format": "",
            },
        "operationResponseType": "ReportScheduleResponse",
    },
    "v2.GetRestrictionPolicy": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RestrictionPolicyResponse",
    },
    "v2.UpdateRestrictionPolicy": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "allowSelfLockout": {
            "type": "boolean",
            "format": "",
            },
        "body": {
            "type": "RestrictionPolicyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RestrictionPolicyResponse",
    },
    "v2.DeleteRestrictionPolicy": {
        "resourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.AggregateRUMEvents": {
        "body": {
            "type": "RUMAggregateRequest",
            "format": "",
            },
        "operationResponseType": "RUMAnalyticsAggregateResponse",
    },
    "v2.GetRUMApplications": {
        "filterRumEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterProductAnalyticsEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterErrorFocusedModeEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterRemoteConfigEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterRumEventProcessingState": {
            "type": "RUMEventProcessingState",
            "format": "",
            },
        "filterProductAnalyticsRetentionState": {
            "type": "RUMProductAnalyticsRetentionState",
            "format": "",
            },
        "operationResponseType": "RUMApplicationsResponse",
    },
    "v2.CreateRUMApplication": {
        "body": {
            "type": "RUMApplicationCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMApplicationResponse",
    },
    "v2.GetRUMGeoIPProcessing": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMGeoIPProcessingResponse",
    },
    "v2.UpdateRUMGeoIPProcessing": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMGeoIPProcessingUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMGeoIPProcessingResponse",
    },
    "v2.GetRUMApplication": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMApplicationResponse",
    },
    "v2.DeleteRUMApplication": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateRUMApplication": {
        "id": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMApplicationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMApplicationResponse",
    },
    "v2.ListRUMEvents": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "string",
            "format": "",
            },
        "filterTo": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "RUMSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "RUMEventsResponse",
    },
    "v2.SearchRUMEvents": {
        "body": {
            "type": "RUMSearchEventsRequest",
            "format": "",
            },
        "operationResponseType": "RUMEventsResponse",
    },
    "v2.QueryRUMTimeseries": {
        "sessionId": {
            "type": "string",
            "format": "uuid",
            },
        "applicationId": {
            "type": "string",
            "format": "uuid",
            },
        "timeseriesName": {
            "type": "RUMTimeseriesName",
            "format": "",
            },
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "RUMTimeseriesResponse",
    },
    "v2.AggregateRUMTimeseries": {
        "sessionId": {
            "type": "string",
            "format": "uuid",
            },
        "applicationId": {
            "type": "string",
            "format": "uuid",
            },
        "timeseriesName": {
            "type": "RUMTimeseriesName",
            "format": "",
            },
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "aggregations": {
            "type": "Array<RUMTimeseriesAggregation>",
            "format": "",
            },
        "operationResponseType": "RUMTimeseriesAggregateResponse",
    },
    "v2.GetSourcemaps": {
        "debugId": {
            "type": "string",
            "format": "uuid",
            },
        "filename": {
            "type": "string",
            "format": "",
            },
        "service": {
            "type": "string",
            "format": "",
            },
        "version": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SourcemapFileResponse",
    },
    "v2.DeleteSourcemaps": {
        "mapkind": {
            "type": "SourcemapMapKind",
            "format": "",
            },
        "symbolType": {
            "type": "SourcemapSymbolType",
            "format": "",
            },
        "dryRun": {
            "type": "boolean",
            "format": "",
            },
        "filterService": {
            "type": "Array<string>",
            "format": "",
            },
        "filterVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "filterVariant": {
            "type": "Array<string>",
            "format": "",
            },
        "filterId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBuildId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterUuid": {
            "type": "Array<string>",
            "format": "",
            },
        "filterPlatform": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBuildNumber": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBundleName": {
            "type": "Array<string>",
            "format": "",
            },
        "filterArch": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSymbolSource": {
            "type": "Array<string>",
            "format": "",
            },
        "filterOrigin": {
            "type": "Array<string>",
            "format": "",
            },
        "filterOriginVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "filterFilename": {
            "type": "string",
            "format": "",
            },
        "filterDebugId": {
            "type": "string",
            "format": "",
            },
        "filterGnuBuildId": {
            "type": "string",
            "format": "",
            },
        "filterGoBuildId": {
            "type": "string",
            "format": "",
            },
        "filterFileHash": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SourcemapsResponse",
    },
    "v2.ListSourcemaps": {
        "searchBy": {
            "type": "SourcemapSearchBy",
            "format": "",
            },
        "mapkind": {
            "type": "SourcemapMapKind",
            "format": "",
            },
        "symbolType": {
            "type": "SourcemapSymbolType",
            "format": "",
            },
        "pageAfter": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterService": {
            "type": "Array<string>",
            "format": "",
            },
        "filterVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "filterVariant": {
            "type": "Array<string>",
            "format": "",
            },
        "filterId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBuildId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterUuid": {
            "type": "Array<string>",
            "format": "",
            },
        "filterPlatform": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBuildNumber": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBundleName": {
            "type": "Array<string>",
            "format": "",
            },
        "filterArch": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSymbolSource": {
            "type": "Array<string>",
            "format": "",
            },
        "filterOrigin": {
            "type": "Array<string>",
            "format": "",
            },
        "filterOriginVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "filterFilename": {
            "type": "string",
            "format": "",
            },
        "filterDebugId": {
            "type": "string",
            "format": "uuid",
            },
        "filterGnuBuildId": {
            "type": "string",
            "format": "",
            },
        "filterGoBuildId": {
            "type": "string",
            "format": "",
            },
        "filterFileHash": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListSourcemapsResponse",
    },
    "v2.RestoreSourcemaps": {
        "mapkind": {
            "type": "SourcemapMapKind",
            "format": "",
            },
        "symbolType": {
            "type": "SourcemapSymbolType",
            "format": "",
            },
        "dryRun": {
            "type": "boolean",
            "format": "",
            },
        "filterService": {
            "type": "Array<string>",
            "format": "",
            },
        "filterVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "filterVariant": {
            "type": "Array<string>",
            "format": "",
            },
        "filterId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBuildId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterUuid": {
            "type": "Array<string>",
            "format": "",
            },
        "filterPlatform": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBuildNumber": {
            "type": "Array<string>",
            "format": "",
            },
        "filterBundleName": {
            "type": "Array<string>",
            "format": "",
            },
        "filterArch": {
            "type": "Array<string>",
            "format": "",
            },
        "filterSymbolSource": {
            "type": "Array<string>",
            "format": "",
            },
        "filterOrigin": {
            "type": "Array<string>",
            "format": "",
            },
        "filterOriginVersion": {
            "type": "Array<string>",
            "format": "",
            },
        "filterFilename": {
            "type": "string",
            "format": "",
            },
        "filterDebugId": {
            "type": "string",
            "format": "",
            },
        "filterGnuBuildId": {
            "type": "string",
            "format": "",
            },
        "filterGoBuildId": {
            "type": "string",
            "format": "",
            },
        "filterFileHash": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SourcemapsResponse",
    },
    "v2.GetServiceRepositoryInfo": {
        "body": {
            "type": "ServiceRepositoryInfoRequest",
            "format": "",
            },
        "operationResponseType": "ServiceRepositoryInfoResponse",
    },
    "v2.OrderRetentionFilters": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMRetentionFiltersOrderRequest",
            "format": "",
            },
        "operationResponseType": "RUMRetentionFiltersOrderResponse",
    },
    "v2.ListRUMRetentionFilterSuggestions": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMRetentionFilterSuggestionsResponse",
    },
    "v2.ListRetentionFilters": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMRetentionFiltersResponse",
    },
    "v2.CreateRetentionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMRetentionFilterCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMRetentionFilterResponse",
    },
    "v2.ListExclusionFilters": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMExclusionFiltersResponse",
    },
    "v2.CreateExclusionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMExclusionFilterCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMExclusionFilterResponse",
    },
    "v2.GetExclusionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "efId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RUMExclusionFilterResponse",
    },
    "v2.DeleteExclusionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "efId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateExclusionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "efId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RUMExclusionFilterUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMExclusionFilterResponse",
    },
    "v2.ListPermanentRetentionFilters": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMPermanentRetentionFiltersResponse",
    },
    "v2.GetPermanentRetentionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "permanentRfId": {
            "type": "RUMPermanentRetentionFilterID",
            "format": "",
            },
        "operationResponseType": "RUMPermanentRetentionFilterResponse",
    },
    "v2.UpdatePermanentRetentionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "permanentRfId": {
            "type": "RUMPermanentRetentionFilterID",
            "format": "",
            },
        "body": {
            "type": "RUMPermanentRetentionFilterUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMPermanentRetentionFilterResponse",
    },
    "v2.GetRetentionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "rfId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RUMRetentionFilterResponse",
    },
    "v2.DeleteRetentionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "rfId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateRetentionFilter": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "rfId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RUMRetentionFilterUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMRetentionFilterResponse",
    },
    "v2.GetRUMConfig": {
        "operationResponseType": "RUMConfigResponse",
    },
    "v2.CreateRUMConfig": {
        "body": {
            "type": "RUMConfigCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMConfigResponse",
    },
    "v2.UpdateRUMConfig": {
        "body": {
            "type": "RUMConfigUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMConfigResponse",
    },
    "v2.ListRUMArchiveConfigs": {
        "pageNumber": {
            "type": "number",
            "format": "int32",
            },
        "pageSize": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "RUMArchiveConfigListResponse",
    },
    "v2.GetRUMArchiveConfig": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMArchiveConfigResponse",
    },
    "v2.UpdateRUMArchiveConfig": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMArchiveConfigUpsertRequest",
            "format": "",
            },
        "operationResponseType": "RUMArchiveConfigResponse",
    },
    "v2.DeleteRUMArchiveConfig": {
        "appId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListRUMMetrics": {
        "operationResponseType": "RUMMetricsResponse",
    },
    "v2.CreateRUMMetric": {
        "body": {
            "type": "RUMMetricCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMMetricResponse",
    },
    "v2.GetRUMMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RUMMetricResponse",
    },
    "v2.DeleteRUMMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateRUMMetric": {
        "metricId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RUMMetricUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMMetricResponse",
    },
    "v2.GetRUMQuotaConfig": {
        "scopeType": {
            "type": "RUMRetentionQuotaScopeType",
            "format": "",
            },
        "scopeId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMRetentionQuotaConfigResponse",
    },
    "v2.UpsertRUMQuotaConfig": {
        "scopeType": {
            "type": "RUMRetentionQuotaScopeType",
            "format": "",
            },
        "scopeId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMRetentionQuotaConfigUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMRetentionQuotaConfigResponse",
    },
    "v2.DeleteRUMQuotaConfig": {
        "scopeType": {
            "type": "RUMRetentionQuotaScopeType",
            "format": "",
            },
        "scopeId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTeamsOwnershipMappings": {
        "filterViewName": {
            "type": "Array<string>",
            "format": "",
            },
        "filterTeamHandle": {
            "type": "Array<string>",
            "format": "",
            },
        "filterApplicationId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterService": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "TeamsOwnershipMappingsResponse",
    },
    "v2.CreateTeamsOwnershipMapping": {
        "body": {
            "type": "TeamsOwnershipMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "TeamsOwnershipMappingResponse",
    },
    "v2.CreateTeamsOwnershipMappingsBatch": {
        "body": {
            "type": "TeamsOwnershipMappingBatchRequest",
            "format": "",
            },
        "operationResponseType": "TeamsOwnershipMappingBatchResponse",
    },
    "v2.GetTeamsOwnershipMapping": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamsOwnershipMappingResponse",
    },
    "v2.DeleteTeamsOwnershipMapping": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTeamsOwnershipRules": {
        "filterViewName": {
            "type": "Array<string>",
            "format": "",
            },
        "filterTeamHandle": {
            "type": "Array<string>",
            "format": "",
            },
        "filterApplicationId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterService": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "TeamsOwnershipRulesResponse",
    },
    "v2.CreateRUMOperation": {
        "body": {
            "type": "RUMOperationCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMOperationResponse",
    },
    "v2.GetRUMOperationByName": {
        "name": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RUMOperationResponse",
    },
    "v2.ListRUMOperations": {
        "query": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "creator": {
            "type": "string",
            "format": "",
            },
        "team": {
            "type": "string",
            "format": "",
            },
        "featureId": {
            "type": "string",
            "format": "",
            },
        "applicationId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMOperationsListResponse",
    },
    "v2.ListRUMOperationStrongLinks": {
        "operationId": {
            "type": "string",
            "format": "",
            },
        "featureId": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "RUMOperationStrongLinksListResponse",
    },
    "v2.CreateRUMOperationStrongLink": {
        "body": {
            "type": "RUMOperationStrongLinkCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMOperationStrongLinkResponse",
    },
    "v2.UpdateRUMOperationStrongLink": {
        "rumOperationId": {
            "type": "string",
            "format": "",
            },
        "featureId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RUMOperationStrongLinkUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMOperationStrongLinkResponse",
    },
    "v2.DeleteRUMOperationStrongLink": {
        "rumOperationId": {
            "type": "string",
            "format": "",
            },
        "featureId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetRUMOperation": {
        "rumOperationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RUMOperationResponse",
    },
    "v2.UpdateRUMOperation": {
        "rumOperationId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RUMOperationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "RUMOperationResponse",
    },
    "v2.DeleteRUMOperation": {
        "rumOperationId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.QueryAggregatedLongTasks": {
        "body": {
            "type": "AggregatedLongTasksRequest",
            "format": "",
            },
        "operationResponseType": "AggregatedLongTasksResponse",
    },
    "v2.QueryAggregatedWaterfall": {
        "body": {
            "type": "AggregatedWaterfallRequest",
            "format": "",
            },
        "operationResponseType": "AggregatedWaterfallResponse",
    },
    "v2.GetRUMRecoverySessionCount": {
        "body": {
            "type": "RUMRecoveryCountRequest",
            "format": "",
            },
        "operationResponseType": "RUMRecoveryCountResponse",
    },
    "v2.ListRUMRecoveryBatchRequests": {
        "type": {
            "type": "RUMRecoveryBatchRequestType",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int32",
            },
        "cursor": {
            "type": "string",
            "format": "",
            },
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "query": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "RUMRecoveryBatchListResponse",
    },
    "v2.CreateRUMRecoveryRequest": {
        "body": {
            "type": "RUMRecoveryCreateRequest",
            "format": "",
            },
        "operationResponseType": "RUMRecoveryCreateResponse",
    },
    "v2.GetRUMRecoveryRequest": {
        "requestId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "RUMRecoveryRequestResponse",
    },
    "v2.UpdateRUMRecoveryBatchRequest": {
        "requestId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "RUMRecoveryCancelRequest",
            "format": "",
            },
        "operationResponseType": "RUMRecoveryCancelResponse",
    },
    "v2.SearchRUMArchiveSessions": {
        "body": {
            "type": "RUMArchiveSessionsSearchRequest",
            "format": "",
            },
        "operationResponseType": "RUMArchiveSessionsResponse",
    },
    "v2.ListRUMReplayPlaylists": {
        "filterCreatedByUuid": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "PlaylistArray",
    },
    "v2.CreateRUMReplayPlaylist": {
        "body": {
            "type": "Playlist",
            "format": "",
            },
        "operationResponseType": "Playlist",
    },
    "v2.GetRUMReplayPlaylist": {
        "playlistId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "Playlist",
    },
    "v2.UpdateRUMReplayPlaylist": {
        "playlistId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "Playlist",
            "format": "",
            },
        "operationResponseType": "Playlist",
    },
    "v2.DeleteRUMReplayPlaylist": {
        "playlistId": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "{}",
    },
    "v2.ListRUMReplayPlaylistSessions": {
        "playlistId": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "PlaylistsSessionArray",
    },
    "v2.BulkRemoveRUMReplayPlaylistSessions": {
        "playlistId": {
            "type": "number",
            "format": "int64",
            },
        "body": {
            "type": "SessionIdArray",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.AddRUMReplaySessionToPlaylist": {
        "dataSource": {
            "type": "string",
            "format": "",
            },
        "ts": {
            "type": "number",
            "format": "int64",
            },
        "playlistId": {
            "type": "number",
            "format": "int64",
            },
        "sessionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PlaylistsSession",
    },
    "v2.RemoveRUMReplaySessionFromPlaylist": {
        "playlistId": {
            "type": "number",
            "format": "int64",
            },
        "sessionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetSegments": {
        "viewId": {
            "type": "string",
            "format": "",
            },
        "source": {
            "type": "string",
            "format": "",
            },
        "sessionId": {
            "type": "string",
            "format": "",
            },
        "ts": {
            "type": "number",
            "format": "int64",
            },
        "maxListSize": {
            "type": "number",
            "format": "int64",
            },
        "paging": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListRUMReplaySessionWatchers": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sessionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WatcherArray",
    },
    "v2.CreateRUMReplaySessionWatch": {
        "sessionId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "Watch",
            "format": "",
            },
        "operationResponseType": "Watch",
    },
    "v2.DeleteRUMReplaySessionWatch": {
        "sessionId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListRUMReplayViewershipHistorySessions": {
        "filterWatchedAtStart": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterCreatedBy": {
            "type": "string",
            "format": "",
            },
        "filterWatchedAtEnd": {
            "type": "number",
            "format": "int64",
            },
        "filterSessionIds": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "filterApplicationId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "ViewershipHistorySessionArray",
    },
    "v2.ListScorecardCampaigns": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "filterCampaignName": {
            "type": "string",
            "format": "",
            },
        "filterCampaignStatus": {
            "type": "string",
            "format": "",
            },
        "filterCampaignOwner": {
            "type": "string",
            "format": "",
            },
        "filterCampaignId": {
            "type": "string",
            "format": "",
            },
        "filterRuleId": {
            "type": "string",
            "format": "",
            },
        "filterRuleLevel": {
            "type": "string",
            "format": "",
            },
        "filterRuleName": {
            "type": "string",
            "format": "",
            },
        "filterRuleOwner": {
            "type": "string",
            "format": "",
            },
        "filterRuleScorecardId": {
            "type": "string",
            "format": "",
            },
        "filterRuleEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleCustom": {
            "type": "boolean",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "includeMeta": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ListCampaignsResponse",
    },
    "v2.CreateScorecardCampaign": {
        "body": {
            "type": "CreateCampaignRequest",
            "format": "",
            },
        "operationResponseType": "CampaignResponse",
    },
    "v2.GetScorecardCampaign": {
        "campaignId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "includeMeta": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "CampaignResponse",
    },
    "v2.UpdateScorecardCampaign": {
        "campaignId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateCampaignRequest",
            "format": "",
            },
        "operationResponseType": "CampaignResponse",
    },
    "v2.DeleteScorecardCampaign": {
        "campaignId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListScorecardOutcomes": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "fieldsOutcome": {
            "type": "string",
            "format": "",
            },
        "fieldsRule": {
            "type": "string",
            "format": "",
            },
        "filterOutcomeServiceName": {
            "type": "string",
            "format": "",
            },
        "filterOutcomeState": {
            "type": "string",
            "format": "",
            },
        "filterRuleEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleIsEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleIsCustom": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleId": {
            "type": "string",
            "format": "",
            },
        "filterRuleName": {
            "type": "string",
            "format": "",
            },
        "filterRuleLevel": {
            "type": "string",
            "format": "",
            },
        "filterRuleOwner": {
            "type": "string",
            "format": "",
            },
        "filterRuleScorecardId": {
            "type": "string",
            "format": "",
            },
        "filterCampaignId": {
            "type": "string",
            "format": "",
            },
        "filterEntityReference": {
            "type": "string",
            "format": "",
            },
        "filterEntityQuery": {
            "type": "string",
            "format": "",
            },
        "filterEntityTags": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "OutcomesResponse",
    },
    "v2.UpdateScorecardOutcomes": {
        "body": {
            "type": "UpdateOutcomesAsyncRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateScorecardOutcomesBatch": {
        "body": {
            "type": "OutcomesBatchRequest",
            "format": "",
            },
        "operationResponseType": "OutcomesBatchResponse",
    },
    "v2.ListScorecardRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "filterRuleId": {
            "type": "string",
            "format": "",
            },
        "filterRuleEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleCustom": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleName": {
            "type": "string",
            "format": "",
            },
        "filterRuleDescription": {
            "type": "string",
            "format": "",
            },
        "fieldsRule": {
            "type": "string",
            "format": "",
            },
        "fieldsScorecard": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListRulesResponse",
    },
    "v2.CreateScorecardRule": {
        "body": {
            "type": "CreateRuleRequest",
            "format": "",
            },
        "operationResponseType": "CreateRuleResponse",
    },
    "v2.UpdateScorecardRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateRuleRequest",
            "format": "",
            },
        "operationResponseType": "UpdateRuleResponse",
    },
    "v2.DeleteScorecardRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UnlinkWorkflowFromScorecardRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.LinkWorkflowToScorecardRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "workflowId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListScorecards": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "filterScorecardId": {
            "type": "string",
            "format": "",
            },
        "filterScorecardName": {
            "type": "string",
            "format": "",
            },
        "filterScorecardDescription": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListScorecardsResponse",
    },
    "v2.ListScorecardScores": {
        "aggregation": {
            "type": "ScorecardScoresAggregation",
            "format": "",
            },
        "filterRuleId": {
            "type": "string",
            "format": "",
            },
        "filterRuleName": {
            "type": "string",
            "format": "",
            },
        "filterRuleLevel": {
            "type": "string",
            "format": "",
            },
        "filterRuleScorecardId": {
            "type": "string",
            "format": "",
            },
        "filterRuleIsCustom": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleIsEnabled": {
            "type": "boolean",
            "format": "",
            },
        "filterRuleOwner": {
            "type": "string",
            "format": "",
            },
        "filterCampaignId": {
            "type": "string",
            "format": "",
            },
        "filterEntityReference": {
            "type": "string",
            "format": "",
            },
        "filterEntityQuery": {
            "type": "string",
            "format": "",
            },
        "filterEntityTags": {
            "type": "string",
            "format": "",
            },
        "fieldsScore": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "ListScorecardScoresResponse",
    },
    "v2.GetSeatsUsers": {
        "productCode": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SeatUserDataArray",
    },
    "v2.AssignSeatsUser": {
        "body": {
            "type": "AssignSeatsUserRequest",
            "format": "",
            },
        "operationResponseType": "AssignSeatsUserResponse",
    },
    "v2.UnassignSeatsUser": {
        "body": {
            "type": "UnassignSeatsUserRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListEntityRiskScores": {
        "from": {
            "type": "number",
            "format": "int64",
            },
        "to": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageQueryId": {
            "type": "string",
            "format": "",
            },
        "filterSort": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "entityType": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "SecurityEntityRiskScoresResponse",
    },
    "v2.GetEntityRiskScore": {
        "entityId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityEntityRiskScoreResponse",
    },
    "v2.GetEntityRiskContributors": {
        "entityId": {
            "type": "string",
            "format": "",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "EntityRiskContributorsSort",
            "format": "",
            },
        "filterType": {
            "type": "Array<EntityRiskContributorType>",
            "format": "",
            },
        "filterSeverity": {
            "type": "Array<SecurityEntityRiskScoreAttributesSeverity>",
            "format": "",
            },
        "filterLogSource": {
            "type": "Array<string>",
            "format": "",
            },
        "filterContributingOnly": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "EntityRiskContributorsResponse",
    },
    "v2.ListSecurityIaCCustomRules": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterPlatform": {
            "type": "SecurityIaCCustomRulePlatform",
            "format": "",
            },
        "filterProvider": {
            "type": "string",
            "format": "",
            },
        "filterIsPublished": {
            "type": "boolean",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityIaCCustomRulesResponse",
    },
    "v2.CreateSecurityIaCCustomRule": {
        "body": {
            "type": "SecurityIaCCustomRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityIaCCustomRuleResponse",
    },
    "v2.ValidateSecurityIaCCustomRule": {
        "body": {
            "type": "SecurityIaCCustomRuleValidationRequest",
            "format": "",
            },
        "operationResponseType": "SecurityIaCCustomRuleValidationResponse",
    },
    "v2.GetSecurityIaCCustomRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityIaCCustomRuleResponse",
    },
    "v2.DeleteSecurityIaCCustomRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateSecurityIaCCustomRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityIaCCustomRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityIaCCustomRuleResponse",
    },
    "v2.PublishSecurityIaCCustomRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityIaCCustomRulePublishRequest",
            "format": "",
            },
        "operationResponseType": "SecurityIaCCustomRuleResponse",
    },
    "v2.ListSecurityIaCCustomRuleRevisions": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityIaCCustomRuleRevisionsResponse",
    },
    "v2.AddSTIXThreatIntel": {
        "tiVendor": {
            "type": "string",
            "format": "",
            },
        "contentEncoding": {
            "type": "STIXContentEncoding",
            "format": "",
            },
        "body": {
            "type": "STIXBundleRequest",
            "format": "",
            },
        "operationResponseType": "STIXIngestResponse",
    },
    "v2.GetSecurityAgentGlobalKnowledge": {
        "operationResponseType": "SecurityAgentGlobalKnowledgeResponse",
    },
    "v2.UpdateSecurityAgentGlobalKnowledge": {
        "body": {
            "type": "SecurityAgentGlobalKnowledgeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentGlobalKnowledgeResponse",
    },
    "v2.ListSecurityAgentInvestigations": {
        "filterSignalId": {
            "type": "string",
            "format": "",
            },
        "filterTitle": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "string",
            "format": "",
            },
        "filterTo": {
            "type": "string",
            "format": "",
            },
        "filterVerdict": {
            "type": "string",
            "format": "",
            },
        "filterState": {
            "type": "string",
            "format": "",
            },
        "filterRuleId": {
            "type": "string",
            "format": "",
            },
        "filterRuleType": {
            "type": "string",
            "format": "",
            },
        "filterSignalSeverity": {
            "type": "string",
            "format": "",
            },
        "filterSignalSource": {
            "type": "string",
            "format": "",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterEntity": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityAgentInvestigationsListResponse",
    },
    "v2.CreateSecurityAgentInvestigation": {
        "body": {
            "type": "SecurityAgentInvestigationCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentInvestigationResponse",
    },
    "v2.CountSecurityAgentInvestigations": {
        "field": {
            "type": "SecurityAgentInvestigationCountField",
            "format": "",
            },
        "filterTitle": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "string",
            "format": "",
            },
        "filterTo": {
            "type": "string",
            "format": "",
            },
        "filterVerdict": {
            "type": "string",
            "format": "",
            },
        "filterRuleId": {
            "type": "string",
            "format": "",
            },
        "filterRuleType": {
            "type": "string",
            "format": "",
            },
        "filterSignalSeverity": {
            "type": "string",
            "format": "",
            },
        "filterSignalSource": {
            "type": "string",
            "format": "",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "filterEntity": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityAgentInvestigationCountsResponse",
    },
    "v2.GetSecurityAgentInvestigation": {
        "investigationId": {
            "type": "string",
            "format": "",
            },
        "fieldsInvestigations": {
            "type": "Array<SecurityAgentInvestigationField>",
            "format": "",
            },
        "operationResponseType": "SecurityAgentInvestigationResponse",
    },
    "v2.GetSecurityAgentOutreachPolicy": {
        "operationResponseType": "SecurityAgentOutreachPolicyResponse",
    },
    "v2.UpdateSecurityAgentOutreachMode": {
        "body": {
            "type": "SecurityAgentOutreachModeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentOutreachModeResponse",
    },
    "v2.AddSecurityAgentOutreachPolicyDomain": {
        "body": {
            "type": "SecurityAgentOutreachDomainAddRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentOutreachPolicyResponse",
    },
    "v2.RemoveSecurityAgentOutreachPolicyDomain": {
        "domain": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityAgentOutreachPolicyResponse",
    },
    "v2.UpdateSecurityAgentOutreachPolicyRules": {
        "body": {
            "type": "SecurityAgentOutreachRulesUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentOutreachPolicyResponse",
    },
    "v2.ListSecurityAgentSituationalKnowledge": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "SecurityAgentSituationalKnowledgeStatus",
            "format": "",
            },
        "filterId": {
            "type": "Array<string>",
            "format": "",
            },
        "filterAuthorUuid": {
            "type": "Array<string>",
            "format": "",
            },
        "filterExpiresBefore": {
            "type": "Date",
            "format": "date-time",
            },
        "filterExpiresAfter": {
            "type": "Date",
            "format": "date-time",
            },
        "sort": {
            "type": "SecurityAgentSituationalKnowledgeSort",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityAgentSituationalKnowledgeListResponse",
    },
    "v2.CreateSecurityAgentSituationalKnowledge": {
        "body": {
            "type": "SecurityAgentSituationalKnowledgeCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentSituationalKnowledgeResponse",
    },
    "v2.GetSecurityAgentSituationalKnowledge": {
        "knowledgeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityAgentSituationalKnowledgeResponse",
    },
    "v2.UpdateSecurityAgentSituationalKnowledge": {
        "knowledgeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityAgentSituationalKnowledgeUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentSituationalKnowledgeResponse",
    },
    "v2.DeleteSecurityAgentSituationalKnowledge": {
        "knowledgeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListSecurityAgentSkills": {
        "filterStatus": {
            "type": "SecurityAgentSkillStatus",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SecurityAgentSkillListResponse",
    },
    "v2.CreateSecurityAgentSkill": {
        "body": {
            "type": "SecurityAgentSkillCreateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentSkillResponse",
    },
    "v2.GetSecurityAgentSkill": {
        "knowledgeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SecurityAgentSkillResponse",
    },
    "v2.UpdateSecurityAgentSkill": {
        "knowledgeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SecurityAgentSkillUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SecurityAgentSkillResponse",
    },
    "v2.DeleteSecurityAgentSkill": {
        "knowledgeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListScanningGroups": {
        "operationResponseType": "SensitiveDataScannerGetConfigResponse",
    },
    "v2.ReorderScanningGroups": {
        "body": {
            "type": "SensitiveDataScannerConfigRequest",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerReorderGroupsResponse",
    },
    "v2.CreateScanningGroup": {
        "body": {
            "type": "SensitiveDataScannerGroupCreateRequest",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerCreateGroupResponse",
    },
    "v2.DeleteScanningGroup": {
        "groupId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SensitiveDataScannerGroupDeleteRequest",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerGroupDeleteResponse",
    },
    "v2.UpdateScanningGroup": {
        "groupId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SensitiveDataScannerGroupUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerGroupUpdateResponse",
    },
    "v2.CreateScanningRule": {
        "body": {
            "type": "SensitiveDataScannerRuleCreateRequest",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerCreateRuleResponse",
    },
    "v2.DeleteScanningRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SensitiveDataScannerRuleDeleteRequest",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerRuleDeleteResponse",
    },
    "v2.UpdateScanningRule": {
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SensitiveDataScannerRuleUpdateRequest",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerRuleUpdateResponse",
    },
    "v2.ListStandardPatterns": {
        "operationResponseType": "SensitiveDataScannerStandardPatternsResponseData",
    },
    "v2.ListTargetScanningGroups": {
        "filterTarget": {
            "type": "SensitiveDataScannerGroupTargetType",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerTargetGroupListResponse",
    },
    "v2.GetScanningGroup": {
        "groupId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SensitiveDataScannerTargetGroupResponse",
    },
    "v2.CreateServiceAccount": {
        "body": {
            "type": "ServiceAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "UserResponse",
    },
    "v2.ListServiceAccountAccessTokens": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "PersonalAccessTokensSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterLeaked": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "Array<PersonalAccessTokensIncludeQueryParameterItem>",
            "format": "",
            },
        "operationResponseType": "ListServiceAccessTokensResponse",
    },
    "v2.CreateServiceAccountAccessToken": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ServiceAccountAccessTokenCreateRequest",
            "format": "",
            },
        "operationResponseType": "ServiceAccessTokenCreateResponse",
    },
    "v2.GetServiceAccountAccessToken": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "tokenId": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "Array<PersonalAccessTokensIncludeQueryParameterItem>",
            "format": "",
            },
        "operationResponseType": "ServiceAccessTokenResponse",
    },
    "v2.RevokeServiceAccountAccessToken": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "tokenId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateServiceAccountAccessToken": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "tokenId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ServiceAccountAccessTokenUpdateRequest",
            "format": "",
            },
        "operationResponseType": "UpdatedServiceAccessTokenResponse",
    },
    "v2.ListServiceAccountApplicationKeys": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "ApplicationKeysSort",
            "format": "",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtStart": {
            "type": "string",
            "format": "",
            },
        "filterCreatedAtEnd": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ListApplicationKeysResponse",
    },
    "v2.CreateServiceAccountApplicationKey": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationKeyCreateRequest",
            "format": "",
            },
        "operationResponseType": "ApplicationKeyResponse",
    },
    "v2.GetServiceAccountApplicationKey": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "PartialApplicationKeyResponse",
    },
    "v2.DeleteServiceAccountApplicationKey": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateServiceAccountApplicationKey": {
        "serviceAccountId": {
            "type": "string",
            "format": "",
            },
        "appKeyId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "ApplicationKeyUpdateRequest",
            "format": "",
            },
        "operationResponseType": "PartialApplicationKeyResponse",
    },
    "v2.ListServiceDefinitions": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "schemaVersion": {
            "type": "ServiceDefinitionSchemaVersions",
            "format": "",
            },
        "operationResponseType": "ServiceDefinitionsListResponse",
    },
    "v2.CreateOrUpdateServiceDefinitions": {
        "body": {
            "type": "ServiceDefinitionsCreateRequest",
            "format": "",
            },
        "operationResponseType": "ServiceDefinitionCreateResponse",
    },
    "v2.GetServiceDefinition": {
        "serviceName": {
            "type": "string",
            "format": "",
            },
        "schemaVersion": {
            "type": "ServiceDefinitionSchemaVersions",
            "format": "",
            },
        "operationResponseType": "ServiceDefinitionGetResponse",
    },
    "v2.DeleteServiceDefinition": {
        "serviceName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateSLOReportJob": {
        "body": {
            "type": "SloReportCreateRequest",
            "format": "",
            },
        "operationResponseType": "SLOReportPostResponse",
    },
    "v2.GetSLOReport": {
        "reportId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "string",
    },
    "v2.GetSLOReportJobStatus": {
        "reportId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SLOReportStatusGetResponse",
    },
    "v2.GetSloStatus": {
        "sloId": {
            "type": "string",
            "format": "",
            },
        "fromTs": {
            "type": "number",
            "format": "int64",
            },
        "toTs": {
            "type": "number",
            "format": "int64",
            },
        "disableCorrections": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SloStatusResponse",
    },
    "v2.CreateSnapshot": {
        "body": {
            "type": "CreateSnapshotRequest",
            "format": "",
            },
        "operationResponseType": "CreateSnapshotResponse",
    },
    "v2.AggregateSpans": {
        "body": {
            "type": "SpansAggregateRequest",
            "format": "",
            },
        "operationResponseType": "SpansAggregateResponse",
    },
    "v2.ListSpansGet": {
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterFrom": {
            "type": "string",
            "format": "",
            },
        "filterTo": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "SpansSort",
            "format": "",
            },
        "pageCursor": {
            "type": "string",
            "format": "",
            },
        "pageLimit": {
            "type": "number",
            "format": "int32",
            },
        "operationResponseType": "SpansListResponse",
    },
    "v2.ListSpans": {
        "body": {
            "type": "SpansListRequest",
            "format": "",
            },
        "operationResponseType": "SpansListResponse",
    },
    "v2.CreateSCAResult": {
        "body": {
            "type": "ScaRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateSCAScan": {
        "body": {
            "type": "McpScanRequest",
            "format": "",
            },
        "operationResponseType": "McpScanRequestResponse",
    },
    "v2.GetSCAScan": {
        "jobId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "ScanResultResponse",
    },
    "v2.ListSCALicenses": {
        "operationResponseType": "LicensesListResponse",
    },
    "v2.CreateSCAResolveVulnerableSymbols": {
        "body": {
            "type": "ResolveVulnerableSymbolsRequest",
            "format": "",
            },
        "operationResponseType": "ResolveVulnerableSymbolsResponse",
    },
    "v2.ListAiMemoryViolationResults": {
        "operationResponseType": "AiMemoryViolationResultsResponse",
    },
    "v2.CreateAiMemoryViolationResult": {
        "body": {
            "type": "AiMemoryViolationResultRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.DeleteAiMemoryViolationResult": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAiPrompts": {
        "operationResponseType": "AiPromptsResponse",
    },
    "v2.ListAiCustomRulesets": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiCustomRulesetsResponse",
    },
    "v2.CreateAiCustomRuleset": {
        "body": {
            "type": "AiCustomRulesetRequest",
            "format": "",
            },
        "operationResponseType": "AiCustomRulesetResponse",
    },
    "v2.GetAiCustomRuleset": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiCustomRulesetResponse",
    },
    "v2.DeleteAiCustomRuleset": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAiCustomRuleset": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiCustomRulesetUpdateRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CreateAiCustomRule": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiCustomRuleRequest",
            "format": "",
            },
        "operationResponseType": "AiCustomRuleResponse",
    },
    "v2.GetAiCustomRule": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiCustomRuleResponse",
    },
    "v2.DeleteAiCustomRule": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAiCustomRuleRevisions": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "AiCustomRuleRevisionsResponse",
    },
    "v2.CreateAiCustomRuleRevision": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AiCustomRuleRevisionRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetAiCustomRuleRevision": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AiCustomRuleRevisionResponse",
    },
    "v2.ListCustomRulesets": {
        "operationResponseType": "CustomRulesetListResponse",
    },
    "v2.CreateCustomRuleset": {
        "body": {
            "type": "CustomRulesetRequest",
            "format": "",
            },
        "operationResponseType": "CustomRulesetResponse",
    },
    "v2.GetCustomRuleset": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomRulesetResponse",
    },
    "v2.DeleteCustomRuleset": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateCustomRuleset": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CustomRulesetRequest",
            "format": "",
            },
        "operationResponseType": "CustomRulesetResponse",
    },
    "v2.CreateCustomRule": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CustomRuleRequest",
            "format": "",
            },
        "operationResponseType": "CustomRuleResponse",
    },
    "v2.GetCustomRule": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomRuleResponse",
    },
    "v2.DeleteCustomRule": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListCustomRuleRevisions": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "CustomRuleRevisionsResponse",
    },
    "v2.CreateCustomRuleRevision": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CustomRuleRevisionRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.RevertCustomRuleRevision": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "RevertCustomRuleRevisionRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetCustomRuleRevision": {
        "rulesetName": {
            "type": "string",
            "format": "",
            },
        "ruleName": {
            "type": "string",
            "format": "",
            },
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "CustomRuleRevisionResponse",
    },
    "v2.ListStatusPages": {
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "filterDomainPrefix": {
            "type": "string",
            "format": "",
            },
        "filterName": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "StatusPageArray",
    },
    "v2.CreateStatusPage": {
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateStatusPageRequest",
            "format": "",
            },
        "operationResponseType": "StatusPage",
    },
    "v2.ListDegradations": {
        "filterPageId": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filterSourceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DegradationArray",
    },
    "v2.ListMaintenances": {
        "filterPageId": {
            "type": "string",
            "format": "",
            },
        "pageOffset": {
            "type": "number",
            "format": "int64",
            },
        "pageLimit": {
            "type": "number",
            "format": "int64",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "filterStatus": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MaintenanceArray",
    },
    "v2.GetStatusPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "StatusPage",
    },
    "v2.DeleteStatusPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateStatusPage": {
        "deleteSubscribers": {
            "type": "boolean",
            "format": "",
            },
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchStatusPageRequest",
            "format": "",
            },
        "operationResponseType": "StatusPage",
    },
    "v2.ListEmailAccessPolicies": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "StatusPageEmailAccessPolicyArrayResponse",
    },
    "v2.CreateEmailAccessPolicy": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateStatusPageEmailAccessPolicyRequest",
            "format": "",
            },
        "operationResponseType": "StatusPageEmailAccessPolicyResponse",
    },
    "v2.DeleteEmailAccessPolicy": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "policyId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListComponents": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "StatusPagesComponentArray",
    },
    "v2.CreateComponent": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateComponentRequest",
            "format": "",
            },
        "operationResponseType": "StatusPagesComponent",
    },
    "v2.GetComponent": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "componentId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "StatusPagesComponent",
    },
    "v2.DeleteComponent": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "componentId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateComponent": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "componentId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchComponentRequest",
            "format": "",
            },
        "operationResponseType": "StatusPagesComponent",
    },
    "v2.ListDegradationTemplates": {
        "include": {
            "type": "string",
            "format": "",
            },
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "DegradationTemplateArray",
    },
    "v2.CreateDegradationTemplate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateDegradationTemplateRequest",
            "format": "",
            },
        "operationResponseType": "DegradationTemplate",
    },
    "v2.GetDegradationTemplate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "DegradationTemplate",
    },
    "v2.DeleteDegradationTemplate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateDegradationTemplate": {
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "PatchDegradationTemplateRequest",
            "format": "",
            },
        "operationResponseType": "DegradationTemplate",
    },
    "v2.CreateDegradation": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "notifySubscribers": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateDegradationRequest",
            "format": "",
            },
        "operationResponseType": "Degradation",
    },
    "v2.CreateBackfilledDegradation": {
        "include": {
            "type": "string",
            "format": "",
            },
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CreateBackfilledDegradationRequest",
            "format": "",
            },
        "operationResponseType": "Degradation",
    },
    "v2.GetDegradation": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "degradationId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Degradation",
    },
    "v2.DeleteDegradation": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "degradationId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateDegradation": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "notifySubscribers": {
            "type": "boolean",
            "format": "",
            },
        "degradationId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchDegradationRequest",
            "format": "",
            },
        "operationResponseType": "Degradation",
    },
    "v2.SoftDeleteDegradationUpdate": {
        "degradationId": {
            "type": "string",
            "format": "uuid",
            },
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "updateId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.EditDegradationUpdate": {
        "degradationId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "updateId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "PatchDegradationUpdateRequest",
            "format": "",
            },
        "operationResponseType": "DegradationUpdate",
    },
    "v2.ListMaintenanceTemplates": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MaintenanceTemplateArray",
    },
    "v2.CreateMaintenanceTemplate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateMaintenanceTemplateRequest",
            "format": "",
            },
        "operationResponseType": "MaintenanceTemplate",
    },
    "v2.GetMaintenanceTemplate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "MaintenanceTemplate",
    },
    "v2.DeleteMaintenanceTemplate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateMaintenanceTemplate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "templateId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchMaintenanceTemplateRequest",
            "format": "",
            },
        "operationResponseType": "MaintenanceTemplate",
    },
    "v2.CreateMaintenance": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "notifySubscribers": {
            "type": "boolean",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "CreateMaintenanceRequest",
            "format": "",
            },
        "operationResponseType": "Maintenance",
    },
    "v2.CreateBackfilledMaintenance": {
        "include": {
            "type": "string",
            "format": "",
            },
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CreateBackfilledMaintenanceRequest",
            "format": "",
            },
        "operationResponseType": "Maintenance",
    },
    "v2.GetMaintenance": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "maintenanceId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "Maintenance",
    },
    "v2.UpdateMaintenance": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "notifySubscribers": {
            "type": "boolean",
            "format": "",
            },
        "maintenanceId": {
            "type": "string",
            "format": "uuid",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "PatchMaintenanceRequest",
            "format": "",
            },
        "operationResponseType": "Maintenance",
    },
    "v2.PatchMaintenanceUpdate": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "maintenanceId": {
            "type": "string",
            "format": "uuid",
            },
        "updateId": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "PatchMaintenanceUpdateRequest",
            "format": "",
            },
        "operationResponseType": "MaintenanceUpdate",
    },
    "v2.PublishStatusPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.UnpublishStatusPage": {
        "pageId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.GetStegadographyWidgets": {
        "image": {
            "type": "HttpFile",
            "format": "binary",
            },
        "operationResponseType": "StegadographyGetWidgetsResponse",
    },
    "v2.GetApiMultistepSubtests": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsApiMultistepSubtestsResponse",
    },
    "v2.GetApiMultistepSubtestParents": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsApiMultistepParentTestsResponse",
    },
    "v2.ListSyntheticsDowntimes": {
        "filterTestIds": {
            "type": "string",
            "format": "",
            },
        "filterActive": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsDowntimesResponse",
    },
    "v2.CreateSyntheticsDowntime": {
        "body": {
            "type": "SyntheticsDowntimeRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsDowntimeResponse",
    },
    "v2.GetSyntheticsDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsDowntimeResponse",
    },
    "v2.UpdateSyntheticsDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsDowntimeRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsDowntimeResponse",
    },
    "v2.DeleteSyntheticsDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.AddTestToSyntheticsDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "testId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsDowntimeResponse",
    },
    "v2.RemoveTestFromSyntheticsDowntime": {
        "downtimeId": {
            "type": "string",
            "format": "",
            },
        "testId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsDowntimeResponse",
    },
    "v2.GetOnDemandConcurrencyCap": {
        "operationResponseType": "OnDemandConcurrencyCapResponse",
    },
    "v2.SetOnDemandConcurrencyCap": {
        "body": {
            "type": "OnDemandConcurrencyCapAttributes",
            "format": "",
            },
        "operationResponseType": "OnDemandConcurrencyCapResponse",
    },
    "v2.CreateSyntheticsSuite": {
        "body": {
            "type": "SuiteCreateEditRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsSuiteResponse",
    },
    "v2.DeleteSyntheticsSuites": {
        "body": {
            "type": "DeletedSuitesRequestDeleteRequest",
            "format": "",
            },
        "operationResponseType": "DeletedSuitesResponse",
    },
    "v2.SearchSuites": {
        "query": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "facetsOnly": {
            "type": "boolean",
            "format": "",
            },
        "start": {
            "type": "number",
            "format": "int64",
            },
        "count": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SyntheticsSuiteSearchResponse",
    },
    "v2.GetSyntheticsSuite": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsSuiteResponse",
    },
    "v2.EditSyntheticsSuite": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SuiteCreateEditRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsSuiteResponse",
    },
    "v2.PatchTestSuite": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SuiteJsonPatchRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsSuiteResponse",
    },
    "v2.ListSyntheticsBrowserTestLatestResults": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "fromTs": {
            "type": "number",
            "format": "int64",
            },
        "toTs": {
            "type": "number",
            "format": "int64",
            },
        "status": {
            "type": "SyntheticsTestResultStatus",
            "format": "",
            },
        "runType": {
            "type": "SyntheticsTestResultRunType",
            "format": "",
            },
        "probeDc": {
            "type": "Array<string>",
            "format": "",
            },
        "deviceId": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestLatestResultsResponse",
    },
    "v2.GetSyntheticsBrowserTestResult": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "resultId": {
            "type": "string",
            "format": "",
            },
        "eventId": {
            "type": "string",
            "format": "",
            },
        "timestamp": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SyntheticsTestResultResponse",
    },
    "v2.DeleteSyntheticsTests": {
        "body": {
            "type": "DeletedTestsRequestDeleteRequest",
            "format": "",
            },
        "operationResponseType": "DeletedTestsResponse",
    },
    "v2.GetSyntheticsFastTestResult": {
        "id": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsFastTestResult",
    },
    "v2.CreateSyntheticsNetworkTest": {
        "body": {
            "type": "SyntheticsNetworkTestEditRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsNetworkTestResponse",
    },
    "v2.GetSyntheticsNetworkTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsNetworkTestResponse",
    },
    "v2.UpdateSyntheticsNetworkTest": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsNetworkTestEditRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsNetworkTestResponse",
    },
    "v2.PollSyntheticsTestResults": {
        "resultIds": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsPollTestResultsResponse",
    },
    "v2.GetTestFileDownloadUrl": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsTestFileDownloadRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestFileDownloadResponse",
    },
    "v2.GetTestFileMultipartPresignedUrls": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsTestFileMultipartPresignedUrlsRequest",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestFileMultipartPresignedUrlsResponse",
    },
    "v2.AbortTestFileMultipartUpload": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsTestFileAbortMultipartUploadRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.CompleteTestFileMultipartUpload": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "SyntheticsTestFileCompleteMultipartUploadRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetTestParentSuites": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestParentSuitesResponse",
    },
    "v2.ListSyntheticsTestLatestResults": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "fromTs": {
            "type": "number",
            "format": "int64",
            },
        "toTs": {
            "type": "number",
            "format": "int64",
            },
        "status": {
            "type": "SyntheticsTestResultStatus",
            "format": "",
            },
        "runType": {
            "type": "SyntheticsTestResultRunType",
            "format": "",
            },
        "probeDc": {
            "type": "Array<string>",
            "format": "",
            },
        "deviceId": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestLatestResultsResponse",
    },
    "v2.GetSyntheticsTestResult": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "resultId": {
            "type": "string",
            "format": "",
            },
        "eventId": {
            "type": "string",
            "format": "",
            },
        "timestamp": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SyntheticsTestResultResponse",
    },
    "v2.ListSyntheticsTestVersions": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "lastVersionNumber": {
            "type": "number",
            "format": "int64",
            },
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "SyntheticsTestVersionHistoryResponse",
    },
    "v2.GetSyntheticsTestVersion": {
        "publicId": {
            "type": "string",
            "format": "",
            },
        "versionNumber": {
            "type": "number",
            "format": "int64",
            },
        "includeChangeMetadata": {
            "type": "boolean",
            "format": "",
            },
        "onlyCheckExistence": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "SyntheticsTestVersionResponse",
    },
    "v2.PatchGlobalVariable": {
        "variableId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "GlobalVariableJsonPatchRequest",
            "format": "",
            },
        "operationResponseType": "GlobalVariableResponse",
    },
    "v2.ListTeams": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "ListTeamsSort",
            "format": "",
            },
        "include": {
            "type": "Array<ListTeamsInclude>",
            "format": "",
            },
        "filterKeyword": {
            "type": "string",
            "format": "",
            },
        "filterMe": {
            "type": "boolean",
            "format": "",
            },
        "fieldsTeam": {
            "type": "Array<TeamsField>",
            "format": "",
            },
        "operationResponseType": "TeamsResponse",
    },
    "v2.CreateTeam": {
        "body": {
            "type": "TeamCreateRequest",
            "format": "",
            },
        "operationResponseType": "TeamResponse",
    },
    "v2.ListTeamHierarchyLinks": {
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "filterParentTeam": {
            "type": "string",
            "format": "",
            },
        "filterSubTeam": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamHierarchyLinksResponse",
    },
    "v2.AddTeamHierarchyLink": {
        "body": {
            "type": "TeamHierarchyLinkCreateRequest",
            "format": "",
            },
        "operationResponseType": "TeamHierarchyLinkResponse",
    },
    "v2.GetTeamHierarchyLink": {
        "linkId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamHierarchyLinkResponse",
    },
    "v2.RemoveTeamHierarchyLink": {
        "linkId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTeamConnections": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filterSources": {
            "type": "Array<string>",
            "format": "",
            },
        "filterTeamIds": {
            "type": "Array<string>",
            "format": "",
            },
        "filterConnectedTeamIds": {
            "type": "Array<string>",
            "format": "",
            },
        "filterConnectionIds": {
            "type": "Array<string>",
            "format": "",
            },
        "operationResponseType": "TeamConnectionsResponse",
    },
    "v2.CreateTeamConnections": {
        "body": {
            "type": "TeamConnectionCreateRequest",
            "format": "",
            },
        "operationResponseType": "TeamConnectionsResponse",
    },
    "v2.DeleteTeamConnections": {
        "body": {
            "type": "TeamConnectionDeleteRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetTeamSync": {
        "filterSource": {
            "type": "TeamSyncAttributesSource",
            "format": "",
            },
        "operationResponseType": "TeamSyncResponse",
    },
    "v2.SyncTeams": {
        "body": {
            "type": "TeamSyncRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListMemberTeams": {
        "superTeamId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "fieldsTeam": {
            "type": "Array<TeamsField>",
            "format": "",
            },
        "operationResponseType": "TeamsResponse",
    },
    "v2.AddMemberTeam": {
        "superTeamId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AddMemberTeamRequest",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.RemoveMemberTeam": {
        "superTeamId": {
            "type": "string",
            "format": "",
            },
        "memberTeamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetTeam": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamResponse",
    },
    "v2.DeleteTeam": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTeam": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TeamUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TeamResponse",
    },
    "v2.GetTeamLinks": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamLinksResponse",
    },
    "v2.CreateTeamLink": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TeamLinkCreateRequest",
            "format": "",
            },
        "operationResponseType": "TeamLinkResponse",
    },
    "v2.GetTeamLink": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "linkId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamLinkResponse",
    },
    "v2.DeleteTeamLink": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "linkId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTeamLink": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "linkId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TeamLinkCreateRequest",
            "format": "",
            },
        "operationResponseType": "TeamLinkResponse",
    },
    "v2.ListTeamHierarchyMembers": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "filterIsDirectOnly": {
            "type": "boolean",
            "format": "",
            },
        "filterIncludeServiceAccounts": {
            "type": "boolean",
            "format": "",
            },
        "filterKeyword": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "TeamHierarchyMembersResponse",
    },
    "v2.GetTeamMemberships": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "GetTeamMembershipsSort",
            "format": "",
            },
        "filterKeyword": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserTeamsResponse",
    },
    "v2.CreateTeamMembership": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UserTeamRequest",
            "format": "",
            },
        "operationResponseType": "UserTeamResponse",
    },
    "v2.DeleteTeamMembership": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "userId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateTeamMembership": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "userId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UserTeamUpdateRequest",
            "format": "",
            },
        "operationResponseType": "UserTeamResponse",
    },
    "v2.GetTeamNotificationRules": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamNotificationRulesResponse",
    },
    "v2.CreateTeamNotificationRule": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TeamNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "TeamNotificationRuleResponse",
    },
    "v2.GetTeamNotificationRule": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamNotificationRuleResponse",
    },
    "v2.UpdateTeamNotificationRule": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TeamNotificationRuleRequest",
            "format": "",
            },
        "operationResponseType": "TeamNotificationRuleResponse",
    },
    "v2.DeleteTeamNotificationRule": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "ruleId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetTeamPermissionSettings": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TeamPermissionSettingsResponse",
    },
    "v2.UpdateTeamPermissionSetting": {
        "teamId": {
            "type": "string",
            "format": "",
            },
        "action": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "TeamPermissionSettingUpdateRequest",
            "format": "",
            },
        "operationResponseType": "TeamPermissionSettingResponse",
    },
    "v2.GetUserMemberships": {
        "userUuid": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserTeamsResponse",
    },
    "v2.CreateTimeseriesAnomalyInvestigation": {
        "body": {
            "type": "TimeseriesAnomalyInvestigationRequest",
            "format": "",
            },
        "operationResponseType": "TimeseriesAnomalyInvestigationResponse",
    },
    "v2.ListUserAuthorizedClients": {
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "filter": {
            "type": "string",
            "format": "",
            },
        "filterDisabled": {
            "type": "string",
            "format": "",
            },
        "include": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserAuthorizedClientsResponse",
    },
    "v2.DeleteUserAuthorizedClientsByClient": {
        "clientId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.GetUserAuthorizedClient": {
        "userAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "UserAuthorizedClientResponse",
    },
    "v2.DeleteUserAuthorizedClient": {
        "userAuthorizedClientId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListWebIntegrationAccounts": {
        "integrationName": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WebIntegrationAccountsResponse",
    },
    "v2.CreateWebIntegrationAccount": {
        "integrationName": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "WebIntegrationAccountCreateRequest",
            "format": "",
            },
        "operationResponseType": "WebIntegrationAccountResponse",
    },
    "v2.GetWebIntegrationAccount": {
        "integrationName": {
            "type": "string",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WebIntegrationAccountResponse",
    },
    "v2.DeleteWebIntegrationAccount": {
        "integrationName": {
            "type": "string",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateWebIntegrationAccount": {
        "integrationName": {
            "type": "string",
            "format": "",
            },
        "accountId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "WebIntegrationAccountUpdateRequest",
            "format": "",
            },
        "operationResponseType": "WebIntegrationAccountResponse",
    },
    "v2.SearchWidgets": {
        "experienceType": {
            "type": "WidgetExperienceType",
            "format": "",
            },
        "filterWidgetType": {
            "type": "WidgetType",
            "format": "",
            },
        "filterCreatorHandle": {
            "type": "string",
            "format": "",
            },
        "filterIsFavorited": {
            "type": "boolean",
            "format": "",
            },
        "filterTitle": {
            "type": "string",
            "format": "",
            },
        "filterTags": {
            "type": "string",
            "format": "",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "WidgetListResponse",
    },
    "v2.CreateWidget": {
        "experienceType": {
            "type": "WidgetExperienceType",
            "format": "",
            },
        "body": {
            "type": "CreateOrUpdateWidgetRequest",
            "format": "",
            },
        "operationResponseType": "WidgetResponse",
    },
    "v2.GetWidget": {
        "experienceType": {
            "type": "WidgetExperienceType",
            "format": "",
            },
        "uuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "WidgetResponse",
    },
    "v2.UpdateWidget": {
        "experienceType": {
            "type": "WidgetExperienceType",
            "format": "",
            },
        "uuid": {
            "type": "string",
            "format": "uuid",
            },
        "body": {
            "type": "CreateOrUpdateWidgetRequest",
            "format": "",
            },
        "operationResponseType": "WidgetResponse",
    },
    "v2.DeleteWidget": {
        "experienceType": {
            "type": "WidgetExperienceType",
            "format": "",
            },
        "uuid": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListAWSCloudAuthIntakeMappings": {
        "operationResponseType": "AWSCloudAuthIntakeMappingsResponse",
    },
    "v2.CreateAWSCloudAuthIntakeMapping": {
        "body": {
            "type": "AWSCloudAuthIntakeMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "AWSCloudAuthIntakeMappingResponse",
    },
    "v2.GetAWSCloudAuthIntakeMapping": {
        "intakeMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSCloudAuthIntakeMappingResponse",
    },
    "v2.DeleteAWSCloudAuthIntakeMapping": {
        "intakeMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateAWSCloudAuthIntakeMapping": {
        "intakeMappingId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "AWSCloudAuthIntakeMappingUpdateRequest",
            "format": "",
            },
        "operationResponseType": "AWSCloudAuthIntakeMappingResponse",
    },
    "v2.ListAWSCloudAuthPersonaMappings": {
        "operationResponseType": "AWSCloudAuthPersonaMappingsResponse",
    },
    "v2.CreateAWSCloudAuthPersonaMapping": {
        "body": {
            "type": "AWSCloudAuthPersonaMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "AWSCloudAuthPersonaMappingResponse",
    },
    "v2.GetAWSCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "AWSCloudAuthPersonaMappingResponse",
    },
    "v2.DeleteAWSCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListGitHubCloudAuthIntakeMappings": {
        "operationResponseType": "GitHubCloudAuthIntakeMappingsResponse",
    },
    "v2.CreateGitHubCloudAuthIntakeMapping": {
        "body": {
            "type": "GitHubCloudAuthIntakeMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "GitHubCloudAuthIntakeMappingResponse",
    },
    "v2.GetGitHubCloudAuthIntakeMapping": {
        "intakeMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GitHubCloudAuthIntakeMappingResponse",
    },
    "v2.DeleteGitHubCloudAuthIntakeMapping": {
        "intakeMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListGitHubCloudAuthPersonaMappings": {
        "operationResponseType": "GitHubCloudAuthPersonaMappingsResponse",
    },
    "v2.CreateGitHubCloudAuthPersonaMapping": {
        "body": {
            "type": "GitHubCloudAuthPersonaMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "GitHubCloudAuthPersonaMappingResponse",
    },
    "v2.GetGitHubCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GitHubCloudAuthPersonaMappingResponse",
    },
    "v2.DeleteGitHubCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOIDCCloudAuthIntakeMappings": {
        "operationResponseType": "OIDCCloudAuthIntakeMappingsResponse",
    },
    "v2.CreateOIDCCloudAuthIntakeMapping": {
        "body": {
            "type": "OIDCCloudAuthIntakeMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "OIDCCloudAuthIntakeMappingResponse",
    },
    "v2.GetOIDCCloudAuthIntakeMapping": {
        "intakeMappingId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OIDCCloudAuthIntakeMappingResponse",
    },
    "v2.DeleteOIDCCloudAuthIntakeMapping": {
        "intakeMappingId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOIDCCloudAuthPersonaMappings": {
        "operationResponseType": "OIDCCloudAuthPersonaMappingsResponse",
    },
    "v2.CreateOIDCCloudAuthPersonaMapping": {
        "body": {
            "type": "OIDCCloudAuthPersonaMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "OIDCCloudAuthPersonaMappingResponse",
    },
    "v2.GetOIDCCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OIDCCloudAuthPersonaMappingResponse",
    },
    "v2.DeleteOIDCCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListOIDCCloudAuthProviders": {
        "operationResponseType": "OIDCCloudAuthProvidersResponse",
    },
    "v2.CreateOIDCCloudAuthProvider": {
        "body": {
            "type": "OIDCCloudAuthProviderCreateRequest",
            "format": "",
            },
        "operationResponseType": "OIDCCloudAuthProviderResponse",
    },
    "v2.GetOIDCCloudAuthProvider": {
        "providerId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "OIDCCloudAuthProviderResponse",
    },
    "v2.DeleteOIDCCloudAuthProvider": {
        "providerId": {
            "type": "string",
            "format": "uuid",
            },
        "operationResponseType": "{}",
    },
    "v2.ListTerraformCloudAuthPersonaMappings": {
        "operationResponseType": "TerraformCloudAuthPersonaMappingsResponse",
    },
    "v2.CreateTerraformCloudAuthPersonaMapping": {
        "body": {
            "type": "TerraformCloudAuthPersonaMappingCreateRequest",
            "format": "",
            },
        "operationResponseType": "TerraformCloudAuthPersonaMappingResponse",
    },
    "v2.GetTerraformCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "TerraformCloudAuthPersonaMappingResponse",
    },
    "v2.DeleteTerraformCloudAuthPersonaMapping": {
        "personaMappingId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.ListWorkflows": {
        "limit": {
            "type": "number",
            "format": "int64",
            },
        "page": {
            "type": "number",
            "format": "int64",
            },
        "sort": {
            "type": "string",
            "format": "",
            },
        "filterQuery": {
            "type": "string",
            "format": "",
            },
        "filterSearch": {
            "type": "string",
            "format": "",
            },
        "filterTriggerIds": {
            "type": "Array<string>",
            "format": "",
            },
        "filterIncludeUnpublished": {
            "type": "boolean",
            "format": "",
            },
        "filterIncludeSpecs": {
            "type": "boolean",
            "format": "",
            },
        "operationResponseType": "ListWorkflowsResponse",
    },
    "v2.CreateWorkflow": {
        "body": {
            "type": "CreateWorkflowRequest",
            "format": "",
            },
        "operationResponseType": "CreateWorkflowResponse",
    },
    "v2.GetWorkflow": {
        "workflowId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "GetWorkflowResponse",
    },
    "v2.DeleteWorkflow": {
        "workflowId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "{}",
    },
    "v2.UpdateWorkflow": {
        "workflowId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "UpdateWorkflowRequest",
            "format": "",
            },
        "operationResponseType": "UpdateWorkflowResponse",
    },
    "v2.ListWorkflowInstances": {
        "workflowId": {
            "type": "string",
            "format": "",
            },
        "pageSize": {
            "type": "number",
            "format": "int64",
            },
        "pageNumber": {
            "type": "number",
            "format": "int64",
            },
        "operationResponseType": "WorkflowListInstancesResponse",
    },
    "v2.CreateWorkflowInstance": {
        "workflowId": {
            "type": "string",
            "format": "",
            },
        "body": {
            "type": "WorkflowInstanceCreateRequest",
            "format": "",
            },
        "operationResponseType": "WorkflowInstanceCreateResponse",
    },
    "v2.GetWorkflowInstance": {
        "workflowId": {
            "type": "string",
            "format": "",
            },
        "instanceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WorklflowGetInstanceResponse",
    },
    "v2.CancelWorkflowInstance": {
        "workflowId": {
            "type": "string",
            "format": "",
            },
        "instanceId": {
            "type": "string",
            "format": "",
            },
        "operationResponseType": "WorklflowCancelInstanceResponse",
    },
}