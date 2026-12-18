/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsCreateExternalHoldoutV2RequestAttributes } from "./ExperimentsCreateExternalHoldoutV2RequestAttributes";
import { ExperimentsCreateManagedHoldoutV2RequestAttributes } from "./ExperimentsCreateManagedHoldoutV2RequestAttributes";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating a holdout. `uses_datadog_feature_flags` defaults to `true` when omitted.
 */

export type ExperimentsCreateHoldoutV2RequestDataAttributes =
  | ExperimentsCreateManagedHoldoutV2RequestAttributes
  | ExperimentsCreateExternalHoldoutV2RequestAttributes
  | UnparsedObject;
