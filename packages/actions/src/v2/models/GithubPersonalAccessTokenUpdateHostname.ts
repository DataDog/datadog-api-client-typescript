import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

/**
 * Override for GitHub Enterprise Server (leave blank for github.com).
 */
export type GithubPersonalAccessTokenUpdateHostname =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
