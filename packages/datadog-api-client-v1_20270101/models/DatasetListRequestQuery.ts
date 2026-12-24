/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetListQuery } from "./DatasetListQuery";
import { RelationalDataQuery } from "./RelationalDataQuery";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Dataset List Request Query.
 */

export type DatasetListRequestQuery =
  | DatasetListQuery
  | RelationalDataQuery
  | UnparsedObject;
