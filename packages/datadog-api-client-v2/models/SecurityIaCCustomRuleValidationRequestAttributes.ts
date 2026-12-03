/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRulePlatform } from "./SecurityIaCCustomRulePlatform";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The rule to validate.
 */
export class SecurityIaCCustomRuleValidationRequestAttributes {
  /**
   * The IaC (Infrastructure as Code) platform of the files that the rule scans.
   * - `ansible`: Ansible playbooks.
   * - `cicd`: GitHub Actions workflows.
   * - `cloudformation`: AWS CloudFormation templates.
   * - `docker_compose`: Docker Compose files.
   * - `dockerfile`: Dockerfiles.
   * - `kubernetes`: Kubernetes manifests.
   * - `terraform`: Terraform configuration files.
   *
   * List operations filter on it with `filter[platform]=terraform`.
   */
  "platform": SecurityIaCCustomRulePlatform;
  /**
   * The Rego source of the rule, in plain text, at most 75,000 bytes in UTF-8.
   */
  "regoQuery": string;
  /**
   * An IaC file to run the rule on, in plain text, at most 75,000 bytes in UTF-8. Omit it to only compile the rule.
   */
  "sampleFile"?: string;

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
    platform: {
      baseName: "platform",
      type: "SecurityIaCCustomRulePlatform",
      required: true,
    },
    regoQuery: {
      baseName: "rego_query",
      type: "string",
      required: true,
    },
    sampleFile: {
      baseName: "sample_file",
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
    return SecurityIaCCustomRuleValidationRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
