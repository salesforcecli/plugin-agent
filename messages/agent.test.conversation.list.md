# summary

List the conversation-level test suites for an agent in your org.

# description

Displays the name, ID, and creation date of each conversation-level test suite for the agent. Use the ID with the "agent test conversation retrieve", "update", and "delete" commands.

Specify a published agent with --api-name, or an agent you're still building in Agentforce Builder with --project-id.

# flags.api-name.summary

API name of the published agent.

# flags.project-id.summary

ID of an agent you're building in Agentforce Builder (its AiAuthoringBundleDef ID). Specify instead of --api-name.

# examples

- List the conversation-level test suites for the agent "Order_Agent" in the org with alias "my-org":

  <%= config.bin %> <%= command.id %> --api-name Order_Agent --target-org my-org

# info.noSuites

No conversation-level test suites found for agent %s.

# error.listFailed

Failed to list the conversation-level test suites: %s
