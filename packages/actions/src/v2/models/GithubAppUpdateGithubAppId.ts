import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

/**
 * The numeric ID of your GitHub App, found on the app settings page.
 */
export type GithubAppUpdateGithubAppId =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
