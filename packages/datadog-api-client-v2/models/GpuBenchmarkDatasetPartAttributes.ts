/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetPartEncoding } from "./GpuBenchmarkDatasetPartEncoding";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of an uploaded benchmark dataset part.
 */
export class GpuBenchmarkDatasetPartAttributes {
  /**
   * The ID of the dataset the part belongs to.
   */
  "datasetId": string;
  /**
   * The encoding of an uploaded part, `gzip` when the part was sent gzipped, `identity` otherwise.
   */
  "encoding": GpuBenchmarkDatasetPartEncoding;
  /**
   * Whether the records of the part have timestamps.
   */
  "hasTimestamps": boolean;
  /**
   * The part number.
   */
  "part": Int64;
  /**
   * The number of records of the part.
   */
  "recordCount": Int64;
  /**
   * The size of the part in bytes.
   */
  "sizeBytes": Int64;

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
    datasetId: {
      baseName: "dataset_id",
      type: "string",
      required: true,
    },
    encoding: {
      baseName: "encoding",
      type: "GpuBenchmarkDatasetPartEncoding",
      required: true,
    },
    hasTimestamps: {
      baseName: "has_timestamps",
      type: "boolean",
      required: true,
    },
    part: {
      baseName: "part",
      type: "number",
      required: true,
      format: "int64",
    },
    recordCount: {
      baseName: "record_count",
      type: "number",
      required: true,
      format: "int64",
    },
    sizeBytes: {
      baseName: "size_bytes",
      type: "number",
      required: true,
      format: "int64",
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
    return GpuBenchmarkDatasetPartAttributes.attributeTypeMap;
  }

  public constructor() {}
}
