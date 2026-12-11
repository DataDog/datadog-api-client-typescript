/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The numeric ID of your GitHub App, found on the app settings page.
 */

export type GithubAppUpdateGithubAppId =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
