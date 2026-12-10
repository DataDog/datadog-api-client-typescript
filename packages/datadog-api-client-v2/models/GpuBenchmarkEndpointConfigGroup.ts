/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkConfigGroupRole } from "./GpuBenchmarkConfigGroupRole";
import { GpuBenchmarkEndpointConfigSetting } from "./GpuBenchmarkEndpointConfigSetting";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The endpoint's workers of one role, as declared: the fields of a captured group, with settings that take the configuration's source.
 */
export class GpuBenchmarkEndpointConfigGroup {
  /**
   * KV cache block size, in tokens.
   */
  "blockSize"?: number;
  /**
   * Data parallel size.
   */
  "dataParallel"?: number;
  /**
   * Expert parallel size.
   */
  "expertParallel"?: number;
  /**
   * Share of GPU memory the engine may use, from 0 to 1.
   */
  "gpuMemoryUtilization"?: number;
  /**
   * GPU model.
   */
  "gpuModel"?: string;
  /**
   * GPUs per replica.
   */
  "gpusPerReplica"?: number;
  /**
   * Container image of the engine.
   */
  "image"?: string;
  /**
   * Cloud instance type.
   */
  "instanceType"?: string;
  /**
   * Data type of the KV cache.
   */
  "kvCacheDtype"?: string;
  /**
   * KV cache capacity, in tokens.
   */
  "kvCacheSizeTokens"?: Int64;
  /**
   * KV cache offloading.
   */
  "kvOffloading"?: string;
  /**
   * Maximum number of tokens per batch.
   */
  "maxBatchedTokens"?: number;
  /**
   * Maximum model context length, in tokens.
   */
  "maxModelLen"?: number;
  /**
   * Maximum number of sequences per batch.
   */
  "maxNumSeqs"?: number;
  /**
   * Pipeline parallel size.
   */
  "pipelineParallel"?: number;
  /**
   * Whether prefix caching is on.
   */
  "prefixCaching"?: boolean;
  /**
   * Quantization of the weights.
   */
  "quantization"?: string;
  /**
   * Number of replicas.
   */
  "replicas"?: number;
  /**
   * Role of a group of workers of the deployment.
   */
  "role": GpuBenchmarkConfigGroupRole;
  /**
   * Other settings of the endpoint, at most 512 across groups.
   */
  "settings": Array<GpuBenchmarkEndpointConfigSetting>;
  /**
   * Speculative decoding method.
   */
  "speculativeDecoding"?: string;
  /**
   * Tensor parallel size.
   */
  "tensorParallel"?: number;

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
    blockSize: {
      baseName: "block_size",
      type: "number",
      format: "int32",
    },
    dataParallel: {
      baseName: "data_parallel",
      type: "number",
      format: "int32",
    },
    expertParallel: {
      baseName: "expert_parallel",
      type: "number",
      format: "int32",
    },
    gpuMemoryUtilization: {
      baseName: "gpu_memory_utilization",
      type: "number",
      format: "double",
    },
    gpuModel: {
      baseName: "gpu_model",
      type: "string",
    },
    gpusPerReplica: {
      baseName: "gpus_per_replica",
      type: "number",
      format: "int32",
    },
    image: {
      baseName: "image",
      type: "string",
    },
    instanceType: {
      baseName: "instance_type",
      type: "string",
    },
    kvCacheDtype: {
      baseName: "kv_cache_dtype",
      type: "string",
    },
    kvCacheSizeTokens: {
      baseName: "kv_cache_size_tokens",
      type: "number",
      format: "int64",
    },
    kvOffloading: {
      baseName: "kv_offloading",
      type: "string",
    },
    maxBatchedTokens: {
      baseName: "max_batched_tokens",
      type: "number",
      format: "int32",
    },
    maxModelLen: {
      baseName: "max_model_len",
      type: "number",
      format: "int32",
    },
    maxNumSeqs: {
      baseName: "max_num_seqs",
      type: "number",
      format: "int32",
    },
    pipelineParallel: {
      baseName: "pipeline_parallel",
      type: "number",
      format: "int32",
    },
    prefixCaching: {
      baseName: "prefix_caching",
      type: "boolean",
    },
    quantization: {
      baseName: "quantization",
      type: "string",
    },
    replicas: {
      baseName: "replicas",
      type: "number",
      format: "int32",
    },
    role: {
      baseName: "role",
      type: "GpuBenchmarkConfigGroupRole",
      required: true,
    },
    settings: {
      baseName: "settings",
      type: "Array<GpuBenchmarkEndpointConfigSetting>",
      required: true,
    },
    speculativeDecoding: {
      baseName: "speculative_decoding",
      type: "string",
    },
    tensorParallel: {
      baseName: "tensor_parallel",
      type: "number",
      format: "int32",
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
    return GpuBenchmarkEndpointConfigGroup.attributeTypeMap;
  }

  public constructor() {}
}
