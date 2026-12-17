# error.agentNotFound

Agent '%s' not found. Check the agent's API name with the "agent list" command, or specify a draft agent with --project-id.

# error.agentVersionNotFound

Version '%s' of agent '%s' not found. Specify a BotVersion API name such as v1, or remove --version to use all versions.

# error.agentLookupFailed

Failed to look up the agent: %s

# error.suiteNotFound

Conversation-level test suite %s not found.

# error.suiteNotFound.actions

- Check the ID. To list an agent's conversation-level test suites and their IDs, run "agent test conversation list".

# error.suiteNotConversationLevel

Test suite %s isn't a conversation-level test suite.

# error.suiteNotConversationLevel.actions

- To list an agent's conversation-level test suites, run "agent test conversation list".
- To work with a turn-level test suite, use the "agent test" commands instead.

# error.getSuiteFailed

Failed to get the conversation-level test suite: %s

# error.notSupported

Your org doesn't support this conversation-level test suite command yet: %s

# error.promptWithJson

Specify --no-prompt to change the suite with --json. The command can't ask for confirmation when it returns JSON.

# error.aborted

Canceled. The test suite wasn't changed.
