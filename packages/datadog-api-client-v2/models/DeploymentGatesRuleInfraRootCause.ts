/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGatesRuleInfraRootCauseType } from "./DeploymentGatesRuleInfraRootCauseType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Failing infrastructure that caused a Bits Deployment Analysis rule failure.
 */
export class DeploymentGatesRuleInfraRootCause {
  /**
   * The failing infrastructure, as a Datadog tag.
   */
  "resource": string;
  /**
   * The type identifier for an infrastructure root cause.
   */
  "type": DeploymentGatesRuleInfraRootCauseType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    resource: {
      baseName: "resource",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "DeploymentGatesRuleInfraRootCauseType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DeploymentGatesRuleInfraRootCause.attributeTypeMap;
  }

  public constructor() {}
}
