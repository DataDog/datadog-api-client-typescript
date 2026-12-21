/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ObservabilityPipelineAzureDataExplorerDestinationAuthAzureCli } from "./ObservabilityPipelineAzureDataExplorerDestinationAuthAzureCli";
import { ObservabilityPipelineAzureDataExplorerDestinationAuthClientCertificate } from "./ObservabilityPipelineAzureDataExplorerDestinationAuthClientCertificate";
import { ObservabilityPipelineAzureDataExplorerDestinationAuthClientSecret } from "./ObservabilityPipelineAzureDataExplorerDestinationAuthClientSecret";
import { ObservabilityPipelineAzureDataExplorerDestinationAuthManagedIdentity } from "./ObservabilityPipelineAzureDataExplorerDestinationAuthManagedIdentity";
import { ObservabilityPipelineAzureDataExplorerDestinationAuthWorkloadIdentity } from "./ObservabilityPipelineAzureDataExplorerDestinationAuthWorkloadIdentity";
import { ObservabilityPipelineAzureDataExplorerManagedIdentityClientAssertion } from "./ObservabilityPipelineAzureDataExplorerManagedIdentityClientAssertion";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Azure credential used to get Microsoft Entra ID tokens. Required when `strategy` is `entra_id`, and not allowed when `strategy` is `sql`. The `azure_credential_kind` field selects the credential type.
 */

export type ObservabilityPipelineDatabaseSourceEngineAuthCredential =
  | ObservabilityPipelineAzureDataExplorerDestinationAuthAzureCli
  | ObservabilityPipelineAzureDataExplorerDestinationAuthClientSecret
  | ObservabilityPipelineAzureDataExplorerDestinationAuthClientCertificate
  | ObservabilityPipelineAzureDataExplorerDestinationAuthManagedIdentity
  | ObservabilityPipelineAzureDataExplorerManagedIdentityClientAssertion
  | ObservabilityPipelineAzureDataExplorerDestinationAuthWorkloadIdentity
  | UnparsedObject;
