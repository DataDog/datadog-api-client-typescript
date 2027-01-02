/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Your [Okta API token](https://developer.okta.com/docs/guides/create-an-api-token/main/). Note: don't provide the `SSWS ` prefix.
 */

export type OktaAPITokenUpdateApiToken =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
