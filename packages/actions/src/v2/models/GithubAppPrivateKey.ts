import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

/**
 * PEM-encoded RSA private key generated from the GitHub App settings page.
 */
export type GithubAppPrivateKey =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
