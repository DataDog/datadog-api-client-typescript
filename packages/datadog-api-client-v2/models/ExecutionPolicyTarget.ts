/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A target this policy is scoped to, expressed as a set of tags.
 */
export class ExecutionPolicyTarget {
  /**
   * The tags identifying the resource target. For on-premises actions,
   * such as Kubernetes actions, use agent tags to select the target Agents.
   * For AWS, use `aws_integration_id:<account-integration-uuid>`. For Azure,
   * use `azure_tenant_id:<tenant-id>` and `azure_client_id:<client-id>`.
   */
  "agentTags": Array<string>;
  /**
   * A human-readable name for the target.
   */
  "name"?: string;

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
    agentTags: {
      baseName: "agent_tags",
      type: "Array<string>",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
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
    return ExecutionPolicyTarget.attributeTypeMap;
  }

  public constructor() {}
}
