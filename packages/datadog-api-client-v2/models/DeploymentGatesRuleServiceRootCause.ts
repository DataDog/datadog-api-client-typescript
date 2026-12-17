/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGatesRuleServiceRootCauseType } from "./DeploymentGatesRuleServiceRootCauseType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Another service at fault for a Bits Deployment Analysis rule failure.
 */
export class DeploymentGatesRuleServiceRootCause {
  /**
   * The other service at fault, which the deployed service calls or is called by.
   */
  "service": string;
  /**
   * The type identifier for a service root cause.
   */
  "type": DeploymentGatesRuleServiceRootCauseType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    service: {
      baseName: "service",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "DeploymentGatesRuleServiceRootCauseType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DeploymentGatesRuleServiceRootCause.attributeTypeMap;
  }

  public constructor() {}
}
