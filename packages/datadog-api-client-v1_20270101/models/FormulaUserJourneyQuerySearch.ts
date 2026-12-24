/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GraphQuerySearch } from "./GraphQuerySearch";
import { UserJourneySearch } from "./UserJourneySearch";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Formula User Journey Query Search.
 */

export type FormulaUserJourneyQuerySearch =
  | GraphQuerySearch
  | UserJourneySearch
  | UnparsedObject;
