# summary

Update the test cases of a saved conversation-level test suite from a local test spec.

# description

Compares the test cases in the spec with the test cases in the saved suite, and applies the differences:

- A test case with an `id` that matches a saved test case updates it.
- A test case without an `id` is added to the suite.
- A saved test case whose `id` isn't in the spec is deleted from the suite.

Start from a spec that you retrieved with "agent test conversation retrieve". The command displays the changes and asks you to confirm before it applies them. Use --preview to only display the changes.

The command compares each test case's `conversationGoal`, `contextVariables`, and `connections`, and the `expected` values of the `acceptance_criteria`, `topic_sequence_match`, and `action_sequence_match` scorers. Removing one of those scorers or a context variable from a test case clears its value. The suite's scorers are set for the whole suite, so adding or removing other scorers in the spec doesn't change them; the command warns about those changes. It also doesn't change suite-level fields, such as `description`, `maxTurns`, `persona`, `evaluationMode`, and `simulation`, and warns when the spec sets them.

Added test cases get their ids from the org, but the spec isn't changed. After an update that adds test cases, run "agent test conversation retrieve" again before the next update. The spec doesn't need `subjectName`; when it has it, messages show the suite's name.

# flags.suite-id.summary

ID of the conversation-level test suite to update.

# flags.spec.summary

Path to a conversation-level test spec YAML file.

# flags.preview.summary

Display the test cases that would be added, updated, and deleted, without changing the suite.

# flags.no-prompt.summary

Don't ask for confirmation before changing the suite. Required with --json.

# examples

- Preview the changes that a spec would make to a suite in the org with alias "my-org":

  <%= config.bin %> <%= command.id %> --suite-id 1W4xx0000000001 --spec specs/orderAgent-conversation.yaml --preview --target-org my-org

- Apply the changes without confirmation; useful in continuous integration (CI):

  <%= config.bin %> <%= command.id %> --suite-id 1W4xx0000000001 --spec specs/orderAgent-conversation.yaml --no-prompt

# prompt.update

Updating conversation-level test suite %s will add %s test cases, update %s, and delete %s. Continue?

# progress.update

Applying %s test case changes

# info.preview

Updating conversation-level test suite %s would add %s test cases, update %s, and delete %s:

# info.upToDate

Conversation-level test suite %s already matches %s. Nothing to update.

# info.updated

Updated conversation-level test suite %s: added %s, updated %s, and deleted %s test cases.

# warn.changesFailed

The org rejected %s test case changes. The other changes were applied.

# warn.scorersIgnored

The suite's scorers are set for the whole suite, so these scorer changes in %s aren't made:
%s

# warn.scorersIgnored.added

- Test case %s adds %s, which the suite doesn't have.

# warn.scorersIgnored.removed

- Test case %s leaves out %s, which still runs on every test case.

# warn.deletesAll

All %s test cases in the suite will be deleted, because none of the test cases in %s has the `id` of a saved test case in suite %s. Any test cases in the spec are added as new ones. If you meant to update the saved test cases, run "agent test conversation retrieve" to get a spec with their `id` values.

# warn.suiteFieldsIgnored

These fields in %s apply when a suite is created, so this command doesn't change them on the saved suite: %s. To change them, edit the suite in Testing Center.

# info.retrieveAfterAdd

The spec doesn't have the ids of the added test cases. Before you update the suite again, run "%s" to write them to the spec; otherwise the test cases are added again.

# info.retrieveAfterAdd.dropsFields

The retrieved spec doesn't have the spec's %s, so add them back after you retrieve it.

# noResult

The org didn't report a result for this change.

# resultMismatch

The org's result at this position is for a different change, so this change isn't counted as made. Run "agent test conversation retrieve" to check the suite.

# error.unknownId

Test case %s in %s has id '%s', which isn't in suite %s. Remove the id to add it as a new test case.

# error.duplicateId

Test case %s in %s has id '%s', which an earlier test case already has. Each id can be used once; remove the id to add the test case as a new one.

# error.expectedValuesNotSupported

Your org doesn't support changing scorer expected values (%s) from the CLI yet, so the suite wasn't changed.

# error.expectedValuesNotSupported.actions

- Change the expected values in Testing Center, then run "agent test conversation retrieve" to update your spec.
- To apply your other changes, undo the expected-value changes in the spec and run the command again.

# error.rejected

The org rejected the changes, so the suite wasn't changed: %s

# error.updateFailed

Failed to update the conversation-level test suite: %s
