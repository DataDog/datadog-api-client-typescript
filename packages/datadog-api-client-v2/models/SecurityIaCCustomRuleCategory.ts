/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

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

export type SecurityIaCCustomRuleCategory =
  | typeof ACCESS_CONTROL
  | typeof AVAILABILITY
  | typeof BACKUP
  | typeof BEST_PRACTICES
  | typeof BILL_OF_MATERIALS
  | typeof BUILD_PROCESS
  | typeof ENCRYPTION
  | typeof INSECURE_CONFIGURATIONS
  | typeof INSECURE_DEFAULTS
  | typeof LEAST_PRIVILEGE
  | typeof NETWORKING_AND_FIREWALL
  | typeof OBSERVABILITY
  | typeof RESOURCE_MANAGEMENT
  | typeof SECRET_MANAGEMENT
  | typeof STRUCTURE_AND_SEMANTICS
  | typeof SUPPLY_CHAIN
  | UnparsedObject;
export const ACCESS_CONTROL = "access_control";
export const AVAILABILITY = "availability";
export const BACKUP = "backup";
export const BEST_PRACTICES = "best_practices";
export const BILL_OF_MATERIALS = "bill_of_materials";
export const BUILD_PROCESS = "build_process";
export const ENCRYPTION = "encryption";
export const INSECURE_CONFIGURATIONS = "insecure_configurations";
export const INSECURE_DEFAULTS = "insecure_defaults";
export const LEAST_PRIVILEGE = "least_privilege";
export const NETWORKING_AND_FIREWALL = "networking_and_firewall";
export const OBSERVABILITY = "observability";
export const RESOURCE_MANAGEMENT = "resource_management";
export const SECRET_MANAGEMENT = "secret_management";
export const STRUCTURE_AND_SEMANTICS = "structure_and_semantics";
export const SUPPLY_CHAIN = "supply_chain";
