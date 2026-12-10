/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkHeaderInput } from "./GpuBenchmarkHeaderInput";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Changes to the endpoint. Omitted fields are left unchanged; `extra_body: {}` removes the extra body and `server_metrics_urls: []` removes the server metrics URLs.
 */
export class GpuBenchmarkEndpointUpdate {
  /**
   * Fields merged into the body of every request, such as sampling parameters. At most 32
   * fields and 4096 bytes encoded. Fields that runs set themselves are rejected: `model`,
   * `messages`, `prompt`, `stream`, `stream_options`, `n`, `max_tokens`,
   * `max_completion_tokens`, `min_tokens` (see `workload.force_min_tokens`) and
   * `ignore_eos`. Part of the run definition. Stored and returned as is, so not for
   * secrets: use headers. On update, it replaces the stored extra body as a whole, and `{}`
   * removes it.
   */
  "extraBody"?: { [key: string]: any };
  /**
   * Custom headers to send with every request.
   */
  "headers"?: Array<GpuBenchmarkHeaderInput>;
  /**
   * Model name sent in requests.
   */
  "model"?: string;
  /**
   * Prometheus endpoints scraped during runs in addition to the endpoint's own, such as an
   * engine worker's `/metrics` behind a frontend. Each follows the same host rules as
   * `endpoint.url` for the benchmark's location, and appears once. Not part of the run
   * definition. On update, they replace the stored URLs as a whole, and `[]` removes them.
   */
  "serverMetricsUrls"?: Array<string>;
  /**
   * Whether requests stream their responses.
   */
  "streaming"?: boolean;
  /**
   * Base URL of the endpoint.
   */
  "url"?: string;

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
    extraBody: {
      baseName: "extra_body",
      type: "{ [key: string]: any; }",
    },
    headers: {
      baseName: "headers",
      type: "Array<GpuBenchmarkHeaderInput>",
    },
    model: {
      baseName: "model",
      type: "string",
    },
    serverMetricsUrls: {
      baseName: "server_metrics_urls",
      type: "Array<string>",
    },
    streaming: {
      baseName: "streaming",
      type: "boolean",
    },
    url: {
      baseName: "url",
      type: "string",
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
    return GpuBenchmarkEndpointUpdate.attributeTypeMap;
  }

  public constructor() {}
}
