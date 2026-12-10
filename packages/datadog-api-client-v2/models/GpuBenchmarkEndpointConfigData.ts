/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkEndpointConfigAttributes } from "./GpuBenchmarkEndpointConfigAttributes";
import { GpuBenchmarkEndpointConfigType } from "./GpuBenchmarkEndpointConfigType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A declared endpoint configuration.
 */
export class GpuBenchmarkEndpointConfigData {
  /**
   * How a hosted endpoint was configured during the run.
   */
  "attributes": GpuBenchmarkEndpointConfigAttributes;
  /**
   * ID of the run, which must match the run ID in the path. A mismatch returns 400.
   */
  "id": string;
  /**
   * Declared endpoint configuration resource type.
   */
  "type": GpuBenchmarkEndpointConfigType;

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
    attributes: {
      baseName: "attributes",
      type: "GpuBenchmarkEndpointConfigAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "GpuBenchmarkEndpointConfigType",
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
    return GpuBenchmarkEndpointConfigData.attributeTypeMap;
  }

  public constructor() {}
}
