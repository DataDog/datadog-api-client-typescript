import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { SecurityMonitoringAWSIdentityCenterIntegrationConfigCreateAttributes } from "./SecurityMonitoringAWSIdentityCenterIntegrationConfigCreateAttributes";
import { SecurityMonitoringCrowdStrikeIntegrationConfigCreateAttributes } from "./SecurityMonitoringCrowdStrikeIntegrationConfigCreateAttributes";
import { SecurityMonitoringEntraIdIntegrationConfigCreateAttributes } from "./SecurityMonitoringEntraIdIntegrationConfigCreateAttributes";
import { SecurityMonitoringGoogleWorkspaceIntegrationConfigCreateAttributes } from "./SecurityMonitoringGoogleWorkspaceIntegrationConfigCreateAttributes";
import { SecurityMonitoringOktaIntegrationConfigCreateAttributes } from "./SecurityMonitoringOktaIntegrationConfigCreateAttributes";
import { SecurityMonitoringSentinelOneIntegrationConfigCreateAttributes } from "./SecurityMonitoringSentinelOneIntegrationConfigCreateAttributes";

/**
 * The attributes of the entity context sync configuration to create.
 */
export type SecurityMonitoringIntegrationConfigCreateAttributes =
  | SecurityMonitoringGoogleWorkspaceIntegrationConfigCreateAttributes
  | SecurityMonitoringOktaIntegrationConfigCreateAttributes
  | SecurityMonitoringEntraIdIntegrationConfigCreateAttributes
  | SecurityMonitoringAWSIdentityCenterIntegrationConfigCreateAttributes
  | SecurityMonitoringCrowdStrikeIntegrationConfigCreateAttributes
  | SecurityMonitoringSentinelOneIntegrationConfigCreateAttributes
  | UnparsedObject;
