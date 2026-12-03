/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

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

export type SecurityIaCCustomRuleStoredPlatform =
  | typeof ANSIBLE
  | typeof AZURE_RESOURCE_MANAGER
  | typeof BUILDAH
  | typeof CICD
  | typeof CLOUDFORMATION
  | typeof COMMON
  | typeof CROSSPLANE
  | typeof DOCKER_COMPOSE
  | typeof DOCKERFILE
  | typeof GOOGLE_DEPLOYMENT_MANAGER
  | typeof GRPC
  | typeof KNATIVE
  | typeof KUBERNETES
  | typeof OPENAPI
  | typeof PULUMI
  | typeof SERVERLESS_FW
  | typeof TERRAFORM
  | UnparsedObject;
export const ANSIBLE = "ansible";
export const AZURE_RESOURCE_MANAGER = "azure_resource_manager";
export const BUILDAH = "buildah";
export const CICD = "cicd";
export const CLOUDFORMATION = "cloudformation";
export const COMMON = "common";
export const CROSSPLANE = "crossplane";
export const DOCKER_COMPOSE = "docker_compose";
export const DOCKERFILE = "dockerfile";
export const GOOGLE_DEPLOYMENT_MANAGER = "google_deployment_manager";
export const GRPC = "grpc";
export const KNATIVE = "knative";
export const KUBERNETES = "kubernetes";
export const OPENAPI = "openapi";
export const PULUMI = "pulumi";
export const SERVERLESS_FW = "serverless_fw";
export const TERRAFORM = "terraform";
