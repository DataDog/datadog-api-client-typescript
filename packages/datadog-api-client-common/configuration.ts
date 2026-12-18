import {
  HttpLibrary,
  HttpConfiguration,
  RequestContext,
  ZstdCompressorCallback,
} from "./http/http";
import { IsomorphicFetchHttpLibrary as DefaultHttpLibrary } from "./http/isomorphic-fetch";
import {
  BaseServerConfiguration,
  server1,
  servers,
  operationServers,
} from "./servers";
import {
  configureAuthMethods,
  AuthMethods,
  AuthMethodsConfiguration,
} from "./auth";
import { logger } from "../../logger";

export class Configuration {
  readonly baseServer?: BaseServerConfiguration;
  readonly serverIndex: number;
  readonly operationServerIndices: { [name: string]: number };
  readonly httpApi: HttpLibrary;
  readonly authMethods: AuthMethods;
  readonly httpConfig: HttpConfiguration;
  readonly debug: boolean | undefined;
  readonly enableRetry: boolean | undefined;
  readonly maxRetries: number | undefined;
  readonly backoffBase: number | undefined;
  readonly backoffMultiplier: number | undefined;
  readonly isIaC: boolean | undefined;
  readonly preserveLargeIntegers: boolean | undefined;
  unstableOperations: { [name: string]: boolean };
  servers: BaseServerConfiguration[];
  operationServers: { [endpoint: string]: BaseServerConfiguration[] };

  public constructor(
    baseServer: BaseServerConfiguration | undefined,
    serverIndex: number,
    operationServerIndices: { [name: string]: number },
    httpApi: HttpLibrary,
    authMethods: AuthMethods,
    httpConfig: HttpConfiguration,
    debug: boolean | undefined,
    enableRetry: boolean | undefined,
    maxRetries: number | undefined,
    backoffBase: number | undefined,
    backoffMultiplier: number | undefined,
    unstableOperations: { [name: string]: boolean },
    isIaC?: boolean,
    preserveLargeIntegers?: boolean
  ) {
    this.baseServer = baseServer;
    this.serverIndex = serverIndex;
    this.operationServerIndices = operationServerIndices;
    this.httpApi = httpApi;
    this.authMethods = authMethods;
    this.httpConfig = httpConfig;
    this.debug = debug;
    this.enableRetry = enableRetry;
    this.maxRetries = maxRetries;
    this.backoffBase = backoffBase;
    this.backoffMultiplier = backoffMultiplier;
    this.unstableOperations = unstableOperations;
    this.isIaC = isIaC;
    this.preserveLargeIntegers = preserveLargeIntegers;
    this.servers = [];
    for (const server of servers) {
      this.servers.push(server.clone());
    }
    this.operationServers = {};
    for (const endpoint in operationServers) {
      this.operationServers[endpoint] = [];
      for (const server of operationServers[endpoint]) {
        this.operationServers[endpoint].push(server.clone());
      }
    }
    if (backoffBase && backoffBase < 2) {
      throw new Error("Backoff base must be at least 2");
    }
  }

  setServerVariables(serverVariables: { [key: string]: string }): void {
    if (this.baseServer !== undefined) {
      this.baseServer.setVariables(serverVariables);
      return;
    }

    const index = this.serverIndex;
    this.servers[index].setVariables(serverVariables);

    for (const op in this.operationServers) {
      const index =
        op in this.operationServerIndices
          ? this.operationServerIndices[op]
          : this.serverIndex;
      this.operationServers[op][index].setVariables(serverVariables);
    }
  }

  getServer(endpoint: string): BaseServerConfiguration {
    if (this.baseServer !== undefined) {
      return this.baseServer;
    }
    const index =
      endpoint in this.operationServerIndices
        ? this.operationServerIndices[endpoint]
        : this.serverIndex;
    return endpoint in operationServers
      ? this.operationServers[endpoint][index]
      : this.servers[index];
  }
}

/**
 * Interface with which a configuration object can be configured.
 */
export interface ConfigurationParameters {
  /**
   * Default server to use (takes preference over serverIndex and operationServerIndices)
   */
  baseServer?: BaseServerConfiguration;
  /**
   * Default index of a server to use from the predefined server list
   */
  serverIndex?: number;
  /**
   * Default index of a server to use for an operation from the predefined server operation map
   */
  operationServerIndices?: { [name: string]: number };
  /**
   * Custom `fetch` function
   */
  fetch?: any;
  /**
   * HTTP library to use e.g. IsomorphicFetch
   */
  httpApi?: HttpLibrary;
  /**
   * Configuration for the available authentication methods
   */
  authMethods?: AuthMethodsConfiguration;
  /**
   * Configuration for HTTP transport
   */
  httpConfig?: HttpConfiguration;
  /**
   * Flag to enable requests tracing
   */
  debug?: boolean;
  /**
   * Callback method to compress string body with zstd
   */
  zstdCompressorCallback?: ZstdCompressorCallback;
  /**
   * Maximum of retry attempts allowed
   */
  maxRetries?: number;
  /**
   * Backoff base
   */
  backoffBase?: number;
  /**
   * Backoff multiplier
   */
  backoffMultiplier?: number;
  /**
   * Enable retry on status code 429 or 5xx
   */
  enableRetry?: boolean;
  /**
   * Flag to indicate that requests made through this client are managed by IaC/automation tooling.
   * When set, the client sends the `X-Datadog-Managed-By: iac` header on every request.
   */
  isIaC?: boolean;
  /**
   * Return int64 values as bigint so integers above Number.MAX_SAFE_INTEGER are not rounded. Requires Node.js 14 or later.
   * To also type int64 fields as bigint, declare `CustomTypeOptions { preserveLargeIntegers: true }` (see README).
   */
  preserveLargeIntegers?: boolean;
}

/**
 * Configuration factory function
 *
 * If a property is not included in conf, a default is used:
 *    - baseServer: null
 *    - serverIndex: 0
 *    - operationServerIndices: {}
 *    - httpApi: IsomorphicFetchHttpLibrary
 *    - authMethods: {}
 *    - httpConfig: {}
 *    - debug: false
 *
 * @param conf partial configuration
 */
