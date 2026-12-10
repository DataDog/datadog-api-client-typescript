/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDatasetReplay } from "./GpuBenchmarkDatasetReplay";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A dataset of the organization, replayed instead of synthetic prompts: `input_tokens`,
 * `output_tokens`, `turns` and `dataset_entries` keep their values but are ignored. Not
 * allowed with a scenario. The dataset must be ready, and where the benchmark runs: an
 * uploaded dataset for runs from Datadog, a dataset in the same cluster for runs in a
 * cluster.
 */
export class GpuBenchmarkWorkloadDataset {
  /**
   * The ID of the dataset.
   */
  "datasetId": string;
  /**
   * The name of the dataset when the run started. Only returned on runs.
   */
  "name"?: string;
  /**
   * How a dataset is replayed: `concurrency` has `concurrency` users replay its sessions, honoring their recorded delays; `timestamps` sends each request at its recorded time, with `concurrency` as a cap and no warm-up, and needs a dataset whose records all have a timestamp.
   */
  "replay"?: GpuBenchmarkDatasetReplay;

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
      format: "uuid",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    replay: {
      baseName: "replay",
      type: "GpuBenchmarkDatasetReplay",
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
    return GpuBenchmarkWorkloadDataset.attributeTypeMap;
  }

  public constructor() {}
}
