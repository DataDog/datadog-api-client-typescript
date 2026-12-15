/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentResponderDataResponse } from "./IncidentResponderDataResponse";
import { IncidentResponseData } from "./IncidentResponseData";
import { IncidentUserData } from "./IncidentUserData";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A resource related to an incident postmortem.
 */

export type IncidentPostmortemIncludedItem =
  | IncidentUserData
  | IncidentResponderDataResponse
  | IncidentResponseData
  | UnparsedObject;
