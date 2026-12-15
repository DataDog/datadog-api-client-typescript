# Incident Response

`@datadog/datadog-api-client-incident-response`

## Description

Incidents and their configuration, On-Call schedules, escalation policies, routing rules and paging.

Manage incident response, as well as associated attachments, metadata, and todos. See the [Incident Management page](https://docs.datadoghq.com/service_management/incident_management/) for more information.

Configure your [Datadog On-Call](https://docs.datadoghq.com/service_management/on-call/)
directly through the Datadog API.

Trigger and manage [Datadog On-Call](https://docs.datadoghq.com/service_management/on-call/)
pages directly through the Datadog API.

**Note**: On-Call Paging endpoints use a dedicated On-Call host for each Datadog site, not your organization's custom subdomain or the `api.` domain. Send all On-Call Paging requests, including requests to create a page, to the On-Call host for your site, such as `navy.oncall.datadoghq.com` for US1. The endpoint URLs on this page show the host for the site you select.

The host only determines which Datadog site receives the request. Your access token determines which organization the request applies to.

## Navigation

- [Installation](#installation)
- [Getting Started](#getting-started)

## Installation

```sh
# NPM
npm install @datadog/datadog-api-client-core @datadog/datadog-api-client-incident-response
# Yarn
yarn add @datadog/datadog-api-client-core @datadog/datadog-api-client-incident-response
```

## Getting Started
```ts
import { createConfiguration } from "@datadog/datadog-api-client-core";
import { v2 } from "@datadog/datadog-api-client-incident-response";

const configuration = createConfiguration();
configuration.unstableOperations["v2.listIncidents"] = true;
const apiInstance = new v2.IncidentsApi(configuration);
const params = {/* parameters */};

apiInstance.listIncidents(params).then((data) => {
    console.log("API called successfully. Returned data: " + JSON.stringify(data));
}).catch((error) => {
    console.error("Error calling API: " + error);
});
```