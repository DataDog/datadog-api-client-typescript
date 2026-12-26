/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineBufferOptions } from "./ObservabilityPipelineBufferOptions";
import { ObservabilityPipelineDatadogMetricsDestinationRoute } from "./ObservabilityPipelineDatadogMetricsDestinationRoute";
import { ObservabilityPipelineDatadogMetricsDestinationType } from "./ObservabilityPipelineDatadogMetricsDestinationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The `datadog_metrics` destination forwards metrics to Datadog.
 *
 * **Supported pipeline types:** metrics
 */
export class ObservabilityPipelineDatadogMetricsDestination {
  /**
   * Configuration for buffer settings on destination components.
   */
  "buffer"?: ObservabilityPipelineBufferOptions;
  /**
   * The unique identifier for this component.
   */
  "id": string;
  /**
   * A list of component IDs whose output is used as the input for this component.
   */
  "inputs": Array<string>;
  /**
   * A list of routing rules that forward matching metrics to Datadog organizations
   * using dedicated API keys. Each metric is sent to every route whose `include` query
   * it matches. When one or more routes are configured, metrics that match no route are
   * dropped and are not sent to the Worker's own organization.
   * Requires Observability Pipelines Worker 2.27.0 or later.
   */
  "routes"?: Array<ObservabilityPipelineDatadogMetricsDestinationRoute>;
  /**
   * The destination type. The value should always be `datadog_metrics`.
   */
  "type": ObservabilityPipelineDatadogMetricsDestinationType;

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
    buffer: {
      baseName: "buffer",
      type: "ObservabilityPipelineBufferOptions",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    inputs: {
      baseName: "inputs",
      type: "Array<string>",
      required: true,
    },
    routes: {
      baseName: "routes",
      type: "Array<ObservabilityPipelineDatadogMetricsDestinationRoute>",
    },
    type: {
      baseName: "type",
      type: "ObservabilityPipelineDatadogMetricsDestinationType",
      required: true,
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
    return ObservabilityPipelineDatadogMetricsDestination.attributeTypeMap;
  }

  public constructor() {}
}
