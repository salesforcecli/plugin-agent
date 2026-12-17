# summary

List the recent conversation-level test runs for an agent.

# description

Displays up to 20 of the most recent runs, newest first, across all the agent's test suites. Each row shows the run ID, suite, agent version, start and end time, who started it, its status, and the pass rates for Task Resolution and for all scorers. Use --suite-id to show the runs of one suite, and --version to show the runs of one agent version.

Specify a published agent with --api-name, or an agent you're still building in Agentforce Builder with --project-id.

# flags.api-name.summary

API name of the published agent.

# flags.version.summary

Show only the runs for this agent version, such as v3.

# flags.project-id.summary

ID of an agent you're building in Agentforce Builder. Specify instead of --api-name.

# flags.suite-id.summary

Show only the runs of this test suite.

# flags.limit.summary

Maximum number of runs to display, from 1 to 20.

# examples

- List the recent runs for the agent "Order_Agent" in the org with alias "my-org":

  <%= config.bin %> <%= command.id %> --api-name Order_Agent --target-org my-org

- List the last 5 runs of one suite:

  <%= config.bin %> <%= command.id %> --api-name Order_Agent --suite-id 1W4xx0000000001 --limit 5

# info.noRuns

No conversation-level test runs found.

# error.historyFailed

Failed to get the conversation-level test run history: %s

# error.versionRequired

Your org needs an agent version to list the run history: %s

# error.versionRequired.actions

- Specify the agent version with --version, such as --version v1.