export function createConfiguration(
  conf: ConfigurationParameters = {}
): Configuration {
  if (typeof process !== "undefined" && process.env && process.env.DD_SITE) {
    const serverConf = server1.getConfiguration();
    server1.setVariables({ site: process.env.DD_SITE } as typeof serverConf);
    for (const op in operationServers) {
      operationServers[op][0].setVariables({ site: process.env.DD_SITE });
    }
  }

  const authMethods = conf.authMethods || {};
  if (
    !("apiKeyAuth" in authMethods) &&
    typeof process !== "undefined" &&
    process.env &&
    process.env.DD_API_KEY
  ) {
    authMethods["apiKeyAuth"] = process.env.DD_API_KEY;
  }
  if (
    !("appKeyAuth" in authMethods) &&
    typeof process !== "undefined" &&
    process.env &&
    process.env.DD_APP_KEY
  ) {
    authMethods["appKeyAuth"] = process.env.DD_APP_KEY;
  }

  const configuration = new Configuration(
    conf.baseServer,
    conf.serverIndex || 0,
    conf.operationServerIndices || {},
    conf.httpApi || new DefaultHttpLibrary(),
    configureAuthMethods(authMethods),
    conf.httpConfig || {},
    conf.debug,
    conf.enableRetry || false,
    conf.maxRetries || 3,
    conf.backoffBase || 2,
    conf.backoffMultiplier || 2,
    {
      "v2.createFleetConfigPolicyV2": false,
      "v2.createFleetSchedule": false,
      "v2.deleteFleetConfigPolicyV2": false,
      "v2.deleteFleetSchedule": false,
      "v2.getFleetConfigPolicyV2": false,
      "v2.listFleetAgentTracers": false,
      "v2.listFleetConfigPoliciesV2": false,
      "v2.listFleetTracers": false,
      "v2.triggerFleetSchedule": false,
      "v2.updateFleetConfigPolicyV2": false,
      "v2.updateFleetSchedule": false,
      "v2.evaluateAIGuardRequest": false,
      "v2.createAnnotation": false,
      "v2.deleteAnnotation": false,
      "v2.getPageAnnotations": false,
      "v2.listAnnotations": false,
      "v2.updateAnnotation": false,
      "v2.anonymizeUsers": false,
      "v2.validate": false,
      "v2.createOpenAPI": false,
      "v2.deleteOpenAPI": false,
      "v2.getOpenAPI": false,
      "v2.listAPIs": false,
      "v2.updateOpenAPI": false,
      "v2.bulkCreateAiGatewayModels": false,
      "v2.createAiGatewayBudget": false,
      "v2.createAiGatewayDataCaptureOverride": false,
      "v2.createAiGatewayModel": false,
      "v2.createAiGatewayModelGroup": false,
      "v2.createAiGatewayProvider": false,
      "v2.createAiGatewayRateLimit": false,
      "v2.createAiGatewayRoutingRule": false,
      "v2.deleteAiGatewayBudget": false,
      "v2.deleteAiGatewayDataCaptureOverride": false,
      "v2.deleteAiGatewayModel": false,
      "v2.deleteAIGatewayModelByCanonical": false,
      "v2.deleteAiGatewayModelGroup": false,
      "v2.deleteAiGatewayModelPricing": false,
      "v2.deleteAIGatewayModelPricingByCanonical": false,
      "v2.deleteAiGatewayPolicy": false,
      "v2.deleteAiGatewayProvider": false,
      "v2.deleteAiGatewayRateLimit": false,
      "v2.deleteAiGatewayRoutingRule": false,
      "v2.getAiGatewayBudget": false,
      "v2.getAiGatewayBudgetCurrentPeriod": false,
      "v2.getAiGatewayBudgetInstancesSummary": false,
      "v2.getAiGatewayDataCaptureConfiguration": false,
      "v2.getAiGatewayGovernance": false,
      "v2.getAiGatewayModelGroup": false,
      "v2.getAiGatewayModelPricing": false,
      "v2.getAIGatewayModelPricingByCanonical": false,
      "v2.getAiGatewayPolicy": false,
      "v2.getAiGatewayProvider": false,
      "v2.getAiGatewayRateLimit": false,
      "v2.getAiGatewayRateLimitInstancesSummary": false,
      "v2.getAiGatewayRateLimitUsage": false,
      "v2.getAiGatewayRoutingRule": false,
      "v2.listAiGatewayBudgetInstanceDimensions": false,
      "v2.listAiGatewayBudgetInstances": false,
      "v2.listAiGatewayBudgets": false,
      "v2.listAiGatewayModelGroups": false,
      "v2.listAiGatewayModels": false,
      "v2.listAiGatewayModelsByCanonical": false,
      "v2.listAiGatewayPolicies": false,
      "v2.listAiGatewayProviderModels": false,
      "v2.listAiGatewayProviders": false,
      "v2.listAiGatewayRateLimitInstances": false,
      "v2.listAiGatewayRateLimitInstancesSummaries": false,
      "v2.listAiGatewayRateLimits": false,
      "v2.listAiGatewayRoutingRules": false,
      "v2.overrideAiGatewayBudgetInstanceCapacity": false,
      "v2.resetAiGatewayBudgetInstanceSpend": false,
      "v2.updateAiGatewayBudget": false,
      "v2.updateAiGatewayDataCaptureOverride": false,
      "v2.updateAiGatewayGovernance": false,
      "v2.updateAiGatewayModel": false,
      "v2.updateAIGatewayModelByCanonical": false,
      "v2.updateAiGatewayModelGroup": false,
      "v2.updateAiGatewayModelPricing": false,
      "v2.updateAIGatewayModelPricingByCanonical": false,
      "v2.updateAiGatewayProvider": false,
      "v2.updateAiGatewayRateLimit": false,
      "v2.updateAiGatewayRoutingRule": false,
      "v2.upsertAiGatewayPolicy": false,
      "v2.createCloudIntegrationAccount": false,
      "v2.deleteCloudIntegrationAccount": false,
      "v2.getCloudIntegrationAccount": false,
      "v2.getCloudIntegrationAccountSchema": false,
      "v2.listCloudIntegrationAccounts": false,
      "v2.updateCloudIntegrationAccount": false,
      "v2.activateContentPack": false,
      "v2.activateIntegration": false,
      "v2.batchGetSecurityMonitoringDatasetDependencies": false,
      "v2.bulkCreateSampleLogGenerationSubscriptions": false,
      "v2.bulkExportSecurityMonitoringTerraformResources": false,
      "v2.cancelHistoricalJob": false,
      "v2.cancelSecurityMonitoringBatchMigration": false,
      "v2.convertJobResultToSignal": false,
      "v2.convertSecurityMonitoringTerraformResource": false,
      "v2.createIoCTriageState": false,
      "v2.createSampleLogGenerationSubscription": false,
      "v2.createSecurityFindingsAutomationDueDateRule": false,
      "v2.createSecurityFindingsAutomationInboxRule": false,
      "v2.createSecurityFindingsAutomationMuteRule": false,
      "v2.createSecurityFindingsAutomationSeverityModifierRule": false,
      "v2.createSecurityFindingsAutomationTicketCreationRule": false,
      "v2.createSecurityFindingsNotificationRule": false,
      "v2.createSecurityMonitoringBatchMigration": false,
      "v2.createSecurityMonitoringBatchMigrationResources": false,
      "v2.createSecurityMonitoringDataset": false,
      "v2.createSecurityMonitoringIntegrationConfig": false,
      "v2.createStaticAnalysisAst": false,
      "v2.createStaticAnalysisServerAnalysis": false,
      "v2.deactivateContentPack": false,
      "v2.deactivateIntegration": false,
      "v2.deleteHistoricalJob": false,
      "v2.deleteSampleLogGenerationSubscription": false,
      "v2.deleteSecurityFindingsAutomationDueDateRule": false,
      "v2.deleteSecurityFindingsAutomationInboxRule": false,
      "v2.deleteSecurityFindingsAutomationMuteRule": false,
      "v2.deleteSecurityFindingsAutomationSeverityModifierRule": false,
      "v2.deleteSecurityFindingsAutomationTicketCreationRule": false,
      "v2.deleteSecurityFindingsNotificationRule": false,
      "v2.deleteSecurityMonitoringBatchMigration": false,
      "v2.deleteSecurityMonitoringBatchMigrationResources": false,
      "v2.deleteSecurityMonitoringDataset": false,
      "v2.deleteSecurityMonitoringIntegrationConfig": false,
      "v2.disableSecurityFindingsAutomationDefaultInboxRule": false,
      "v2.enableSecurityFindingsAutomationDefaultInboxRule": false,
      "v2.exportSecurityMonitoringTerraformResource": false,
      "v2.getAWSIdentityCenterAWSAccounts": false,
      "v2.getContentPacksStates": false,
      "v2.getEntityContext": false,
      "v2.getEntityContextRecentlyUpdated": false,
      "v2.getEntraIdAzureAppRegistrations": false,
      "v2.getFinding": false,
      "v2.getHistoricalJob": false,
      "v2.getIndicatorOfCompromise": false,
      "v2.getMatchingSignals": false,
      "v2.getRemediationGroup": false,
      "v2.getSecretsRules": false,
      "v2.getSecurityFindingsAutomationDefaultInboxRule": false,
      "v2.getSecurityFindingsAutomationDueDateRule": false,
      "v2.getSecurityFindingsAutomationInboxRule": false,
      "v2.getSecurityFindingsAutomationMuteRule": false,
      "v2.getSecurityFindingsAutomationSeverityModifierRule": false,
      "v2.getSecurityFindingsAutomationTicketCreationRule": false,
      "v2.getSecurityFindingsNotificationRule": false,
      "v2.getSecurityMonitoringDataset": false,
      "v2.getSecurityMonitoringDatasetByVersion": false,
      "v2.getSecurityMonitoringDatasetVersionHistory": false,
      "v2.getSecurityMonitoringHistsignal": false,
      "v2.getSecurityMonitoringHistsignalsByJobId": false,
      "v2.getSecurityMonitoringIntegrationConfig": false,
      "v2.getSecurityMonitoringRuleProposal": false,
      "v2.getSignalEntities": false,
      "v2.getSingleEntityContext": false,
      "v2.getStaticAnalysisDefaultRulesets": false,
      "v2.getStaticAnalysisNodeTypes": false,
      "v2.getStaticAnalysisRuleset": false,
      "v2.getStaticAnalysisTreeSitterWasm": false,
      "v2.importSecurityVulnerabilities": false,
      "v2.listFindings": false,
      "v2.listHistoricalJobs": false,
      "v2.listIndicatorsOfCompromise": false,
      "v2.listMultipleRulesets": false,
      "v2.listSampleLogGenerationSubscriptions": false,
      "v2.listScannedAssetsMetadata": false,
      "v2.listSecurityFindingsAutomationDefaultInboxRules": false,
      "v2.listSecurityFindingsAutomationDueDateRules": false,
      "v2.listSecurityFindingsAutomationInboxRules": false,
      "v2.listSecurityFindingsAutomationMuteRules": false,
      "v2.listSecurityFindingsAutomationSeverityModifierRules": false,
      "v2.listSecurityFindingsAutomationTicketCreationRules": false,
      "v2.listSecurityFindingsNotificationRules": false,
      "v2.listSecurityMonitoringBatchMigrationResources": false,
      "v2.listSecurityMonitoringBatchMigrations": false,
      "v2.listSecurityMonitoringDatasets": false,
      "v2.listSecurityMonitoringHistsignals": false,
      "v2.listSecurityMonitoringIntegrationConfigs": false,
      "v2.listStaticAnalysisCodegenRulesets": false,
      "v2.listVulnerabilities": false,
      "v2.listVulnerableAssets": false,
      "v2.publishSecurityMonitoringBatchMigration": false,
      "v2.reorderSecurityFindingsAutomationDueDateRules": false,
      "v2.reorderSecurityFindingsAutomationInboxRules": false,
      "v2.reorderSecurityFindingsAutomationMuteRules": false,
      "v2.reorderSecurityFindingsAutomationSeverityModifierRules": false,
      "v2.reorderSecurityFindingsAutomationTicketCreationRules": false,
      "v2.runHistoricalJob": false,
      "v2.searchRemediationGroups": false,
      "v2.searchSecurityMonitoringHistsignals": false,
      "v2.sendSecurityFindingsNotificationPreview": false,
      "v2.startSecurityMonitoringBatchMigration": false,
      "v2.startSecurityMonitoringRuleProposal": false,
      "v2.updateSecurityFindingsAutomationDueDateRule": false,
      "v2.updateSecurityFindingsAutomationInboxRule": false,
      "v2.updateSecurityFindingsAutomationMuteRule": false,
      "v2.updateSecurityFindingsAutomationSeverityModifierRule": false,
      "v2.updateSecurityFindingsAutomationTicketCreationRule": false,
      "v2.updateSecurityFindingsNotificationRule": false,
      "v2.updateSecurityMonitoringBatchMigration": false,
      "v2.updateSecurityMonitoringBatchMigrationResource": false,
      "v2.updateSecurityMonitoringDataset": false,
      "v2.updateSecurityMonitoringIntegrationConfig": false,
      "v2.validateSecurityMonitoringIntegrationConfig": false,
      "v2.validateSecurityMonitoringIntegrationCredentials": false,
      "v2.getRuleBasedView": false,
      "v2.aggregateCostRecommendations": false,
      "v2.createUnitCost": false,
      "v2.deleteUnitCost": false,
      "v2.getCommitmentsCommitmentList": false,
      "v2.getCommitmentsCoverageScalar": false,
      "v2.getCommitmentsCoverageTimeseries": false,
      "v2.getCommitmentsOnDemandHotspotsScalar": false,
      "v2.getCommitmentsSavingsScalar": false,
      "v2.getCommitmentsSavingsTimeseries": false,
      "v2.getCommitmentsUtilizationScalar": false,
      "v2.getCommitmentsUtilizationTimeseries": false,
      "v2.getCostAnomaly": false,
      "v2.getCostTagMetadataCurrency": false,
      "v2.getUnitCost": false,
      "v2.listCostAnomalies": false,
      "v2.listCostTagKeySources": false,
      "v2.listCostTagMetadata": false,
      "v2.listCostTagMetadataMetrics": false,
      "v2.listCostTagMetadataMonths": false,
      "v2.listCostTagMetadataOrchestrators": false,
      "v2.listUnitCosts": false,
      "v2.searchCostRecommendations": false,
      "v2.updateUnitCost": false,
      "v2.createQuotas": false,
      "v2.createTemporaryGrantRequest": false,
      "v2.deletePendingQuota": false,
      "v2.deleteQuota": false,
      "v2.deleteRequestedTemporaryGrant": false,
      "v2.deleteTemporaryGrantRequest": false,
      "v2.getMyTemporaryGrantRequest": false,
      "v2.getQuota": false,
      "v2.getTemporaryGrantRequest": false,
      "v2.listMyTemporaryGrantRequests": false,
      "v2.listQuotas": false,
      "v2.listTemporaryGrantRequests": false,
      "v2.updateQuota": false,
      "v2.updateTemporaryGrantRequest": false,
      "v2.createOwnershipFeedback": false,
      "v2.getOwnershipEvidence": false,
      "v2.getOwnershipInference": false,
      "v2.getOwnershipSettings": false,
      "v2.getOwnershipUntaggedFindings": false,
      "v2.listOwnershipHistory": false,
      "v2.listOwnershipHistoryByOwnerType": false,
      "v2.listOwnershipInferences": false,
      "v2.postOwnershipSettings": false,
      "v2.getCSMAgentlessHostFacetInfo": false,
      "v2.getCSMUnifiedHostFacetInfo": false,
      "v2.listCSMAgentlessHostFacets": false,
      "v2.listCSMAgentlessHosts": false,
      "v2.listCSMUnifiedHostFacets": false,
      "v2.listCSMUnifiedHosts": false,
      "v2.listSharedDashboardsByDashboardId": false,
      "v2.createDashboardSecureEmbed": false,
      "v2.deleteDashboardSecureEmbed": false,
      "v2.getDashboardSecureEmbed": false,
      "v2.updateDashboardSecureEmbed": false,
      "v2.getDashboardUsage": false,
      "v2.listDashboardsUsage": false,
      "v2.getDataObservabilityMonitorRunStatus": false,
      "v2.runDataObservabilityMonitor": false,
      "v2.createDataset": false,
      "v2.deleteDataset": false,
      "v2.getAllDatasets": false,
      "v2.getDataset": false,
      "v2.updateDataset": false,
      "v2.addErrorTrackingIssueTeamOwner": false,
      "v2.getErrorTrackingIngestionSummary": false,
      "v2.getIssueImpact": false,
      "v2.listErrorTrackingSkipReasons": false,
      "v2.removeErrorTrackingIssueTeamOwner": false,
      "v2.snoozeIssue": false,
      "v2.getEUDMDevice": false,
      "v2.getEUDMDevices": false,
      "v2.createEventPipeline": false,
      "v2.deleteEventPipeline": false,
      "v2.getEventPipeline": false,
      "v2.getEventPipelineOrder": false,
      "v2.listEventPipelines": false,
      "v2.updateEventPipeline": false,
      "v2.updateEventPipelineOrder": false,
      "v2.createBandit": false,
      "v2.deleteBandit": false,
      "v2.getBandit": false,
      "v2.getBanditResults": false,
      "v2.getBanditTrafficSummary": false,
      "v2.listBanditPolicies": false,
      "v2.listBandits": false,
      "v2.patchBandit": false,
      "v2.pauseBandit": false,
      "v2.refreshBandit": false,
      "v2.resumeBandit": false,
      "v2.startBandit": false,
      "v2.stopBandit": false,
      "v2.cloneForm": false,
      "v2.createAndPublishForm": false,
      "v2.createForm": false,
      "v2.deleteForm": false,
      "v2.getForm": false,
      "v2.listForms": false,
      "v2.publishForm": false,
      "v2.updateForm": false,
      "v2.upsertAndPublishFormVersion": false,
      "v2.upsertFormVersion": false,
      "v2.updateOrgSamlConfigurations": false,
      "v2.createTelemetryQuota": false,
      "v2.deleteTelemetryQuota": false,
      "v2.getGovernanceConfig": false,
      "v2.getGovernanceControl": false,
      "v2.getGovernanceControlNotificationSettings": false,
      "v2.getGovernanceDetection": false,
      "v2.getGovernanceNotificationSettings": false,
      "v2.getTelemetryQuota": false,
      "v2.listGovernanceControlDetections": false,
      "v2.listGovernanceControls": false,
      "v2.listGovernanceInsights": false,
      "v2.listTelemetryQuotas": false,
      "v2.mitigateGovernanceDetections": false,
      "v2.updateGovernanceControl": false,
      "v2.updateGovernanceControlNotificationSettings": false,
      "v2.updateGovernanceDetection": false,
      "v2.updateGovernanceNotificationSettings": false,
      "v2.updateTelemetryQuota": false,
      "v2.createTagRule": false,
      "v2.deleteTagRule": false,
      "v2.getTagRule": false,
      "v2.getTagRuleScore": false,
      "v2.listTagRules": false,
      "v2.updateTagRule": false,
      "v2.cancelGPUBenchmarkRun": false,
      "v2.cancelGPUBenchmarkSweep": false,
      "v2.compareGPUBenchmarkRun": false,
      "v2.compareGPUBenchmarkSweep": false,
      "v2.completeGPUBenchmarkDataset": false,
      "v2.createGPUBenchmark": false,
      "v2.createGPUBenchmarkDataset": false,
      "v2.createGPUBenchmarkRun": false,
      "v2.createGPUBenchmarkSweep": false,
      "v2.declareGPUBenchmarkRunEndpointConfig": false,
      "v2.deleteGPUBenchmark": false,
      "v2.deleteGPUBenchmarkDataset": false,
      "v2.getGPUBenchmark": false,
      "v2.getGPUBenchmarkDataset": false,
      "v2.getGPUBenchmarkRun": false,
      "v2.getGPUBenchmarkSweep": false,
      "v2.importGPUBenchmarkRun": false,
      "v2.listGPUBenchmarkDatasets": false,
      "v2.listGPUBenchmarkRuns": false,
      "v2.listGPUBenchmarks": false,
      "v2.listGPUBenchmarkSweeps": false,
      "v2.testGPUBenchmarkConnection": false,
      "v2.updateGPUBenchmark": false,
      "v2.uploadGPUBenchmarkDatasetPart": false,
      "v2.createHamrOrgConnection": false,
      "v2.getHamrOrgConnection": false,
      "v2.deleteEntityIntegrationConfig": false,
      "v2.getEntityIntegrationConfig": false,
      "v2.updateEntityIntegrationConfig": false,
      "v2.createGlobalIncidentHandle": false,
      "v2.createIncident": false,
      "v2.createIncidentAttachment": false,
      "v2.createIncidentConfiguration": false,
      "v2.createIncidentGoogleChatConfiguration": false,
      "v2.createIncidentGoogleMeetConfiguration": false,
      "v2.createIncidentImpactField": false,
      "v2.createIncidentIntegration": false,
      "v2.createIncidentNotificationRule": false,
      "v2.createIncidentNotificationTemplate": false,
      "v2.createIncidentPostmortemAttachment": false,
      "v2.createIncidentPostmortemTemplate": false,
      "v2.createIncidentResponder": false,
      "v2.createIncidentRule": false,
      "v2.createIncidentServiceNowRecord": false,
      "v2.createIncidentTodo": false,
      "v2.createIncidentType": false,
      "v2.createIncidentUserDefinedField": false,
      "v2.createIncidentUserDefinedRole": false,
      "v2.createOnCallPageFromIncident": false,
      "v2.createPageFromIncident": false,
      "v2.createTimestampOverride": false,
      "v2.deleteGlobalIncidentHandle": false,
      "v2.deleteIncident": false,
      "v2.deleteIncidentAttachment": false,
      "v2.deleteIncidentImpactField": false,
      "v2.deleteIncidentIntegration": false,
      "v2.deleteIncidentNotificationRule": false,
      "v2.deleteIncidentNotificationTemplate": false,
      "v2.deleteIncidentPostmortemTemplate": false,
      "v2.deleteIncidentResponder": false,
      "v2.deleteIncidentRule": false,
      "v2.deleteIncidentTodo": false,
      "v2.deleteIncidentType": false,
      "v2.deleteIncidentUserDefinedField": false,
      "v2.deleteIncidentUserDefinedRole": false,
      "v2.deleteTimestampOverride": false,
      "v2.getGlobalIncidentSettings": false,
      "v2.getIncident": false,
      "v2.getIncidentAIPostmortem": false,
      "v2.getIncidentIntegration": false,
      "v2.getIncidentNotificationRule": false,
      "v2.getIncidentNotificationTemplate": false,
      "v2.getIncidentPostmortemTemplate": false,
      "v2.getIncidentResponder": false,
      "v2.getIncidentRule": false,
      "v2.getIncidentTodo": false,
      "v2.getIncidentType": false,
      "v2.getIncidentUserDefinedField": false,
      "v2.getIncidentUserDefinedRole": false,
      "v2.getOrgSettingsByIncidentType": false,
      "v2.importIncident": false,
      "v2.linkPageToIncident": false,
      "v2.listGlobalIncidentHandles": false,
      "v2.listIncidentAttachments": false,
      "v2.listIncidentImpactFields": false,
      "v2.listIncidentIntegrations": false,
      "v2.listIncidentNotificationRules": false,
      "v2.listIncidentNotificationTemplates": false,
      "v2.listIncidentPostmortemTemplates": false,
      "v2.listIncidentResponders": false,
      "v2.listIncidentRules": false,
      "v2.listIncidents": false,
      "v2.listIncidentTodos": false,
      "v2.listIncidentTypes": false,
      "v2.listIncidentUserDefinedFields": false,
      "v2.listIncidentUserDefinedRoles": false,
      "v2.listOrgSettings": false,
      "v2.listTimestampOverrides": false,
      "v2.patchIncidentImpact": false,
      "v2.searchIncidents": false,
      "v2.updateGlobalIncidentHandle": false,
      "v2.updateGlobalIncidentSettings": false,
      "v2.updateIncident": false,
      "v2.updateIncidentAttachment": false,
      "v2.updateIncidentConfiguration": false,
      "v2.updateIncidentGoogleChatConfiguration": false,
      "v2.updateIncidentGoogleMeetConfiguration": false,
      "v2.updateIncidentImpactField": false,
      "v2.updateIncidentIntegration": false,
      "v2.updateIncidentNotificationRule": false,
      "v2.updateIncidentNotificationTemplate": false,
      "v2.updateIncidentPostmortemTemplate": false,
      "v2.updateIncidentRule": false,
      "v2.updateIncidentTodo": false,
      "v2.updateIncidentType": false,
      "v2.updateIncidentUserDefinedField": false,
      "v2.updateIncidentUserDefinedRole": false,
      "v2.updateTimestampOverride": false,
      "v2.createAnthropicUsageAndCostsIntegrationAccount": false,
      "v2.deleteAnthropicUsageAndCostsIntegrationAccount": false,
      "v2.getAnthropicUsageAndCostsIntegrationAccount": false,
      "v2.listAnthropicUsageAndCostsIntegrationAccounts": false,
      "v2.updateAnthropicUsageAndCostsIntegrationAccount": false,
      "v2.createAzureOpenAIIntegrationAccount": false,
      "v2.deleteAzureOpenAIIntegrationAccount": false,
      "v2.getAzureOpenAIIntegrationAccount": false,
      "v2.listAzureOpenAIIntegrationAccounts": false,
      "v2.updateAzureOpenAIIntegrationAccount": false,
      "v2.createChatGPTEnterpriseIntegrationAccount": false,
      "v2.deleteChatGPTEnterpriseIntegrationAccount": false,
      "v2.getChatGPTEnterpriseIntegrationAccount": false,
      "v2.listChatGPTEnterpriseIntegrationAccounts": false,
      "v2.updateChatGPTEnterpriseIntegrationAccount": false,
      "v2.createClaudeComplianceIntegrationAccount": false,
      "v2.deleteClaudeComplianceIntegrationAccount": false,
      "v2.getClaudeComplianceIntegrationAccount": false,
      "v2.listClaudeComplianceIntegrationAccounts": false,
      "v2.updateClaudeComplianceIntegrationAccount": false,
      "v2.createCoreWeaveCloudIntegrationAccount": false,
      "v2.deleteCoreWeaveCloudIntegrationAccount": false,
      "v2.getCoreWeaveCloudIntegrationAccount": false,
      "v2.listCoreWeaveCloudIntegrationAccounts": false,
      "v2.updateCoreWeaveCloudIntegrationAccount": false,
      "v2.createDatabricksIntegrationAccount": false,
      "v2.deleteDatabricksIntegrationAccount": false,
      "v2.getDatabricksIntegrationAccount": false,
      "v2.listDatabricksIntegrationAccounts": false,
      "v2.updateDatabricksIntegrationAccount": false,
      "v2.createElasticCloudIntegrationAccount": false,
      "v2.deleteElasticCloudIntegrationAccount": false,
      "v2.getElasticCloudIntegrationAccount": false,
      "v2.listElasticCloudIntegrationAccounts": false,
      "v2.updateElasticCloudIntegrationAccount": false,
      "v2.createGitHubCostsIntegrationAccount": false,
      "v2.deleteGitHubCostsIntegrationAccount": false,
      "v2.getGitHubCostsIntegrationAccount": false,
      "v2.listGitHubCostsIntegrationAccounts": false,
      "v2.updateGitHubCostsIntegrationAccount": false,
      "v2.createNebiusCloudIntegrationAccount": false,
      "v2.deleteNebiusCloudIntegrationAccount": false,
      "v2.getNebiusCloudIntegrationAccount": false,
      "v2.listNebiusCloudIntegrationAccounts": false,
      "v2.updateNebiusCloudIntegrationAccount": false,
      "v2.createOpenAIAuditLogsIntegrationAccount": false,
      "v2.deleteOpenAIAuditLogsIntegrationAccount": false,
      "v2.getOpenAIAuditLogsIntegrationAccount": false,
      "v2.listOpenAIAuditLogsIntegrationAccounts": false,
      "v2.updateOpenAIAuditLogsIntegrationAccount": false,
      "v2.createOpenAICodexIntegrationAccount": false,
      "v2.deleteOpenAICodexIntegrationAccount": false,
      "v2.getOpenAICodexIntegrationAccount": false,
      "v2.listOpenAICodexIntegrationAccounts": false,
      "v2.updateOpenAICodexIntegrationAccount": false,
      "v2.createOpenAIModelInferenceIntegrationAccount": false,
      "v2.deleteOpenAIModelInferenceIntegrationAccount": false,
      "v2.getOpenAIModelInferenceIntegrationAccount": false,
      "v2.listOpenAIModelInferenceIntegrationAccounts": false,
      "v2.updateOpenAIModelInferenceIntegrationAccount": false,
      "v2.createOpenAIUsageAndCostsIntegrationAccount": false,
      "v2.deleteOpenAIUsageAndCostsIntegrationAccount": false,
      "v2.getOpenAIUsageAndCostsIntegrationAccount": false,
      "v2.listOpenAIUsageAndCostsIntegrationAccounts": false,
      "v2.updateOpenAIUsageAndCostsIntegrationAccount": false,
      "v2.createSnowflakeIntegrationAccount": false,
      "v2.deleteSnowflakeIntegrationAccount": false,
      "v2.getSnowflakeIntegrationAccount": false,
      "v2.listSnowflakeIntegrationAccounts": false,
      "v2.updateSnowflakeIntegrationAccount": false,
      "v2.createTemporalCloudOpenMetricsIntegrationAccount": false,
      "v2.deleteTemporalCloudOpenMetricsIntegrationAccount": false,
      "v2.getTemporalCloudOpenMetricsIntegrationAccount": false,
      "v2.listTemporalCloudOpenMetricsIntegrationAccounts": false,
      "v2.updateTemporalCloudOpenMetricsIntegrationAccount": false,
      "v2.createTwilioIntegrationAccount": false,
      "v2.deleteTwilioIntegrationAccount": false,
      "v2.getTwilioIntegrationAccount": false,
      "v2.listTwilioIntegrationAccounts": false,
      "v2.updateTwilioIntegrationAccount": false,
      "v2.createAWSAccountCCMConfig": false,
      "v2.deleteAWSAccountCCMConfig": false,
      "v2.getAWSAccountCCMConfig": false,
      "v2.getAWSMetricNameFilterPreview": false,
      "v2.previewAWSMetricNameFilter": false,
      "v2.updateAWSAccountCCMConfig": false,
      "v2.validateAWSCCMConfig": false,
      "v2.validateAWSManagedPolicy": false,
      "v2.createJiraIssueTemplate": false,
      "v2.deleteJiraAccount": false,
      "v2.deleteJiraIssueTemplate": false,
      "v2.getJiraIssueTemplate": false,
      "v2.listJiraAccounts": false,
      "v2.listJiraIssueTemplates": false,
      "v2.updateJiraIssueTemplate": false,
      "v2.getClusterAutoscalingPeriodicRecommendations": false,
      "v2.cancelArchiveSearch": false,
      "v2.createArchiveSearch": false,
      "v2.getArchiveSearch": false,
      "v2.listArchiveSearches": false,
      "v2.rehydrateArchiveSearch": false,
      "v2.addRoleToRestrictionQuery": false,
      "v2.createRestrictionQuery": false,
      "v2.deleteRestrictionQuery": false,
      "v2.getRestrictionQuery": false,
      "v2.getRoleRestrictionQuery": false,
      "v2.listRestrictionQueries": false,
      "v2.listRestrictionQueryRoles": false,
      "v2.listUserRestrictionQueries": false,
      "v2.removeRoleFromRestrictionQuery": false,
      "v2.replaceRestrictionQuery": false,
      "v2.updateRestrictionQuery": false,
      "v2.createTagAggregationRule": false,
      "v2.createTagIndexingRuleExemption": false,
      "v2.deleteTagAggregationRule": false,
      "v2.deleteTagIndexingRuleExemption": false,
      "v2.getTagAggregationRule": false,
      "v2.getTagIndexingRuleExemption": false,
      "v2.listMetricMetadata": false,
      "v2.listMetricTagAggregationEstimates": false,
      "v2.listTagAggregationRules": false,
      "v2.listTagIndexingRuleExemptions": false,
      "v2.updateTagAggregationRule": false,
      "v2.updateTagIndexingRuleExemption": false,
      "v2.createAgentFilteringRule": false,
      "v2.createServerFilteringRule": false,
      "v2.deleteAgentFilteringRule": false,
      "v2.deleteServerFilteringRule": false,
      "v2.getAgentFilteringRule": false,
      "v2.getServerFilteringRule": false,
      "v2.listAgentFilteringEntries": false,
      "v2.listAgentFilteringRules": false,
      "v2.listFilteringRules": false,
      "v2.listServerFilteringEntries": false,
      "v2.listServerFilteringRules": false,
      "v2.updateAgentFilteringRule": false,
      "v2.updateAgentFilteringRuleEntries": false,
      "v2.updateServerFilteringRule": false,
      "v2.updateServerFilteringRuleEntries": false,
      "v2.addModelLabProjectOwner": false,
      "v2.deleteModelLabRun": false,
      "v2.getModelLabArtifactContent": false,
      "v2.getModelLabProject": false,
      "v2.getModelLabRun": false,
      "v2.listModelLabProjectArtifacts": false,
      "v2.listModelLabProjectFacetKeys": false,
      "v2.listModelLabProjectFacetValues": false,
      "v2.listModelLabProjects": false,
      "v2.listModelLabRunArtifacts": false,
      "v2.listModelLabRunFacetKeys": false,
      "v2.listModelLabRunFacetValues": false,
      "v2.listModelLabRuns": false,
      "v2.pinModelLabRun": false,
      "v2.removeModelLabProjectOwner": false,
      "v2.starModelLabProject": false,
      "v2.unpinModelLabRun": false,
      "v2.unstarModelLabProject": false,
      "v2.updateModelLabRun": false,
      "v2.createMonitorUserTemplate": false,
      "v2.deleteMonitorUserTemplate": false,
      "v2.getMonitorUserTemplate": false,
      "v2.listMonitorUserTemplates": false,
      "v2.updateMonitorUserTemplate": false,
      "v2.validateExistingMonitorUserTemplate": false,
      "v2.validateMonitorUserTemplate": false,
      "v2.deleteScopesRestriction": false,
      "v2.getOAuth2WellKnownSites": false,
      "v2.getOIDCDiscoveryDocument": false,
      "v2.getScopesRestriction": false,
      "v2.registerOAuthClient": false,
      "v2.upsertScopesRestriction": false,
      "v2.disableCustomerOrg": false,
      "v2.bulkUpdateOrgGroupMemberships": false,
      "v2.createOrgGroup": false,
      "v2.createOrgGroupMemberships": false,
      "v2.createOrgGroupPolicy": false,
      "v2.createOrgGroupPolicyOverride": false,
      "v2.deleteOrgGroup": false,
      "v2.deleteOrgGroupMembership": false,
      "v2.deleteOrgGroupMemberships": false,
      "v2.deleteOrgGroupPolicy": false,
      "v2.deleteOrgGroupPolicyOverride": false,
      "v2.getOrgGroup": false,
      "v2.getOrgGroupMembership": false,
      "v2.getOrgGroupPolicy": false,
      "v2.getOrgGroupPolicyOverride": false,
      "v2.listOrgGroupMemberships": false,
      "v2.listOrgGroupPolicies": false,
      "v2.listOrgGroupPolicyConfigs": false,
      "v2.listOrgGroupPolicyOverrides": false,
      "v2.listOrgGroupPolicySuggestions": false,
      "v2.listOrgGroups": false,
      "v2.updateOrgGroup": false,
      "v2.updateOrgGroupMembership": false,
      "v2.updateOrgGroupPolicy": false,
      "v2.updateOrgGroupPolicyOverride": false,
      "v2.listRoleTemplates": false,
      "v2.queryProductAnalyticsJourneyFunnel": false,
      "v2.queryProductAnalyticsJourneyList": false,
      "v2.queryProductAnalyticsJourneyScalar": false,
      "v2.queryProductAnalyticsJourneyTimeseries": false,
      "v2.queryProductAnalyticsList": false,
      "v2.queryProductAnalyticsRetentionGrid": false,
      "v2.queryProductAnalyticsRetentionList": false,
      "v2.queryProductAnalyticsRetentionScalar": false,
      "v2.queryProductAnalyticsRetentionTimeseries": false,
      "v2.queryProductAnalyticsSankey": false,
      "v2.createConnection": false,
      "v2.deleteConnection": false,
      "v2.deleteUserProfile": false,
      "v2.getAccountFacetInfo": false,
      "v2.getMapping": false,
      "v2.getUserFacetInfo": false,
      "v2.listConnections": false,
      "v2.queryAccounts": false,
      "v2.queryEventFilteredUsers": false,
      "v2.queryUsers": false,
      "v2.updateConnection": false,
      "v2.listProductCatalogSKUs": false,
      "v2.getPrunedTraceByID": false,
      "v2.getTraceByID": false,
      "v2.createApplicationSecurityDataScanner": false,
      "v2.deleteApplicationSecurityDataScanner": false,
      "v2.getApplicationSecurityDataScanner": false,
      "v2.getAsmServiceByName": false,
      "v2.listApplicationSecurityDataScanners": false,
      "v2.updateApplicationSecurityDataScanner": false,
      "v2.getRUMSdkConfig": false,
      "v2.updateRUMSdkConfig": false,
      "v2.createReportSchedule": false,
      "v2.patchReportSchedule": false,
      "v2.createRUMConfig": false,
      "v2.getRUMConfig": false,
      "v2.updateRUMConfig": false,
      "v2.queryAggregatedLongTasks": false,
      "v2.queryAggregatedWaterfall": false,
      "v2.createScorecardOutcomesBatch": false,
      "v2.getEntityRiskContributors": false,
      "v2.getEntityRiskScore": false,
      "v2.listEntityRiskScores": false,
      "v2.createSecurityIaCCustomRule": false,
      "v2.deleteSecurityIaCCustomRule": false,
      "v2.getSecurityIaCCustomRule": false,
      "v2.listSecurityIaCCustomRuleRevisions": false,
      "v2.listSecurityIaCCustomRules": false,
      "v2.publishSecurityIaCCustomRule": false,
      "v2.updateSecurityIaCCustomRule": false,
      "v2.validateSecurityIaCCustomRule": false,
      "v2.addSTIXThreatIntel": false,
      "v2.addSecurityAgentOutreachPolicyDomain": false,
      "v2.countSecurityAgentInvestigations": false,
      "v2.createSecurityAgentInvestigation": false,
      "v2.createSecurityAgentSituationalKnowledge": false,
      "v2.createSecurityAgentSkill": false,
      "v2.deleteSecurityAgentSituationalKnowledge": false,
      "v2.deleteSecurityAgentSkill": false,
      "v2.getSecurityAgentGlobalKnowledge": false,
      "v2.getSecurityAgentInvestigation": false,
      "v2.getSecurityAgentOutreachPolicy": false,
      "v2.getSecurityAgentSituationalKnowledge": false,
      "v2.getSecurityAgentSkill": false,
      "v2.listSecurityAgentInvestigations": false,
      "v2.listSecurityAgentSituationalKnowledge": false,
      "v2.listSecurityAgentSkills": false,
      "v2.removeSecurityAgentOutreachPolicyDomain": false,
      "v2.updateSecurityAgentGlobalKnowledge": false,
      "v2.updateSecurityAgentOutreachMode": false,
      "v2.updateSecurityAgentOutreachPolicyRules": false,
      "v2.updateSecurityAgentSituationalKnowledge": false,
      "v2.updateSecurityAgentSkill": false,
      "v2.createSLOReportJob": false,
      "v2.getSLOReport": false,
      "v2.getSLOReportJobStatus": false,
      "v2.getSloStatus": false,
      "v2.createSnapshot": false,
      "v2.createAiCustomRule": false,
      "v2.createAiCustomRuleRevision": false,
      "v2.createAiCustomRuleset": false,
      "v2.createAiMemoryViolationResult": false,
      "v2.createCustomRule": false,
      "v2.createCustomRuleRevision": false,
      "v2.createCustomRuleset": false,
      "v2.createSCAResolveVulnerableSymbols": false,
      "v2.createSCAResult": false,
      "v2.createSCAScan": false,
      "v2.deleteAiCustomRule": false,
      "v2.deleteAiCustomRuleset": false,
      "v2.deleteAiMemoryViolationResult": false,
      "v2.deleteCustomRule": false,
      "v2.deleteCustomRuleset": false,
      "v2.getAiCustomRule": false,
      "v2.getAiCustomRuleRevision": false,
      "v2.getAiCustomRuleset": false,
      "v2.getCustomRule": false,
      "v2.getCustomRuleRevision": false,
      "v2.getCustomRuleset": false,
      "v2.getSCAScan": false,
      "v2.listAiCustomRuleRevisions": false,
      "v2.listAiCustomRulesets": false,
      "v2.listAiMemoryViolationResults": false,
      "v2.listAiPrompts": false,
      "v2.listCustomRuleRevisions": false,
      "v2.listCustomRulesets": false,
      "v2.listSCALicenses": false,
      "v2.revertCustomRuleRevision": false,
      "v2.updateAiCustomRuleset": false,
      "v2.updateCustomRuleset": false,
      "v2.addMemberTeam": false,
      "v2.listMemberTeams": false,
      "v2.removeMemberTeam": false,
      "v2.createTimeseriesAnomalyInvestigation": false,
      "v2.createWebIntegrationAccount": false,
      "v2.deleteWebIntegrationAccount": false,
      "v2.getWebIntegrationAccount": false,
      "v2.listWebIntegrationAccounts": false,
      "v2.updateWebIntegrationAccount": false,
      "v2.createAWSCloudAuthIntakeMapping": false,
      "v2.createAWSCloudAuthPersonaMapping": false,
      "v2.createGitHubCloudAuthIntakeMapping": false,
      "v2.createGitHubCloudAuthPersonaMapping": false,
      "v2.createOIDCCloudAuthIntakeMapping": false,
      "v2.createOIDCCloudAuthPersonaMapping": false,
      "v2.createOIDCCloudAuthProvider": false,
      "v2.createTerraformCloudAuthPersonaMapping": false,
      "v2.deleteAWSCloudAuthIntakeMapping": false,
      "v2.deleteAWSCloudAuthPersonaMapping": false,
      "v2.deleteGitHubCloudAuthIntakeMapping": false,
      "v2.deleteGitHubCloudAuthPersonaMapping": false,
      "v2.deleteOIDCCloudAuthIntakeMapping": false,
      "v2.deleteOIDCCloudAuthPersonaMapping": false,
      "v2.deleteOIDCCloudAuthProvider": false,
      "v2.deleteTerraformCloudAuthPersonaMapping": false,
      "v2.getAWSCloudAuthIntakeMapping": false,
      "v2.getAWSCloudAuthPersonaMapping": false,
      "v2.getGitHubCloudAuthIntakeMapping": false,
      "v2.getGitHubCloudAuthPersonaMapping": false,
      "v2.getOIDCCloudAuthIntakeMapping": false,
      "v2.getOIDCCloudAuthPersonaMapping": false,
      "v2.getOIDCCloudAuthProvider": false,
      "v2.getTerraformCloudAuthPersonaMapping": false,
      "v2.listAWSCloudAuthIntakeMappings": false,
      "v2.listAWSCloudAuthPersonaMappings": false,
      "v2.listGitHubCloudAuthIntakeMappings": false,
      "v2.listGitHubCloudAuthPersonaMappings": false,
      "v2.listOIDCCloudAuthIntakeMappings": false,
      "v2.listOIDCCloudAuthPersonaMappings": false,
      "v2.listOIDCCloudAuthProviders": false,
      "v2.listTerraformCloudAuthPersonaMappings": false,
      "v2.updateAWSCloudAuthIntakeMapping": false,
    },
    conf.isIaC || false,
    conf.preserveLargeIntegers || false
  );
  configuration.httpApi.zstdCompressorCallback = conf.zstdCompressorCallback;
  configuration.httpApi.debug = configuration.debug;
  configuration.httpApi.enableRetry = configuration.enableRetry;
  configuration.httpApi.maxRetries = configuration.maxRetries;
  configuration.httpApi.backoffBase = configuration.backoffBase;
  configuration.httpApi.backoffMultiplier = configuration.backoffMultiplier;
  configuration.httpApi.fetch = conf.fetch;
  return configuration;
}

export function getServer(
  conf: Configuration,
  endpoint: string
): BaseServerConfiguration {
  logger.warn(
    "getServer is deprecated, please use Configuration.getServer instead."
  );
  return conf.getServer(endpoint);
}

/**
 * Sets the server variables.
 *
 * @param serverVariables key/value object representing the server variables (site, name, protocol, ...)
 */
export function setServerVariables(
  conf: Configuration,
  serverVariables: { [key: string]: string }
): void {
  logger.warn(
    "setServerVariables is deprecated, please use Configuration.setServerVariables instead."
  );
  return conf.setServerVariables(serverVariables);
}

/**
 * Apply given security authentication method if avaiable in configuration.
 */
export function applySecurityAuthentication<
  AuthMethodKey extends keyof AuthMethods,
>(
  conf: Configuration,
  requestContext: RequestContext,
  authMethods: AuthMethodKey[]
): void {
  for (const authMethodName of authMethods) {
    const authMethod = conf.authMethods[authMethodName];
    if (authMethod) {
      authMethod.applySecurityAuthentication(requestContext);
    }
  }
}
