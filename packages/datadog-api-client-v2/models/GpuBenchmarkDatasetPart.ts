/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetPartAttributes } from "./GpuBenchmarkDatasetPartAttributes";
import { GpuBenchmarkDatasetPartType } from "./GpuBenchmarkDatasetPartType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * An uploaded part of a benchmark dataset.
 */
export class GpuBenchmarkDatasetPart {
  /**
   * Attributes of an uploaded benchmark dataset part.
   */
  "attributes": GpuBenchmarkDatasetPartAttributes;
  /**
   * The ID of the part, the dataset ID and the part number joined by a colon.
   */
  "id": string;
  /**
   * The JSON:API type of an uploaded benchmark dataset part.
   */
  "type": GpuBenchmarkDatasetPartType;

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
      type: "GpuBenchmarkDatasetPartAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "GpuBenchmarkDatasetPartType",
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
    return GpuBenchmarkDatasetPart.attributeTypeMap;
  }

  public constructor() {}
}
