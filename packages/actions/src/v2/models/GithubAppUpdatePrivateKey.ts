import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

/**
 * PEM-encoded RSA private key generated from the GitHub App settings page.
 */
export type GithubAppUpdatePrivateKey =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
