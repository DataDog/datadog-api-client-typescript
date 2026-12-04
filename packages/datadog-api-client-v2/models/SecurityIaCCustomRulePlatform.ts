/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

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

export type SecurityIaCCustomRulePlatform =
  | typeof ANSIBLE
  | typeof CICD
  | typeof CLOUDFORMATION
  | typeof DOCKER_COMPOSE
  | typeof DOCKERFILE
  | typeof KUBERNETES
  | typeof TERRAFORM
  | UnparsedObject;
export const ANSIBLE = "ansible";
export const CICD = "cicd";
export const CLOUDFORMATION = "cloudformation";
export const DOCKER_COMPOSE = "docker_compose";
export const DOCKERFILE = "dockerfile";
export const KUBERNETES = "kubernetes";
export const TERRAFORM = "terraform";
