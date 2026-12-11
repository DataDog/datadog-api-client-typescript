import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

/**
 * The installation ID from the URL after installing the app on your org: github.com/organizations/{org}/settings/installations/{id}
 */
export type GithubAppUpdateGithubInstallationId =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
