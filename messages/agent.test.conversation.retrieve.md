# summary

Retrieve the test cases of a saved conversation-level test suite into a local test spec.

# description

Writes the suite's test cases into a conversation-level test spec YAML file, so you can store the tests in source control, edit them, and run them with the other "agent test conversation" commands. Each test case in the file includes an `id`, which the "agent test conversation update" command uses to match it to the test case in your org. Don't change or copy the `id` values.

Each test case lists the suite's scorers, with its expected values for Success Criteria (`acceptance_criteria`), Subagents Assertion (`topic_sequence_match`), and Action Assertion (`action_sequence_match`). Custom scorers, scorers whose expected values the org doesn't return, and expected response formats aren't written to the spec; the command warns about them, and they stay on the saved suite.

The org doesn't return the suite's `maxTurns`, so the spec doesn't have one; a suite created from the spec uses the org's default unless you add it.

The org doesn't return a suite's name or agent with its test cases. Specify --api-name to look them up: the spec gets the suite's name and `subjectName`, and the default file name uses the suite's name. Without --api-name, the spec's `name` is the suite ID; add `subjectName` before you run the spec.

# flags.suite-id.summary

ID of the conversation-level test suite to retrieve.

# flags.api-name.summary

API name of the published agent the suite belongs to.

# flags.api-name.description

Use it to write the suite's name and the agent's API name (`subjectName`) to the spec. The command fails if the suite isn't one of the agent's conversation-level suites.

# flags.output-file.summary

Path of the spec file to write. Default: "specs/<suite name>-conversation.yaml", or "specs/<suite ID>-conversation.yaml" without --api-name.

# flags.force-overwrite.summary

Overwrite the spec file if it already exists, without confirmation.

# examples

- Retrieve a suite of the agent "Order_Agent" into the default spec file, from the org with alias "my-org":

  <%= config.bin %> <%= command.id %> --suite-id 1W4xx0000000001 --api-name Order_Agent --target-org my-org

- Retrieve a suite into a specific file, and overwrite it if it exists:

  <%= config.bin %> <%= command.id %> --suite-id 1W4xx0000000001 --output-file specs/orderAgent-conversation.yaml --force-overwrite

# prompt.overwrite

The file %s already exists. Overwrite it?

# info.written

Wrote %s test cases to %s.

# info.addSubjectName

Add `subjectName: <agent API name>` to the spec before you run it. To have it written for you, specify --api-name.

# comment.ids

Don't change or copy the test case ids; "agent test conversation update" uses them to match test cases.

# comment.addSubjectName

Add subjectName: <agent API name> before you run this spec.

# error.suiteNotForAgent

Test suite %s isn't one of the conversation-level test suites of agent '%s'.

# error.suiteNotForAgent.actions

- To list the agent's conversation-level test suites, run "agent test conversation list --api-name <agent>".
- To retrieve the suite without its name and agent, remove --api-name.

# error.fileExists

The file %s already exists.

# error.fileExists.actions

- Specify --force-overwrite to overwrite it, or --output-file to write a different file.

# error.notOverwritten

Canceled. The file %s wasn't overwritten.
