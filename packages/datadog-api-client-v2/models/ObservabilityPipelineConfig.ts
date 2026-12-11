/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineAnomalyDetection } from "./ObservabilityPipelineAnomalyDetection";
import { ObservabilityPipelineConfigDestinationItem } from "./ObservabilityPipelineConfigDestinationItem";
import { ObservabilityPipelineConfigPipelineType } from "./ObservabilityPipelineConfigPipelineType";
import { ObservabilityPipelineConfigProcessorGroup } from "./ObservabilityPipelineConfigProcessorGroup";
import { ObservabilityPipelineConfigSourceItem } from "./ObservabilityPipelineConfigSourceItem";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Specifies the pipeline's configuration, including its sources, processors, and destinations.
 */
export class ObservabilityPipelineConfig {
  /**
   * Anomaly detection settings for the pipeline.
   * Only applies to `logs` pipelines. Requires Observability Pipelines Worker 2.25 or later.
   */
  "anomalyDetection"?: ObservabilityPipelineAnomalyDetection;
  /**
   * A list of destination components where processed logs are sent.
   */
  "destinations": Array<ObservabilityPipelineConfigDestinationItem>;
  /**
   * Set to `true` to enable end-to-end acknowledgments for the pipeline.
   * Requires Observability Pipelines Worker 2.14 or later.
   */
  "endToEndAcknowledgements"?: boolean;
  /**
   * The type of data being ingested. Defaults to `logs` if not specified.
   */
  "pipelineType"?: ObservabilityPipelineConfigPipelineType;
  /**
   * A list of processor groups that transform or enrich log data.
   */
  "processorGroups"?: Array<ObservabilityPipelineConfigProcessorGroup>;
  /**
   * A list of processor groups that transform or enrich log data.
   *
   * **Deprecated:** This field is deprecated, you should now use the processor_groups field.
   */
  "processors"?: Array<ObservabilityPipelineConfigProcessorGroup>;
  /**
   * A list of configured data sources for the pipeline.
   */
  "sources": Array<ObservabilityPipelineConfigSourceItem>;
  /**
   * Optional base64-encoded metadata used for UI rendering. Treat this value as opaque and do not edit it manually.
   * Preserve the exact value returned by the API when updating a pipeline. Omit it to remove the UI rendering hints.
   * The decoded JSON object must not exceed 10,240 bytes. Invalid metadata is discarded without rejecting an otherwise valid pipeline.
   */
  "uiMetadata"?: string;
  /**
   * Set to `true` to continue using the legacy search syntax while migrating filter queries. After migrating all queries to the new syntax, set to `false`.
   * The legacy syntax is deprecated and will eventually be removed.
   * Requires Observability Pipelines Worker 2.11 or later.
   * Only applies to `logs` pipelines. This field is ignored for `metrics` and `traces` pipelines.
   * See [Upgrade Your Filter Queries to the New Search Syntax](https://docs.datadoghq.com/observability_pipelines/guide/upgrade_your_filter_queries_to_the_new_search_syntax/) for more information.
   */
  "useLegacySearchSyntax"?: boolean;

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
    anomalyDetection: {
      baseName: "anomaly_detection",
      type: "ObservabilityPipelineAnomalyDetection",
    },
    destinations: {
      baseName: "destinations",
      type: "Array<ObservabilityPipelineConfigDestinationItem>",
      required: true,
    },
    endToEndAcknowledgements: {
      baseName: "end_to_end_acknowledgements",
      type: "boolean",
    },
    pipelineType: {
      baseName: "pipeline_type",
      type: "ObservabilityPipelineConfigPipelineType",
    },
    processorGroups: {
      baseName: "processor_groups",
      type: "Array<ObservabilityPipelineConfigProcessorGroup>",
    },
    processors: {
      baseName: "processors",
      type: "Array<ObservabilityPipelineConfigProcessorGroup>",
    },
    sources: {
      baseName: "sources",
      type: "Array<ObservabilityPipelineConfigSourceItem>",
      required: true,
    },
    uiMetadata: {
      baseName: "ui_metadata",
      type: "string",
    },
    useLegacySearchSyntax: {
      baseName: "use_legacy_search_syntax",
      type: "boolean",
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
    return ObservabilityPipelineConfig.attributeTypeMap;
  }

  public constructor() {}
}
