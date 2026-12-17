import nock from "nock";
import { createConfiguration } from "../../packages/datadog-api-client-common/configuration";
import { ServerConfiguration } from "../../packages/datadog-api-client-common/servers";
import { AuthenticationApi } from "../../packages/datadog-api-client-v1/apis/AuthenticationApi";

test("identifies Claude Code in the outgoing User-Agent", async () => {
  const previous = process.env.CLAUDECODE;
  process.env.CLAUDECODE = "1";
  try {
    const host = "https://agent-identification.test";
    const request = nock(host, {
      reqheaders: { "User-Agent": /; ai-agent claude-code\)$/ },
    })
      .get("/api/v1/validate")
      .reply(200, { valid: true });
    const configuration = createConfiguration({
      baseServer: new ServerConfiguration(host, {}),
      authMethods: { apiKeyAuth: "test-key" },
    });

    await expect(new AuthenticationApi(configuration).validate()).resolves.toEqual({
      valid: true,
    });
    expect(request.isDone()).toBe(true);
  } finally {
    nock.cleanAll();
    if (previous === undefined) {
      delete process.env.CLAUDECODE;
    } else {
      process.env.CLAUDECODE = previous;
    }
  }
});
