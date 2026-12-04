/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRuleCategory } from "./SecurityIaCCustomRuleCategory";
import { SecurityIaCCustomRulePlatform } from "./SecurityIaCCustomRulePlatform";
import { SecurityIaCCustomRuleSeverity } from "./SecurityIaCCustomRuleSeverity";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The attributes of the IaC custom rule to create.
 */
export class SecurityIaCCustomRuleCreateAttributes {
  /**
   * The category of the misconfiguration that the rule detects.
   * - `access_control`: Access to resources.
   * - `availability`: Resilience and uptime of resources.
   * - `backup`: Backups, snapshots, and versioning.
   * - `best_practices`: General configuration practices.
   * - `bill_of_materials`: Inventory of the components that the configuration declares.
   * - `build_process`: Build and image instructions.
   * - `encryption`: Encryption of data at rest and in transit.
   * - `insecure_configurations`: Settings that weaken security.
   * - `insecure_defaults`: Default values that weaken security.
   * - `least_privilege`: Permissions broader than the resource needs.
   * - `networking_and_firewall`: Network exposure and firewall rules.
   * - `observability`: Logging, monitoring, and auditing.
   * - `resource_management`: Resource limits and quotas.
   * - `secret_management`: Secrets and credentials in the configuration.
   * - `structure_and_semantics`: Syntax and structure of the configuration.
   * - `supply_chain`: Origin and integrity of dependencies and images.
   */
  "category": SecurityIaCCustomRuleCategory;
  /**
   * The CWE (Common Weakness Enumeration) ID of the weakness that the rule detects, in the `CWE-<number>` format.
   */
  "cweId"?: string;
  /**
   * What the rule detects and why it matters, at most 10,000 bytes in UTF-8. Defaults to an empty string.
   */
  "description"?: string;
  /**
   * The display name of the rule, between 1 and 60 bytes in UTF-8.
   */
  "name": string;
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
   * The cloud or service provider that the rule targets, at most 64 bytes in UTF-8, for example `aws`. The API stores it in lowercase.
   */
  "provider"?: string;
  /**
   * The Rego source of the rule, in plain text, at most 75,000 bytes in UTF-8.
   * The rule runs only if it declares `package datadog`.
   * Check it with `POST /api/v2/security/code_security/iac_custom_rules/validate` first.
   */
  "regoQuery": string;
  /**
   * An example IaC file, in plain text, that contains the misconfiguration that the rule detects, at most 75,000 bytes in UTF-8.
   */
  "sampleFile"?: string;
  /**
   * The severity of the findings that the rule reports.
   * - `critical`: The highest severity.
   * - `high`: The second highest severity.
   * - `medium`: The middle severity.
   * - `low`: The second lowest severity.
   * - `info`: The lowest severity, for informational findings.
   */
  "severity": SecurityIaCCustomRuleSeverity;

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
    category: {
      baseName: "category",
      type: "SecurityIaCCustomRuleCategory",
      required: true,
    },
    cweId: {
      baseName: "cwe_id",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    platform: {
      baseName: "platform",
      type: "SecurityIaCCustomRulePlatform",
      required: true,
    },
    provider: {
      baseName: "provider",
      type: "string",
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
    severity: {
      baseName: "severity",
      type: "SecurityIaCCustomRuleSeverity",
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
    return SecurityIaCCustomRuleCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
