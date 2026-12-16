/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AzureStorageDestination } from "./AzureStorageDestination";
import { MicrosoftSentinelDestination } from "./MicrosoftSentinelDestination";
import { ObservabilityPipelineAmazonOpenSearchDestination } from "./ObservabilityPipelineAmazonOpenSearchDestination";
import { ObservabilityPipelineAmazonS3Destination } from "./ObservabilityPipelineAmazonS3Destination";
import { ObservabilityPipelineAmazonS3GenericDestination } from "./ObservabilityPipelineAmazonS3GenericDestination";
import { ObservabilityPipelineAmazonSecurityLakeDestination } from "./ObservabilityPipelineAmazonSecurityLakeDestination";
import { ObservabilityPipelineAzureDataExplorerDestination } from "./ObservabilityPipelineAzureDataExplorerDestination";
import { ObservabilityPipelineClickhouseDestination } from "./ObservabilityPipelineClickhouseDestination";
import { ObservabilityPipelineCloudPremDestination } from "./ObservabilityPipelineCloudPremDestination";
import { ObservabilityPipelineCrowdStrikeNextGenSiemDestination } from "./ObservabilityPipelineCrowdStrikeNextGenSiemDestination";
import { ObservabilityPipelineDatabricksZerobusDestination } from "./ObservabilityPipelineDatabricksZerobusDestination";
import { ObservabilityPipelineDatadogLogsDestination } from "./ObservabilityPipelineDatadogLogsDestination";
import { ObservabilityPipelineDatadogMetricsDestination } from "./ObservabilityPipelineDatadogMetricsDestination";
import { ObservabilityPipelineDatadogTracesDestination } from "./ObservabilityPipelineDatadogTracesDestination";
import { ObservabilityPipelineElasticsearchDestination } from "./ObservabilityPipelineElasticsearchDestination";
import { ObservabilityPipelineGoogleChronicleDestination } from "./ObservabilityPipelineGoogleChronicleDestination";
import { ObservabilityPipelineGoogleCloudStorageDestination } from "./ObservabilityPipelineGoogleCloudStorageDestination";
import { ObservabilityPipelineGooglePubSubDestination } from "./ObservabilityPipelineGooglePubSubDestination";
import { ObservabilityPipelineHttpClientDestination } from "./ObservabilityPipelineHttpClientDestination";
import { ObservabilityPipelineKafkaDestination } from "./ObservabilityPipelineKafkaDestination";
import { ObservabilityPipelineNewRelicDestination } from "./ObservabilityPipelineNewRelicDestination";
import { ObservabilityPipelineOpenSearchDestination } from "./ObservabilityPipelineOpenSearchDestination";
import { ObservabilityPipelineOpentelemetryDestination } from "./ObservabilityPipelineOpentelemetryDestination";
import { ObservabilityPipelinePrometheusRemoteWriteDestination } from "./ObservabilityPipelinePrometheusRemoteWriteDestination";
import { ObservabilityPipelineRsyslogDestination } from "./ObservabilityPipelineRsyslogDestination";
import { ObservabilityPipelineSentinelOneDestination } from "./ObservabilityPipelineSentinelOneDestination";
import { ObservabilityPipelineSocketDestination } from "./ObservabilityPipelineSocketDestination";
import { ObservabilityPipelineSplunkHecDestination } from "./ObservabilityPipelineSplunkHecDestination";
import { ObservabilityPipelineSplunkHecMetricsDestination } from "./ObservabilityPipelineSplunkHecMetricsDestination";
import { ObservabilityPipelineSumoLogicDestination } from "./ObservabilityPipelineSumoLogicDestination";
import { ObservabilityPipelineSyslogNgDestination } from "./ObservabilityPipelineSyslogNgDestination";
import { ObservabilityPipelineXsiamDestination } from "./ObservabilityPipelineXsiamDestination";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A destination for the pipeline.
 */

export type ObservabilityPipelineConfigDestinationItem =
  | ObservabilityPipelineElasticsearchDestination
  | ObservabilityPipelineHttpClientDestination
  | ObservabilityPipelineAmazonOpenSearchDestination
  | ObservabilityPipelineAmazonS3Destination
  | ObservabilityPipelineAmazonS3GenericDestination
  | ObservabilityPipelineAmazonSecurityLakeDestination
  | AzureStorageDestination
  | ObservabilityPipelineAzureDataExplorerDestination
  | ObservabilityPipelineClickhouseDestination
  | ObservabilityPipelineCloudPremDestination
  | ObservabilityPipelineCrowdStrikeNextGenSiemDestination
  | ObservabilityPipelineDatadogLogsDestination
  | ObservabilityPipelineGoogleChronicleDestination
  | ObservabilityPipelineGoogleCloudStorageDestination
  | ObservabilityPipelineGooglePubSubDestination
  | ObservabilityPipelineKafkaDestination
  | MicrosoftSentinelDestination
  | ObservabilityPipelineNewRelicDestination
  | ObservabilityPipelineOpenSearchDestination
  | ObservabilityPipelineRsyslogDestination
  | ObservabilityPipelineSentinelOneDestination
  | ObservabilityPipelineSocketDestination
  | ObservabilityPipelineSplunkHecDestination
  | ObservabilityPipelineSumoLogicDestination
  | ObservabilityPipelineSyslogNgDestination
  | ObservabilityPipelineDatabricksZerobusDestination
  | ObservabilityPipelineXsiamDestination
  | ObservabilityPipelineDatadogMetricsDestination
  | ObservabilityPipelinePrometheusRemoteWriteDestination
  | ObservabilityPipelineSplunkHecMetricsDestination
  | ObservabilityPipelineOpentelemetryDestination
  | ObservabilityPipelineDatadogTracesDestination
  | UnparsedObject;
