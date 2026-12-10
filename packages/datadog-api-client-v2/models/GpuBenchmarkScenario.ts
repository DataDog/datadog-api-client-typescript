/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkScenarioContext } from "./GpuBenchmarkScenarioContext";
import { GpuBenchmarkScenarioName } from "./GpuBenchmarkScenarioName";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A named AIPerf scenario, which fixes everything but the load.
 */
export class GpuBenchmarkScenario {
  /**
   * Context length of the replayed traces. Use `256k` for endpoints with a context window of about 256k tokens.
   */
  "context"?: GpuBenchmarkScenarioContext;
  /**
   * Length of the profiling phase, in seconds.
   */
  "durationSeconds"?: Int64;
  /**
   * A named AIPerf scenario. `agentx` replays the AgentX traces published by SemiAnalysis: coding agent sessions, with their timing.
   */
  "name": GpuBenchmarkScenarioName;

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
    context: {
      baseName: "context",
      type: "GpuBenchmarkScenarioContext",
    },
    durationSeconds: {
      baseName: "duration_seconds",
      type: "number",
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "GpuBenchmarkScenarioName",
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
    return GpuBenchmarkScenario.attributeTypeMap;
  }

  public constructor() {}
}
