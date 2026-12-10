/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkEndpointConfigGroup } from "./GpuBenchmarkEndpointConfigGroup";
import { GpuBenchmarkEndpointConfigSource } from "./GpuBenchmarkEndpointConfigSource";
import { GpuBenchmarkInferenceEngine } from "./GpuBenchmarkInferenceEngine";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * How a hosted endpoint was configured during the run.
 */
export class GpuBenchmarkEndpointConfigAttributes {
  /**
   * When the configuration was read. Defaults to when it is declared.
   */
  "capturedAt"?: Date;
  /**
   * Inference engine of the deployment.
   */
  "engine"?: GpuBenchmarkInferenceEngine;
  /**
   * Version of the engine.
   */
  "engineVersion"?: string;
  /**
   * Groups of workers, by role, each role at most once.
   */
  "groups": Array<GpuBenchmarkEndpointConfigGroup>;
  /**
   * Model served.
   */
  "model"?: string;
  /**
   * Where the declared configuration came from: written by hand (`declared`), or read from the Baseten API (`baseten_api`).
   */
  "source": GpuBenchmarkEndpointConfigSource;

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
    capturedAt: {
      baseName: "captured_at",
      type: "Date",
      format: "date-time",
    },
    engine: {
      baseName: "engine",
      type: "GpuBenchmarkInferenceEngine",
    },
    engineVersion: {
      baseName: "engine_version",
      type: "string",
    },
    groups: {
      baseName: "groups",
      type: "Array<GpuBenchmarkEndpointConfigGroup>",
      required: true,
    },
    model: {
      baseName: "model",
      type: "string",
    },
    source: {
      baseName: "source",
      type: "GpuBenchmarkEndpointConfigSource",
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
    return GpuBenchmarkEndpointConfigAttributes.attributeTypeMap;
  }

  public constructor() {}
}
