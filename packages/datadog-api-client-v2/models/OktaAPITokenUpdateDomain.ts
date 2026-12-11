/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionConnectionAWSSecretsManagerReference } from "./ActionConnectionAWSSecretsManagerReference";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * [Locate the domain](https://developer.okta.com/docs/guides/find-your-domain/main/) associated with your Okta organization (e.g., `example.okta.com`)
 */

export type OktaAPITokenUpdateDomain =
  | string
  | ActionConnectionAWSSecretsManagerReference
  | UnparsedObject;
