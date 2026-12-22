# summary

Delete a conversation-level test suite from your org.

# description

Permanently deletes the test suite and its test cases. You can't undo this action. The command asks you to confirm unless you specify --no-prompt.

To keep a copy of the test cases, run "agent test conversation retrieve" first.

# flags.suite-id.summary

ID of the conversation-level test suite to delete.

# flags.no-prompt.summary

Don't ask for confirmation. Required with --json.

# examples

- Delete a suite from the org with alias "my-org", after confirming:

  <%= config.bin %> <%= command.id %> --suite-id 1W4xx0000000001 --target-org my-org

- Delete a suite without confirmation; useful in continuous integration (CI):

  <%= config.bin %> <%= command.id %> --suite-id 1W4xx0000000001 --no-prompt

# prompt.delete

Permanently delete conversation-level test suite %s? You can't undo this action.

# info.deleted

Deleted conversation-level test suite %s.

# error.deleteFailed

Failed to delete the conversation-level test suite: %s
