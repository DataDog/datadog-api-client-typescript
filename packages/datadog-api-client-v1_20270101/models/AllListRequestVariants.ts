/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CompositeStreamRequest } from "./CompositeStreamRequest";
import { DatasetListRequest } from "./DatasetListRequest";
import { InfrastructureListRequest } from "./InfrastructureListRequest";
import { ListStreamRequest } from "./ListStreamRequest";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Request type union that contains the union of all possible List Stream Widget request types
 * This includes both ListStreamRequest, which contains many request types all sharing the same shape,
 * as well as other List Request variants that don't have the same shape
 */

export type AllListRequestVariants =
  | ListStreamRequest
  | CompositeStreamRequest
  | DatasetListRequest
  | InfrastructureListRequest
  | UnparsedObject;
