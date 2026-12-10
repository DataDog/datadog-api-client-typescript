/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDeploymentSource } from "./GpuBenchmarkDeploymentSource";
import { GpuBenchmarkDeploymentTagKey } from "./GpuBenchmarkDeploymentTagKey";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The model deployment to link the benchmark to, replaced whole. `{}` removes the link. Otherwise `source`, `tag_key` and `name` are required, as on creation.
 */
export class GpuBenchmarkDeploymentUpdate {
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
  "name"?: string;
  /**
   * Kubernetes namespace of the deployment.
   */
  "namespace"?: string;
  /**
   * The metrics a model deployment is read from.
   */
  "source"?: GpuBenchmarkDeploymentSource;
  /**
   * The tag that names a model deployment.
   */
  "tagKey"?: GpuBenchmarkDeploymentTagKey;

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
    },
    namespace: {
      baseName: "namespace",
      type: "string",
    },
    source: {
      baseName: "source",
      type: "GpuBenchmarkDeploymentSource",
    },
    tagKey: {
      baseName: "tag_key",
      type: "GpuBenchmarkDeploymentTagKey",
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
    return GpuBenchmarkDeploymentUpdate.attributeTypeMap;
  }

  public constructor() {}
}
