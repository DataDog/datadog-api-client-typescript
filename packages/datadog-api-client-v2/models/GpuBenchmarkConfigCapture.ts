/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkConfigCaptureStatus } from "./GpuBenchmarkConfigCaptureStatus";
import { GpuBenchmarkConfigGroup } from "./GpuBenchmarkConfigGroup";
import { GpuBenchmarkInferenceEngine } from "./GpuBenchmarkInferenceEngine";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The deployment's configuration at one phase of the run.
 */
export class GpuBenchmarkConfigCapture {
  /**
   * When the configuration was read.
   */
  "capturedAt": Date;
  /**
   * Inference engine of the deployment.
   */
  "engine": GpuBenchmarkInferenceEngine;
  /**
   * Version of the engine.
   */
  "engineVersion"?: string;
  /**
   * Groups of workers, by role.
   */
  "groups": Array<GpuBenchmarkConfigGroup>;
  /**
   * Model served.
   */
  "model"?: string;
  /**
   * Whether every source of the configuration was read: `complete`, `partial` (a source could not be read) or `failed` (none could).
   */
  "status": GpuBenchmarkConfigCaptureStatus;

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
      required: true,
      format: "date-time",
    },
    engine: {
      baseName: "engine",
      type: "GpuBenchmarkInferenceEngine",
      required: true,
    },
    engineVersion: {
      baseName: "engine_version",
      type: "string",
    },
    groups: {
      baseName: "groups",
      type: "Array<GpuBenchmarkConfigGroup>",
      required: true,
    },
    model: {
      baseName: "model",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "GpuBenchmarkConfigCaptureStatus",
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
    return GpuBenchmarkConfigCapture.attributeTypeMap;
  }

  public constructor() {}
}
