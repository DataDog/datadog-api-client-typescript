/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRuleCategory } from "./SecurityIaCCustomRuleCategory";
import { SecurityIaCCustomRuleSeverity } from "./SecurityIaCCustomRuleSeverity";
import { SecurityIaCCustomRuleStoredPlatform } from "./SecurityIaCCustomRuleStoredPlatform";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of an IaC custom rule, from its current revision.
 */
export class SecurityIaCCustomRuleAttributes {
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
   * The creation time of the rule, in milliseconds since the Unix epoch, in UTC.
   */
  "createdAt": Int64;
  /**
   * The UUID (universally unique identifier) of the user who created the rule.
   */
  "createdById": string;
  /**
   * The CWE (Common Weakness Enumeration) ID of the weakness that the rule detects, in the `CWE-<number>` format.
   * `null` when the rule has no CWE ID.
   */
  "cweId": string | null;
  /**
   * What the rule detects and why it matters, at most 10,000 bytes in UTF-8.
   * Search it with `filter[query]`.
   */
  "description": string;
  /**
   * `true` when scans run the rule.
   * `false` when the rule is a draft, which scans skip.
   * Filter with `filter[is_published]=true`.
   */
  "isPublished": boolean;
  /**
   * The creation time of the current revision, in milliseconds since the Unix epoch, in UTC.
   */
  "modifiedAt": Int64;
  /**
   * The UUID of the user who stored the current revision.
   */
  "modifiedById": string;
  /**
   * The display name of the rule, between 1 and 60 bytes in UTF-8.
   * Search it with `filter[query]`.
   */
  "name": string;
  /**
   * The IaC (Infrastructure as Code) platform of the files that the rule scans, as stored.
   * Rules created outside this API can have a platform that custom rules don't support.
   * Scans don't run these rules, and create, update, and validate requests don't accept that platform.
   * - `ansible`: Ansible playbooks.
   * - `azure_resource_manager`: Azure Resource Manager templates. Custom rules don't support it.
   * - `buildah`: Buildah files. Custom rules don't support it.
   * - `cicd`: GitHub Actions workflows.
   * - `cloudformation`: AWS CloudFormation templates.
   * - `common`: Rules that aren't specific to one platform. Custom rules don't support it.
   * - `crossplane`: Crossplane manifests. Custom rules don't support it.
   * - `docker_compose`: Docker Compose files.
   * - `dockerfile`: Dockerfiles.
   * - `google_deployment_manager`: Google Cloud Deployment Manager templates. Custom rules don't support it.
   * - `grpc`: gRPC Protocol Buffers definitions. Custom rules don't support it.
   * - `knative`: Knative manifests. Custom rules don't support it.
   * - `kubernetes`: Kubernetes manifests.
   * - `openapi`: OpenAPI definitions. Custom rules don't support it.
   * - `pulumi`: Pulumi programs. Custom rules don't support it.
   * - `serverless_fw`: Serverless Framework files. Custom rules don't support it.
   * - `terraform`: Terraform configuration files.
   */
  "platform": SecurityIaCCustomRuleStoredPlatform;
  /**
   * The cloud or service provider that the rule targets, in lowercase, for example `aws`.
   * `null` when the rule has no provider.
   * Filter with `filter[provider]=aws`.
   */
  "provider": string | null;
  /**
   * The Rego source of the rule, in plain text.
   */
  "regoQuery": string;
  /**
   * An example IaC file, in plain text, that contains the misconfiguration that the rule detects.
   * `null` when the rule has no sample file.
   */
  "sampleFile": string | null;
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
   * The number of the current revision, starting at `1`.
   */
  "version": Int64;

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
    createdAt: {
      baseName: "created_at",
      type: "number",
      required: true,
      format: "int64",
    },
    createdById: {
      baseName: "created_by_id",
      type: "string",
      required: true,
    },
    cweId: {
      baseName: "cwe_id",
      type: "string",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    isPublished: {
      baseName: "is_published",
      type: "boolean",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "number",
      required: true,
      format: "int64",
    },
    modifiedById: {
      baseName: "modified_by_id",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    platform: {
      baseName: "platform",
      type: "SecurityIaCCustomRuleStoredPlatform",
      required: true,
    },
    provider: {
      baseName: "provider",
      type: "string",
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
      required: true,
    },
    severity: {
      baseName: "severity",
      type: "SecurityIaCCustomRuleSeverity",
      required: true,
    },
    version: {
      baseName: "version",
      type: "number",
      required: true,
      format: "int64",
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
    return SecurityIaCCustomRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
