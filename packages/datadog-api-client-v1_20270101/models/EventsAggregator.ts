/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsAggregatorEnum } from "./EventsAggregatorEnum";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Events Aggregator.
 */

export type EventsAggregator = EventsAggregatorEnum | string | UnparsedObject;
