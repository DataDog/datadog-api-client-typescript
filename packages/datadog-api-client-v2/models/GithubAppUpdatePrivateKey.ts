/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * PEM-encoded RSA private key generated from the GitHub App settings page.
 */

export type GithubAppUpdatePrivateKey =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
