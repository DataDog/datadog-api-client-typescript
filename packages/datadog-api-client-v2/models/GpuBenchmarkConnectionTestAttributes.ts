/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkEndpoint } from "./GpuBenchmarkEndpoint";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * What one test request to the endpoint got back.
 */
export class GpuBenchmarkConnectionTestAttributes {
  /**
   * The OpenAI-compatible chat completions endpoint under test.
   */
  "endpoint": GpuBenchmarkEndpoint;
  /**
   * Why the request failed.
   */
  "error"?: string;
  /**
   * Status code of the chat completion response. Omitted when there was none.
   */
  "httpStatus"?: Int64;
  /**
   * Time to the whole response, in milliseconds.
   */
  "latencyMs": number;
  /**
   * Whether `GET /v1/models` lists the model. Omitted when the endpoint doesn't serve it.
   */
  "modelListed"?: boolean;
  /**
   * Whether the endpoint answered with a success status and at least one token.
   */
  "ok": boolean;
  /**
   * Number of output tokens received.
   */
  "outputTokens": Int64;
  /**
   * Whether the content arrived in more than one chunk.
   */
  "streamed": boolean;
  /**
   * Time to the first content token, or to the whole response when not streaming, in milliseconds.
   */
  "ttftMs": number;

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
    endpoint: {
      baseName: "endpoint",
      type: "GpuBenchmarkEndpoint",
      required: true,
    },
    error: {
      baseName: "error",
      type: "string",
    },
    httpStatus: {
      baseName: "http_status",
      type: "number",
      format: "int64",
    },
    latencyMs: {
      baseName: "latency_ms",
      type: "number",
      required: true,
      format: "double",
    },
    modelListed: {
      baseName: "model_listed",
      type: "boolean",
    },
    ok: {
      baseName: "ok",
      type: "boolean",
      required: true,
    },
    outputTokens: {
      baseName: "output_tokens",
      type: "number",
      required: true,
      format: "int64",
    },
    streamed: {
      baseName: "streamed",
      type: "boolean",
      required: true,
    },
    ttftMs: {
      baseName: "ttft_ms",
      type: "number",
      required: true,
      format: "double",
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
    return GpuBenchmarkConnectionTestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
