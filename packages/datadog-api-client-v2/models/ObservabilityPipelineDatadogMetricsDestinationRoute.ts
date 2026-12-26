/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Defines how the `datadog_metrics` destination routes matching metrics to a Datadog
 * organization using a specific API key.
 */
export class ObservabilityPipelineDatadogMetricsDestinationRoute {
  /**
   * Name of the environment variable or secret that stores the Datadog API key used by this route.
   */
  "apiKeyKey": string;
  /**
   * A Datadog metrics search query on metric name and tags that determines which
   * metrics are forwarded using this route. Query the `name` and `tags` fields, for
   * example `name:checkout.*` or `tags:(env\:prod)`. A bare tag query such as `env:prod`
   * matches no metrics. This destination can also receive metrics from a Generate
   * Metrics processor in `logs` and `traces` pipelines. The query uses metrics search
   * syntax there too, even in a `logs` pipeline that uses the legacy search syntax.
   */
  "include": string;
  /**
   * A human-readable name for this route.
   */
  "name"?: string;
  /**
   * Unique identifier for this route. It must be unique across the pipeline,
   * including other component IDs and route IDs.
   */
  "routeId": string;
  /**
   * Datadog site key where matching metrics are sent, for example `us1` or `eu`
   * (case-insensitive). See [Datadog Sites](https://docs.datadoghq.com/getting_started/site/).
   */
  "site": string;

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
    apiKeyKey: {
      baseName: "api_key_key",
      type: "string",
      required: true,
    },
    include: {
      baseName: "include",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
    },
    routeId: {
      baseName: "route_id",
      type: "string",
      required: true,
    },
    site: {
      baseName: "site",
      type: "string",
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
    return ObservabilityPipelineDatadogMetricsDestinationRoute.attributeTypeMap;
  }

  public constructor() {}
}
