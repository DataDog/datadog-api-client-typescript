/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A setting of the deployment's start capture (`deployment_config.start`) that differs between the two runs.
 */
export class GpuBenchmarkDeploymentSettingDiff {
  /**
   * `engine`, `engine_version`, `model`, a group field such as `tensor_parallel`, or `settings.<name>` for an engine setting.
   */
  "field": string;
  /**
   * The value of the run compared with, empty when it was not reported.
   */
  "from": string;
  /**
   * Where the engine setting of the run compared with was read: `manifest`, `metrics`, `endpoint`, `declared` or `baseten_api`.
   */
  "fromSource"?: string;
  /**
   * The group's role, matched between the runs. Omitted for the capture's own fields.
   */
  "role"?: string;
  /**
   * The value of the run, empty when it was not reported.
   */
  "to": string;
  /**
   * Where the engine setting of the run was read.
   */
  "toSource"?: string;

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
    field: {
      baseName: "field",
      type: "string",
      required: true,
    },
    from: {
      baseName: "from",
      type: "string",
      required: true,
    },
    fromSource: {
      baseName: "from_source",
      type: "string",
    },
    role: {
      baseName: "role",
      type: "string",
    },
    to: {
      baseName: "to",
      type: "string",
      required: true,
    },
    toSource: {
      baseName: "to_source",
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
    return GpuBenchmarkDeploymentSettingDiff.attributeTypeMap;
  }

  public constructor() {}
}
