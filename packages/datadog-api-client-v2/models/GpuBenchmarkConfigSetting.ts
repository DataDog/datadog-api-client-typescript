/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkConfigSettingSource } from "./GpuBenchmarkConfigSettingSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * One of the engine's other settings: an argument, an engine environment variable (named `env.<NAME>`), or a value the engine reported.
 */
export class GpuBenchmarkConfigSetting {
  /**
   * Name of the setting.
   */
  "name": string;
  /**
   * Where a setting was read: the deployment's manifest, its metrics, or its endpoint; or, for a configuration the client declared, `declared` or `baseten_api` (read from the Baseten API).
   */
  "source": GpuBenchmarkConfigSettingSource;
  /**
   * Value of the setting.
   */
  "value": string;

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
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    source: {
      baseName: "source",
      type: "GpuBenchmarkConfigSettingSource",
      required: true,
    },
    value: {
      baseName: "value",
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
    return GpuBenchmarkConfigSetting.attributeTypeMap;
  }

  public constructor() {}
}
