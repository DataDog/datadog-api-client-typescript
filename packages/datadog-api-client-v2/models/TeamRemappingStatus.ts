/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Current lifecycle status of a team remapping. Internal pending remappings are never exposed.
 */

export type TeamRemappingStatus = typeof ACTIVE | typeof ENDED | UnparsedObject;
export const ACTIVE = "active";
export const ENDED = "ended";
