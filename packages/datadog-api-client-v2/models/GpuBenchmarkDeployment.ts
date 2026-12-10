/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDeploymentSource } from "./GpuBenchmarkDeploymentSource";
import { GpuBenchmarkDeploymentTagKey } from "./GpuBenchmarkDeploymentTagKey";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The model deployment behind the endpoint, as GPU Monitoring identifies it. Runs record it, so runs of different benchmarks can be compared by deployment. Not part of the run definition.
 */
export class GpuBenchmarkDeployment {
  /**
   * Datacenter of the deployment.
   */
  "datacenter"?: string;
  /**
   * Environment of the deployment.
   */
  "env"?: string;
  /**
   * Value of the tag that names the deployment.
   */
  "name": string;
  /**
   * Kubernetes namespace of the deployment.
   */
  "namespace"?: string;
  /**
   * The metrics a model deployment is read from.
   */
  "source": GpuBenchmarkDeploymentSource;
  /**
   * The tag that names a model deployment.
   */
  "tagKey": GpuBenchmarkDeploymentTagKey;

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
    datacenter: {
      baseName: "datacenter",
      type: "string",
    },
    env: {
      baseName: "env",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    namespace: {
      baseName: "namespace",
      type: "string",
    },
    source: {
      baseName: "source",
      type: "GpuBenchmarkDeploymentSource",
      required: true,
    },
    tagKey: {
      baseName: "tag_key",
      type: "GpuBenchmarkDeploymentTagKey",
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
    return GpuBenchmarkDeployment.attributeTypeMap;
  }

  public constructor() {}
}
