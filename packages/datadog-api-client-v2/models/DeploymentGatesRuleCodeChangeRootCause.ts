/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGatesRuleCodeChangeRootCauseType } from "./DeploymentGatesRuleCodeChangeRootCauseType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A commit in the deployed range that caused a Bits Deployment Analysis rule failure.
 */
export class DeploymentGatesRuleCodeChangeRootCause {
  /**
   * The commit in the deployed range that caused the failure.
   */
  "commitSha": string;
  /**
   * The type identifier for a code change root cause.
   */
  "type": DeploymentGatesRuleCodeChangeRootCauseType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    commitSha: {
      baseName: "commit_sha",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "DeploymentGatesRuleCodeChangeRootCauseType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DeploymentGatesRuleCodeChangeRootCause.attributeTypeMap;
  }

  public constructor() {}
}
