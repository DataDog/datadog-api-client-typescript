/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkConfigCapture } from "./GpuBenchmarkConfigCapture";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * How the run's deployment was configured, read from your Datadog data when the run started and when it ended. A phase is omitted until it is captured. Only returned when getting a single run.
 */
export class GpuBenchmarkDeploymentConfig {
  /**
   * The deployment's configuration at one phase of the run.
   */
  "end"?: GpuBenchmarkConfigCapture;
  /**
   * The deployment's configuration at one phase of the run.
   */
  "start"?: GpuBenchmarkConfigCapture;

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
    end: {
      baseName: "end",
      type: "GpuBenchmarkConfigCapture",
    },
    start: {
      baseName: "start",
      type: "GpuBenchmarkConfigCapture",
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
    return GpuBenchmarkDeploymentConfig.attributeTypeMap;
  }

  public constructor() {}
}
