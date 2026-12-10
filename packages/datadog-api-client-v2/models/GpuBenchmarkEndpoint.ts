/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkHeaderName } from "./GpuBenchmarkHeaderName";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The OpenAI-compatible chat completions endpoint under test.
 */
export class GpuBenchmarkEndpoint {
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
   * Custom headers sent with every request, by name.
   */
  "headers"?: Array<GpuBenchmarkHeaderName>;
  /**
   * Model name sent in requests.
   */
  "model": string;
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
  "streaming": boolean;
  /**
   * Base URL of the endpoint.
   */
  "url": string;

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
      type: "Array<GpuBenchmarkHeaderName>",
    },
    model: {
      baseName: "model",
      type: "string",
      required: true,
    },
    serverMetricsUrls: {
      baseName: "server_metrics_urls",
      type: "Array<string>",
    },
    streaming: {
      baseName: "streaming",
      type: "boolean",
      required: true,
    },
    url: {
      baseName: "url",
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
    return GpuBenchmarkEndpoint.attributeTypeMap;
  }

  public constructor() {}
}
