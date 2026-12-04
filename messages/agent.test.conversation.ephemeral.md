# summary

Run conversation-level agent tests from a local test spec without saving a test suite in your org.

# description

A conversation-level test spec is a YAML file with `testScope: CONVERSATION_LEVEL`. Each test case has a `conversationGoal`, which describes what a simulated user tries to do in a multi-turn conversation with the agent, and the scorers that grade the conversation.

This command validates the spec locally, runs the test cases against the agent in your org, and waits for the results. Nothing is saved in your org, so you can quickly try new test cases or agent changes.

Specify the agent in the spec in one of these ways:

- `subjectName`: the API name of a published agent. The latest version is used unless you also specify `subjectVersion`.
- `project`: the `projectId` and `projectVersionId` of an agent you're still building in Agentforce Builder.

A run can have up to 10 test cases, or more if your org has a higher limit, and up to 30 turns per conversation (`maxTurns`). The command checks the spec's structure before calling your org. A scorer, persona, or limit that the command doesn't recognize produces a warning, and your org makes the final check.

# flags.spec.summary

Path to a conversation-level test spec YAML file.

# flags.spec.description

Scorers you can use when running without saving: `task_resolution` (Task Resolution, the default), `acceptance_criteria` (Success Criteria), `topic_sequence_match` (Subagents Assertion), and `action_sequence_match` (Action Assertion). Each scorer except `task_resolution` needs an `expected` value. Personas: `DEFAULT`, `FRUSTRATED`, `DISTRACTED_DAD` (Distracted), and `ACCENT`. You can also use the Testing Center names for a scorer or persona: `success_criteria`, `subagents_assertion`, `action_assertion`, and `DISTRACTED`.

# examples

- Run the tests in a spec against an agent in the org with alias "my-org":

  <%= config.bin %> <%= command.id %> --spec specs/orderAgent-conversation.yaml --target-org my-org

- Run the tests and write JUnit results into the "test-results" directory; useful in continuous integration (CI):

  <%= config.bin %> <%= command.id %> --spec specs/orderAgent-conversation.yaml --target-org my-org --result-format junit --output-dir test-results

# progress.run

Running conversation-level test "%s" (%s test cases) without saving

# error.specFileNotFound

Spec file not found: %s

# error.specNotConversationLevel

The spec %s isn't a conversation-level test spec.

# error.specNotConversationLevel.actions

- Add `testScope: CONVERSATION_LEVEL` to the spec.
- To run a turn-level test spec without saving it, use the "agent test run-eval" command. To save it and run it, use "agent test create" and "agent test run".

# error.invalidSpec

The spec %s isn't valid: %s

# error.agentVersionNotFound

Version '%s' of agent '%s' not found. Set `subjectVersion` to a BotVersion API name such as v1, or remove it to use the latest version.
