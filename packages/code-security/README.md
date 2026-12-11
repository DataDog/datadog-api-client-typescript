# Code Security

`@datadog/datadog-api-client-code-security`

## Description

Static analysis rulesets and analysis server.

Manage the configuration of Code Security, such as custom IaC (Infrastructure as Code) rules written in Rego.
See [Code Security](https://docs.datadoghq.com/security/code_security/) for more information.

API for static analysis

## Navigation

- [Installation](#installation)
- [Getting Started](#getting-started)

## Installation

```sh
# NPM
npm install @datadog/datadog-api-client-core @datadog/datadog-api-client-code-security
# Yarn
yarn add @datadog/datadog-api-client-core @datadog/datadog-api-client-code-security
```

## Getting Started
```ts
import { createConfiguration } from "@datadog/datadog-api-client-core";
import { v2 } from "@datadog/datadog-api-client-code-security";

const configuration = createConfiguration();
configuration.unstableOperations["v2.listSecurityIaCCustomRules"] = true;
const apiInstance = new v2.CodeSecurityApi(configuration);
const params = {/* parameters */};

apiInstance.listSecurityIaCCustomRules(params).then((data) => {
    console.log("API called successfully. Returned data: " + JSON.stringify(data));
}).catch((error) => {
    console.error("Error calling API: " + error);
});
```