/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LegacyFunnelRequest } from "./LegacyFunnelRequest";
import { UserJourneyFunnelRequest } from "./UserJourneyFunnelRequest";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Funnel Widget Definition Requests Item.
 */

export type FunnelWidgetDefinitionRequestsItem =
  | LegacyFunnelRequest
  | UserJourneyFunnelRequest
  | UnparsedObject;
