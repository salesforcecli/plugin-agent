# plugin-agent

[![NPM](https://img.shields.io/npm/v/@salesforce/plugin-agent.svg?label=@salesforce/plugin-agent)](https://www.npmjs.com/package/@salesforce/plugin-agent) [![Downloads/week](https://img.shields.io/npm/dw/@salesforce/plugin-agent.svg)](https://npmjs.org/package/@salesforce/plugin-agent) [![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](https://opensource.org/license/apache-2-0)

## Install

```bash
sf plugins install @salesforce/plugin-agent@x.y.z
```

## Contributing

If you're interested in contributing, take a look at the [CONTRIBUTING](CONTRIBUTING.md) guide.

### Build

To build the plugin locally, make sure to have yarn installed and run the following commands:

```bash
# Clone the repository
git clone git@github.com:salesforcecli/plugin-agent

# Install the dependencies and compile
yarn && yarn build
```

To use your plugin, run using the local `./bin/dev.js` or `./bin/dev.cmd` file.

```bash
# Run using local run file.
./bin/dev.js agent
```

There should be no differences when running via the Salesforce CLI or using the local run file. However, it can be useful to link the plugin to do some additional testing or run your commands from anywhere on your machine.

```bash
# Link your plugin to the sf cli
sf plugins link .
# To verify
sf plugins
```

## Commands

<!-- commands -->

- [`sf agent activate`](#sf-agent-activate)
- [`sf agent adl create`](#sf-agent-adl-create)
- [`sf agent adl delete`](#sf-agent-adl-delete)
- [`sf agent adl file add`](#sf-agent-adl-file-add)
- [`sf agent adl file delete`](#sf-agent-adl-file-delete)
- [`sf agent adl file list`](#sf-agent-adl-file-list)
- [`sf agent adl get`](#sf-agent-adl-get)
- [`sf agent adl list`](#sf-agent-adl-list)
- [`sf agent adl status`](#sf-agent-adl-status)
- [`sf agent adl update`](#sf-agent-adl-update)
- [`sf agent adl upload`](#sf-agent-adl-upload)
- [`sf agent create`](#sf-agent-create)
- [`sf agent deactivate`](#sf-agent-deactivate)
- [`sf agent express-context create`](#sf-agent-express-context-create)
- [`sf agent express-context delete`](#sf-agent-express-context-delete)
- [`sf agent express-context files`](#sf-agent-express-context-files)
- [`sf agent express-context get`](#sf-agent-express-context-get)
- [`sf agent express-context list`](#sf-agent-express-context-list)
- [`sf agent express-context status`](#sf-agent-express-context-status)
- [`sf agent express-context upload`](#sf-agent-express-context-upload)
- [`sf agent generate agent-spec`](#sf-agent-generate-agent-spec)
- [`sf agent generate authoring-bundle`](#sf-agent-generate-authoring-bundle)
- [`sf agent generate template`](#sf-agent-generate-template)
- [`sf agent generate test-spec`](#sf-agent-generate-test-spec)
- [`sf agent mcp asset afscript`](#sf-agent-mcp-asset-afscript)
- [`sf agent mcp asset list`](#sf-agent-mcp-asset-list)
- [`sf agent mcp asset replace`](#sf-agent-mcp-asset-replace)
- [`sf agent mcp create`](#sf-agent-mcp-create)
- [`sf agent mcp delete`](#sf-agent-mcp-delete)
- [`sf agent mcp fetch`](#sf-agent-mcp-fetch)
- [`sf agent mcp get`](#sf-agent-mcp-get)
- [`sf agent mcp list`](#sf-agent-mcp-list)
- [`sf agent mcp update`](#sf-agent-mcp-update)
- [`sf agent preview`](#sf-agent-preview)
- [`sf agent preview end`](#sf-agent-preview-end)
- [`sf agent preview send`](#sf-agent-preview-send)
- [`sf agent preview sessions`](#sf-agent-preview-sessions)
- [`sf agent preview start`](#sf-agent-preview-start)
- [`sf agent publish authoring-bundle`](#sf-agent-publish-authoring-bundle)
- [`sf agent test conversation delete`](#sf-agent-test-conversation-delete)
- [`sf agent test conversation ephemeral`](#sf-agent-test-conversation-ephemeral)
- [`sf agent test conversation history`](#sf-agent-test-conversation-history)
- [`sf agent test conversation list`](#sf-agent-test-conversation-list)
- [`sf agent test conversation retrieve`](#sf-agent-test-conversation-retrieve)
- [`sf agent test conversation update`](#sf-agent-test-conversation-update)
- [`sf agent test create`](#sf-agent-test-create)
- [`sf agent test list`](#sf-agent-test-list)
- [`sf agent test results`](#sf-agent-test-results)
- [`sf agent test resume`](#sf-agent-test-resume)
- [`sf agent test run`](#sf-agent-test-run)
- [`sf agent test run-eval`](#sf-agent-test-run-eval)
- [`sf agent trace delete`](#sf-agent-trace-delete)
- [`sf agent trace list`](#sf-agent-trace-list)
- [`sf agent trace read`](#sf-agent-trace-read)
- [`sf agent validate authoring-bundle`](#sf-agent-validate-authoring-bundle)

## `sf agent activate`

Activate an agent in an org.

```
USAGE
  $ sf agent activate -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>] [--version
    <value>]

FLAGS
  -n, --api-name=<value>     API name of the agent to activate; if not specified, the command provides a list that you
                             choose from.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --version=<value>      Version number of the agent to activate; if not specified, the command provides a list that
                             you choose from.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Activate an agent in an org.

  Activating an agent makes it immediately available to your users. A published agent must be active before you can
  preview it with the "agent preview" CLI command or VS Code. Agents can have multiple versions; only one version can be
  active at a time.

  If you run the command without the --api-name or --version flags, the command provides a list of agent API names and
  versions for you to choose from. Use the flags to specify the exact agent and version without being prompted. If you
  use the --json flag and not --version, then the latest agent version is automatically activated.

  The value of the --version flag is always a number, corresponding to the "vX" part of the "BotVersion" metadata in
  your project. For example, if you have a force-app/main/default/bots/My_Agent/v4.botVersion-meta.xml file in your
  project, then you activate this version with the "--version 4" flag.

EXAMPLES
  Activate an agent in your default target org by being prompted for both its API name and version:

    $ sf agent activate

  Activate version 2 of an agent with API name Resort_Manager in the org with alias "my-org":

    $ sf agent activate --api-name Resort_Manager --version 2 --target-org my-org
```

_See code: [src/commands/agent/activate.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/activate.ts)_

## `sf agent adl create`

Create an Agentforce Data Library.

```
USAGE
  $ sf agent adl create -o <value> -n <value> --developer-name <value> --source-type sfdrive|knowledge|retriever
    [--json] [--flags-dir <value>] [--api-version <value>] [--description <value>] [--index-mode basic|enhanced]
    [--retriever-id <value>] [--primary-index-field1 <value>] [--primary-index-field2 <value>] [--content-fields
    <value>] [--data-category-ids <value>] [--data-category-names <value>] [-w <value>]

FLAGS
  -n, --name=<value>                  (required) Display name for the data library (max 80 characters).
  -o, --target-org=<value>            (required) Username or alias of the target org. Not required if the `target-org`
                                      configuration variable is already set.
  -w, --wait=<value>                  Wait N minutes for indexing to complete (KNOWLEDGE libraries). SFDRIVE libraries
                                      require upload before indexing; RETRIEVER libraries are ready immediately.
      --api-version=<value>           Override the api version used for api requests made by this command
      --content-fields=<value>        Comma-separated list of content fields for KNOWLEDGE libraries (optional, mutable
                                      after creation).
      --data-category-ids=<value>     Comma-separated list of data category selection IDs for KNOWLEDGE libraries.
                                      Mutually exclusive with --data-category-names (provide one or the other, not
                                      both).
      --data-category-names=<value>   Comma-separated list of data category names in qualified format (e.g.,
                                      "Group_API_Name.Category"). Mutually exclusive with --data-category-ids (provide
                                      one or the other, not both).
      --description=<value>           Description of the data library (max 255 characters).
      --developer-name=<value>        (required) API name for the data library (max 80 characters, alphanumeric and
                                      underscores only, must start with a letter).
      --index-mode=<option>           Index mode for SFDRIVE libraries: basic or enhanced.
                                      <options: basic|enhanced>
      --primary-index-field1=<value>  Primary index field 1 for KNOWLEDGE libraries (required, immutable after
                                      creation).
      --primary-index-field2=<value>  Primary index field 2 for KNOWLEDGE libraries (required, immutable after
                                      creation).
      --retriever-id=<value>          ID of an active Custom Retriever (required for RETRIEVER source type; retriever
                                      must be active).
      --source-type=<option>          (required) Type of grounding source: sfdrive (file upload), knowledge (Salesforce
                                      Knowledge articles), or retriever (existing active Custom Retriever).
                                      <options: sfdrive|knowledge|retriever>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create an Agentforce Data Library.

  Creates a new data library in the target org. The --source-type flag determines the type of library: SFDRIVE (file
  upload), KNOWLEDGE (Salesforce Knowledge articles), or RETRIEVER (existing active Custom Retriever).

  For SFDRIVE libraries, creation provisions the full Data Cloud pipeline (DLO → DMO → SearchIndex → Retriever). Upload
  files with `sf agent adl upload` after creation.

EXAMPLES
  Create an SFDRIVE library:

    $ sf agent adl create --target-org myOrg --name "My Docs" --developer-name My_Docs --source-type sfdrive

  Create a KNOWLEDGE library with index fields:

    $ sf agent adl create --target-org myOrg --name "KB Library" --developer-name KB_Library --source-type knowledge \
      --primary-index-field1 Title --primary-index-field2 Summary

  Create a RETRIEVER library:

    $ sf agent adl create --target-org myOrg --name "Existing Retriever" --developer-name Existing_Retriever \
      --source-type retriever --retriever-id 0ppXX0000000001
```

_See code: [src/commands/agent/adl/create.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/create.ts)_

## `sf agent adl delete`

Delete an Agentforce Data Library.

```
USAGE
  $ sf agent adl delete -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -i, --library-id=<value>   (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete an Agentforce Data Library.

  Permanently deletes a data library and all associated files and indexing data.

EXAMPLES
  Delete a data library:

    $ sf agent adl delete --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

_See code: [src/commands/agent/adl/delete.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/delete.ts)_

## `sf agent adl file add`

Add files to an existing Agentforce Data Library.

```
USAGE
  $ sf agent adl file add -o <value> -i <value> -f <value>... [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -f, --path=<value>...      (required) Path to file(s) to add. Specify multiple times for batch upload.
  -i, --library-id=<value>   (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Add files to an existing Agentforce Data Library.

  Adds one or more files to an existing SFDRIVE data library and triggers SearchIndex re-hydration. This is the day-2
  operation for adding files to an already-provisioned library.

  Adds files to an existing READY library. Unlike `sf agent adl upload`, this does NOT create new downstream Data Cloud
  assets — it appends files to the existing SearchIndex and triggers re-indexing.

  Constraints: at least 1 file required, no duplicate file names in a batch, maximum 1000 files per library.

EXAMPLES
  Add a file to an existing library:

    $ sf agent adl file add -i 1JDSG000007IbWX4A0 --path ./docs/new-guide.pdf --target-org myOrg

  Add multiple files:

    $ sf agent adl file add -i 1JDSG000007IbWX4A0 --path ./docs/guide.pdf --path ./docs/faq.txt --target-org myOrg
```

_See code: [src/commands/agent/adl/file/add.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/file/add.ts)_

## `sf agent adl file delete`

Delete a file from an Agentforce Data Library.

```
USAGE
  $ sf agent adl file delete -o <value> -i <value> --file-id <value> [--json] [--flags-dir <value>] [--api-version
  <value>]

FLAGS
  -i, --library-id=<value>   (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --file-id=<value>      (required) ID of the file to delete (AiGroundingFileRef record ID).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete a file from an Agentforce Data Library.

  Permanently removes a file from an SFDRIVE data library and triggers re-indexing of the search index.

EXAMPLES
  Delete a file from a data library:

    $ sf agent adl file delete --library-id 1JDSG000007IbWX4A0 --file-id a1B2C3D4E5F6G7H8I9 --target-org myOrg
```

_See code: [src/commands/agent/adl/file/delete.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/file/delete.ts)_

## `sf agent adl file list`

List files in an Agentforce Data Library.

```
USAGE
  $ sf agent adl file list -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [--page-size
    <value>] [--offset <value>] [--status uploaded|indexing|indexed|index_failed|deleting|delete_failed]

FLAGS
  -i, --library-id=<value>   (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --offset=<value>       Number of files to skip before returning results (for pagination).
      --page-size=<value>    [default: 50] Number of files to return per page (1-200, default 50).
      --status=<option>      Filter files by indexing status.
                             <options: uploaded|indexing|indexed|index_failed|deleting|delete_failed>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List files in an Agentforce Data Library.

  Returns the list of files in an SFDRIVE library including file name, size, and creation date.

EXAMPLES
  List files in a data library:

    $ sf agent adl file list --library-id 1JDSG000007IbWX4A0 --target-org myOrg

  List files and output as JSON:

    $ sf agent adl file list --library-id 1JDSG000007IbWX4A0 --target-org myOrg --json
```

_See code: [src/commands/agent/adl/file/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/file/list.ts)_

## `sf agent adl get`

Get details of an Agentforce Data Library.

```
USAGE
  $ sf agent adl get -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -i, --library-id=<value>   (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Get details of an Agentforce Data Library.

  Returns the full detail of a data library including its grounding source configuration, status, and retriever ID.

EXAMPLES
  Get details of a data library:

    $ sf agent adl get --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

_See code: [src/commands/agent/adl/get.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/get.ts)_

## `sf agent adl list`

List Agentforce Data Libraries in an org.

```
USAGE
  $ sf agent adl list -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [--source-type
    sfdrive|knowledge|retriever]

FLAGS
  -o, --target-org=<value>    (required) Username or alias of the target org. Not required if the `target-org`
                              configuration variable is already set.
      --api-version=<value>   Override the api version used for api requests made by this command
      --source-type=<option>  Filter by source type: sfdrive, knowledge, or retriever.
                              <options: sfdrive|knowledge|retriever>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List Agentforce Data Libraries in an org.

  Returns all data libraries in the target org, including their source type, status, and library ID.

EXAMPLES
  List all data libraries in the default target org:

    $ sf agent adl list --target-org myOrg

  List data libraries and output as JSON:

    $ sf agent adl list --target-org myOrg --json
```

_See code: [src/commands/agent/adl/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/list.ts)_

## `sf agent adl status`

Get indexing status of an Agentforce Data Library.

```
USAGE
  $ sf agent adl status -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--include-artifacts]

FLAGS
  -i, --library-id=<value>   (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --include-artifacts    Resolve DC asset artifacts (DataStream, DLO, DMO, SearchIndex, Retriever) with entity IDs
                             and names on each stage. Slower — requires additional queries.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Get indexing status of an Agentforce Data Library.

  Returns the current indexing status including stage details (DATA_STREAM, DATA_LAKE_OBJECT, DATA_MODEL_OBJECT,
  SEARCH_INDEX, RETRIEVER) and any errors.

EXAMPLES
  Get status of a data library:

    $ sf agent adl status --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

_See code: [src/commands/agent/adl/status.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/status.ts)_

## `sf agent adl update`

Update an Agentforce Data Library.

```
USAGE
  $ sf agent adl update -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>]
    [--description <value>] [--content-fields <value>] [--restrict-to-public-articles] [--data-category-rule]
    [--retriever-id <value>]

FLAGS
  -i, --library-id=<value>                (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -n, --name=<value>                      New display name for the data library (max 80 characters).
  -o, --target-org=<value>                (required) Username or alias of the target org. Not required if the
                                          `target-org` configuration variable is already set.
      --api-version=<value>               Override the api version used for api requests made by this command
      --content-fields=<value>            Comma-separated list of content fields for KNOWLEDGE libraries (triggers
                                          re-indexing).
      --[no-]data-category-rule           Enable or disable data category filtering for KNOWLEDGE libraries. Use
                                          --no-data-category-rule to disable.
      --description=<value>               New description for the data library (max 255 characters).
      --[no-]restrict-to-public-articles  Restrict to public Knowledge articles only (KNOWLEDGE libraries, triggers
                                          re-indexing).
      --retriever-id=<value>              Swap the retriever for a RETRIEVER library (must be an active Custom Retriever
                                          ID).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update an Agentforce Data Library.

  Updates the label, description, or other mutable properties of an existing data library.

EXAMPLES
  Update the label of a data library:

    $ sf agent adl update --library-id 1JDSG000007IbWX4A0 --name "New Name" --target-org myOrg

  Update the description:

    $ sf agent adl update --library-id 1JDSG000007IbWX4A0 --description "Updated description" --target-org myOrg

  Update Knowledge library content fields (triggers re-indexing):

    $ sf agent adl update --library-id 1JDSG000007IbWX4A0 --content-fields "Answer**c,Summary**c" --target-org myOrg

  Restrict Knowledge library to public articles:

    $ sf agent adl update --library-id 1JDSG000007IbWX4A0 --restrict-to-public-articles --target-org myOrg
```

_See code: [src/commands/agent/adl/update.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/update.ts)_

## `sf agent adl upload`

Upload a file to an SFDRIVE Agentforce Data Library.

```
USAGE
  $ sf agent adl upload -o <value> -i <value> -f <value>... [--json] [--flags-dir <value>] [--api-version <value>] [-w
    <value>]

FLAGS
  -f, --file=<value>...      (required) Path to the file to upload.
  -i, --library-id=<value>   (required) Agentforce Data Library ID (18-char Salesforce ID with prefix 1JD).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -w, --wait=<value>         Number of minutes to wait for indexing to complete. If not specified, returns after
                             triggering indexing.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Upload a file to an SFDRIVE Agentforce Data Library.

  Performs the multi-step upload workflow: checks upload readiness, obtains a pre-signed S3 URL, uploads the file,
  triggers indexing, and optionally polls until the library is ready (retrieverId is populated).

  Upload triggers the full Data Cloud provisioning pipeline, creating all downstream assets (DLO, DMO, SearchIndex,
  Retriever). Use `sf agent adl status` to monitor progress. For adding files to an already-provisioned library, use `sf
  agent adl file add` instead.

  This command only works with SFDRIVE libraries. KNOWLEDGE libraries index automatically after creation, and RETRIEVER
  libraries require no file upload.

EXAMPLES
  Upload a file and wait for indexing to complete:

    $ sf agent adl upload --library-id 1JDSG000007IbWX4A0 --file ./docs/guide.pdf --target-org myOrg --wait 10

  Upload a file without waiting:

    $ sf agent adl upload --library-id 1JDSG000007IbWX4A0 --file ./docs/guide.pdf --target-org myOrg
```

_See code: [src/commands/agent/adl/upload.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/adl/upload.ts)_

## `sf agent create`

Create an agent in your org using a local agent spec file.

```
USAGE
  $ sf agent create -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [--name <value>] [--api-name
    <value>] [--spec <value>] [--preview]

FLAGS
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-name=<value>     API name of the new agent; if not specified, the API name is derived from the agent name
                             (label); the API name must not exist in the org.
      --api-version=<value>  Override the api version used for api requests made by this command
      --name=<value>         Name (label) of the new agent.
      --preview              Preview the agent without saving it in your org.
      --spec=<value>         Path to an agent spec file.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create an agent in your org using a local agent spec file.

  NOTE: This command creates an agent that doesn't use Agent Script as its blueprint. We generally don't recommend you
  use this workflow to create an agent. Rather, use the "agent generate|validate|publish authoring-bundle" commands to
  author agents that use the Agent Script language. See "Author an Agent"
  (https://developer.salesforce.com/docs/einstein/genai/guide/agent-dx-nga-author-agent.html) for details.

  To run this command, you must have an agent spec file, which is a YAML file that define the agent properties and
  contains a list of AI-generated topics. Topics define the range of jobs the agent can handle. Use the "agent generate
  agent-spec" CLI command to generate an agent spec file. Then specify the file to this command using the --spec flag,
  along with the name (label) of the new agent with the --name flag. If you don't specify any of the required flags, the
  command prompts you.

  When this command completes, your org contains the new agent, which you can then edit and customize in the Agent
  Builder UI. The new agent's topics are the same as the ones listed in the agent spec file. The agent might also have
  some AI-generated actions, or you can add them. This command also retrieves all the metadata files associated with the
  new agent to your local Salesforce DX project.

  Use the --preview flag to review what the agent looks like without actually saving it in your org. When previewing,
  the command creates a JSON file in the current directory with all the agent details. The name of the JSON file is the
  agent's API name and a timestamp.

  To open the new agent in your org's Agent Builder UI, run this command: "sf org open agent --api-name <api-name>".

EXAMPLES
  Create an agent by being prompted for the required information, such as the agent spec file and agent name, and then
  create it in your default org:

    $ sf agent create

  Create an agent by specifying the agent name, API name, and spec file with flags; use the org with alias "my-org";
  the command fails if the API name is already being used in your org:

    $ sf agent create --name "Resort Manager" --api-name Resort_Manager --spec specs/resortManagerAgent.yaml \
      --target-org my-org

  Preview the creation of an agent named "Resort Manager" and use your default org:

    $ sf agent create --name "Resort Manager" --spec specs/resortManagerAgent.yaml --preview
```

_See code: [src/commands/agent/create.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/create.ts)_

## `sf agent deactivate`

Deactivate an agent in an org.

```
USAGE
  $ sf agent deactivate -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>]

FLAGS
  -n, --api-name=<value>     API name of the agent to deactivate; if not specified, the command provides a list that you
                             choose from.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Deactivate an agent in an org.

  Deactivating an agent makes it unavailable to your users. To make changes to an agent, such as adding or removing
  topics or actions, you must deactivate it. You can't preview an agent with the "agent preview" CLI command or VS Code
  if it's deactivated.

  If you run the command without the --api-name flag, the command provides a list of agent API names for you to choose
  from. Use the flag to specify the exact agent without being prompted.

EXAMPLES
  Deactivate an agent in your default target org by being prompted:

    $ sf agent deactivate

  Deactivate the agent Resort_Manager in the org with alias "my_org":

    $ sf agent deactivate --api-name Resort_Manager --target-org my-org
```

_See code: [src/commands/agent/deactivate.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/deactivate.ts)_

## `sf agent express-context create`

Create an Agentforce Express Context library from files and add its retriever action to a subagent of a local authoring bundle.

```
USAGE
  $ sf agent express-context create -o <value> -f <value>... [--json] [--flags-dir <value>] [--api-version <value>] [-b <value>]
    [-s <value>] [--action-label <value>] [--action-description <value>]

FLAGS
  -b, --authoring-bundle=<value>    API name of the local authoring bundle (draft Agent Script agent) to add the
                                    retriever action to. If omitted, you're prompted to pick one.
  -f, --file=<value>...             (required) Path to a file to upload into the new library. Repeat the flag to upload
                                    multiple files (maximum 50, 100 MB each).
  -o, --target-org=<value>          (required) Username or alias of the target org. Not required if the `target-org`
                                    configuration variable is already set.
  -s, --subagent=<value>            Developer name of the subagent that gets the retriever action; the library is named
                                    after its display name. If omitted, you're prompted to pick one.
      --action-description=<value>  Description of the retriever action; the planner uses it to decide when to call the
                                    action. Also used as the library description.
      --action-label=<value>        Label of the retriever action added to the subagent.
      --api-version=<value>         Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create an Agentforce Express Context library from files and add its retriever action to a subagent of a local
  authoring bundle.

  Creates an Express Context (AEC) library for one subagent of a local authoring bundle (a draft Agent Script agent that
  hasn't been published), uploads the files you specify, waits for them to be indexed, and then adds a retriever action
  for the library to the subagent in the bundle's .agent file.

  You're prompted for the authoring bundle, the subagent, and the label and description of the retriever action before
  anything is created in the org. The library is named after the subagent's display name followed by "Express" (for
  example, "Acura Vehicles Express"). The platform creates the library's retriever and a global retriever action; the
  local action added to the subagent uses that global retriever action as its source.

  Indexing status is checked every 2 seconds for up to 10 minutes. If only some files are indexed, or indexing times
  out, you can continue with the indexed files, retry once, or abort. If any step fails after the library is created,
  you're asked to confirm deletion of the library and its retriever action so no half-made library is left behind. With
  --json, there are no prompts: all of --authoring-bundle, --subagent, --action-label, and --action-description are
  required, and any failure or partial indexing aborts and cleans up.

  The authoring bundle is only edited locally. Validate, preview, or publish it separately.

EXAMPLES
  Create a library for a subagent, prompting for the authoring bundle, subagent, and action details:

    $ sf agent express-context create --file ./docs/fact-sheet.pdf --file ./docs/owners-manual.pdf --target-org \
      myOrg

  Do the same without prompts:

    $ sf agent express-context create --file ./docs/fact-sheet.pdf --authoring-bundle My_Agent --subagent \
      acura_vehicles --action-label "Acura Management Action" --action-description "Answers questions about Acura \
      models, pricing, and specifications." --target-org myOrg
```

_See code: [src/commands/agent/express-context/create.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/express-context/create.ts)_

## `sf agent express-context delete`

Delete an Agentforce Express Context library.

```
USAGE
  $ sf agent express-context delete -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]
  [--no-prompt]

FLAGS
  -i, --library-id=<value>   (required) Express Context library ID (18-char Salesforce ID with prefix 1JD) or developer
                             name (including the hash suffix).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --no-prompt            Skip the confirmation prompt.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete an Agentforce Express Context library.

  Permanently deletes an Express Context library, its indexed files, and the org-level retriever action
  (GenAiFunctionDefinition) that was generated for it. This cannot be undone. You are prompted to confirm unless you
  pass --no-prompt.

EXAMPLES
  Delete a library (with confirmation prompt):

    $ sf agent express-context delete --library-id 1JDSG000007IbWX4A0 --target-org myOrg

  Delete without prompting (for scripts and CI):

    $ sf agent express-context delete --library-id 1JDSG000007IbWX4A0 --no-prompt --target-org myOrg
```

_See code: [src/commands/agent/express-context/delete.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/express-context/delete.ts)_

## `sf agent express-context files`

List the files indexed into an Agentforce Express Context library.

```
USAGE
  $ sf agent express-context files -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [--page-size
    <value>] [--offset <value>]

FLAGS
  -i, --library-id=<value>   (required) Express Context library ID (18-char Salesforce ID with prefix 1JD) or developer
                             name (including the hash suffix).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --offset=<value>       Number of files to skip before returning results (for pagination).
      --page-size=<value>    [default: 50] Number of files to return per page (1-200, default 50).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the files indexed into an Agentforce Express Context library.

  Returns file metadata only — name, ID, size, and indexing status. The Express Context Connect API has no file-download
  endpoint; raw file bytes are not retrievable through the CLI.

EXAMPLES
  List files in a library:

    $ sf agent express-context files --library-id 1JDSG000007IbWX4A0 --target-org myOrg

  List the second page of 50 files:

    $ sf agent express-context files --library-id 1JDSG000007IbWX4A0 --offset 50 --target-org myOrg
```

_See code: [src/commands/agent/express-context/files.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/express-context/files.ts)_

## `sf agent express-context get`

Get details for a single Agentforce Express Context library.

```
USAGE
  $ sf agent express-context get -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -i, --library-id=<value>   (required) Express Context library ID (18-char Salesforce ID with prefix 1JD) or developer
                             name (including the hash suffix).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Get details for a single Agentforce Express Context library.

  Returns the full metadata for one Express Context library, including its retriever and retriever-action wiring.

EXAMPLES
  Get a library by ID:

    $ sf agent express-context get --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

_See code: [src/commands/agent/express-context/get.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/express-context/get.ts)_

## `sf agent express-context list`

List the Agentforce Express Context libraries in an org.

```
USAGE
  $ sf agent express-context list -o <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the Agentforce Express Context libraries in an org.

  Agentforce Express Context (AEC) libraries are lightweight, realtime retrieval libraries that bypass the Data Cloud
  pipeline used by Agentforce Data Libraries. This command lists every AEC library in the target org with its ID,
  developer name, and indexing status.

EXAMPLES
  List all Express Context libraries in your default org:

    $ sf agent express-context list --target-org myOrg
```

_See code: [src/commands/agent/express-context/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/express-context/list.ts)_

## `sf agent express-context status`

Show the indexing status of an Agentforce Express Context library.

```
USAGE
  $ sf agent express-context status -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -i, --library-id=<value>   (required) Express Context library ID (18-char Salesforce ID with prefix 1JD) or developer
                             name (including the hash suffix).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Show the indexing status of an Agentforce Express Context library.

  Returns richer indexing detail than the file list — the overall status, the retriever and retriever-action wiring,
  per-run indexed/failed file counts, and the last indexed timestamp.

EXAMPLES
  Check indexing status for a library:

    $ sf agent express-context status --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

_See code: [src/commands/agent/express-context/status.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/express-context/status.ts)_

## `sf agent express-context upload`

Upload one or more files to an existing Agentforce Express Context library and wait for them to be indexed.

```
USAGE
  $ sf agent express-context upload -o <value> -i <value> -f <value>... [--json] [--flags-dir <value>] [--api-version
  <value>]

FLAGS
  -f, --file=<value>...      (required) Path to a file to upload. Repeat the flag to upload multiple files.
  -i, --library-id=<value>   (required) Express Context library ID (18-char Salesforce ID with prefix 1JD) or developer
                             name (including the hash suffix).
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Upload one or more files to an existing Agentforce Express Context library and wait for them to be indexed.

  Requests a pre-signed upload URL for each file, uploads the bytes, and registers the files so the Express Context
  service indexes them. Then checks indexing status every 2 seconds for up to 10 minutes.

  If only some files are indexed, or indexing times out, you can continue with the indexed files, retry once, or abort.
  If the upload fails or you abort, you're asked to confirm deletion of the files this command uploaded; the library
  itself is never deleted. With --json, there are no prompts and any failure or partial indexing aborts and deletes this
  run's files.

  To create a new library and add it to an authoring bundle, use "sf agent express-context create" instead.

  Maximum 50 files per run and 100 MB per file.

EXAMPLES
  Upload a single file:

    $ sf agent express-context upload --library-id 1JDSG000007IbWX4A0 --file ./docs/faq.pdf --target-org myOrg

  Upload multiple files:

    $ sf agent express-context upload --library-id 1JDSG000007IbWX4A0 --file ./a.pdf --file ./b.pdf --target-org \
      myOrg
```

_See code: [src/commands/agent/express-context/upload.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/express-context/upload.ts)_

## `sf agent generate agent-spec`

Generate an agent spec, which is a YAML file that captures what an agent can do.

```
USAGE
  $ sf agent generate agent-spec -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [--type customer|internal]
    [--role <value>] [--company-name <value>] [--company-description <value>] [--company-website <value>] [--max-topics
    <value>] [--agent-user <value>] [--enrich-logs true|false] [--tone formal|casual|neutral] [--spec <value>]
    [--output-file <value>] [--full-interview] [--grounding-context <value> --prompt-template <value>]
    [--force-overwrite]

FLAGS
  -o, --target-org=<value>           (required) Username or alias of the target org. Not required if the `target-org`
                                     configuration variable is already set.
      --agent-user=<value>           Username of a user in your org to assign to your agent; determines what your agent
                                     can access and do.
      --api-version=<value>          Override the api version used for api requests made by this command
      --company-description=<value>  Description of your company.
      --company-name=<value>         Name of your company.
      --company-website=<value>      Website URL of your company.
      --enrich-logs=<option>         Adds agent conversation data to event logs so you can view all agent session
                                     activity in one place.
                                     <options: true|false>
      --force-overwrite              Don't prompt the user to confirm that an existing spec file will be overwritten.
      --full-interview               Prompt for both required and optional flags.
      --grounding-context=<value>    Context information and personalization that's added to your prompts when using a
                                     custom prompt template.
      --max-topics=<value>           Maximum number of topics to generate in the agent spec; default is 5.
      --output-file=<value>          [default: specs/agentSpec.yaml] Path for the generated YAML agent spec file; can be
                                     an absolute or relative path.
      --prompt-template=<value>      API name of a customized prompt template to use instead of the default prompt
                                     template.
      --role=<value>                 Role of the agent.
      --spec=<value>                 Agent spec file, in YAML format, to use as input to the command.
      --tone=<option>                Conversational style of the agent, such as how it expresses your brand personality
                                     in its messages through word choice, punctuation, and sentence structure.
                                     <options: formal|casual|neutral>
      --type=<option>                Type of agent to create. Internal types are copilots used internally by your
                                     company and customer types are the agents you create for your customers.
                                     <options: customer|internal>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an agent spec, which is a YAML file that captures what an agent can do.

  An agent spec is a YAML-formatted file that contains basic information about the agent, such as its role, company
  description, and an AI-generated list of topics based on this information. Topics define the range of jobs your agent
  can handle.

  Use flags, such as --role and --company-description, to provide details about your company and the role that the agent
  plays in your company. If you prefer, you can also be prompted for the basic information; use --full-interview to be
  prompted for all required and optional properties. Upon command execution, the large language model (LLM) associated
  with your org uses the provided information to generate a list of topics for the agent. Because the LLM uses the
  company and role information to generate the topics, we recommend that you provide accurate, complete, and specific
  details so the LLM generates the best and most relevant topics. Once generated, you can edit the spec file; for
  example, you can remove topics that don't apply or change a topic's description.

  You can also iterate the spec generation process by using the --spec flag to pass an existing agent spec file to this
  command, and then using the --role, --company-description, etc, flags to refine your agent properties. Iteratively
  improving the description of your agent allows the LLM to generate progressively better topics.

  You can also specify other agent properties, such as a custom prompt template, how to ground the prompt template to
  add context to the agent's prompts, the tone of the prompts, and the username of a user in the org to assign to the
  agent.

  When your agent spec is ready, generate an authoring bundle from it by passing the spec file to the --spec flag of the
  "agent generate authoring-bundle" CLI command. An authoring bundle is a metadata type that contains an Agent Script
  file, which is the blueprint for an agent. (While not recommended, you can also use the agent spec file to immediately
  create an agent with the "agent create" command. We don't recommend this workflow because these types of agents don't
  use Agent Script, and are thus less flexible and more difficult to maintain.)

EXAMPLES
  Generate an agent spec in the default location and use flags to specify the agent properties, such as its role and
  your company details; use your default org:

    $ sf agent generate agent-spec --type customer --role "Field customer complaints and manage employee schedules." \
      --company-name "Coral Cloud Resorts" --company-description "Provide customers with exceptional destination \
      activities, unforgettable experiences, and reservation services."

  Generate an agent spec by being prompted for the required agent properties and generate a maxiumum of 5 topics;
  write the generated file to the "specs/resortManagerSpec.yaml" file and use the org with alias "my-org":

    $ sf agent generate agent-spec --max-topics 5 --output-file specs/resortManagerAgent.yaml --target-org my-org

  Be prompted for all required and optional agent properties; use your default org:

    $ sf agent generate agent-spec --full-interview

  Specify an existing agent spec file called "specs/resortManagerAgent.yaml", and then overwrite it with a new version
  that contains newly AI-generated topics based on the updated role information passed in with the --role flag:

    $ sf agent generate agent-spec --spec specs/resortManagerAgent.yaml --output-file specs/resortManagerAgent.yaml \
      --role "Field customer complaints, manage employee schedules, and ensure all resort operations are running \
      smoothly"

  Specify that the conversational tone of the agent is formal and to attach the "resortmanager@myorg.com" username to
  it; be prompted for the required properties and use your default org:

    $ sf agent generate agent-spec --tone formal --agent-user resortmanager@myorg.com
```

_See code: [src/commands/agent/generate/agent-spec.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/generate/agent-spec.ts)_

## `sf agent generate authoring-bundle`

Generate an authoring bundle from an existing agent spec YAML file.

```
USAGE
  $ sf agent generate authoring-bundle -o <value> [--json] [--flags-dir <value>] [--api-name <value>] [--api-version <value>] [-f
    <value>] [--no-spec] [-d <value>] [-n <value>] [--force-overwrite]

FLAGS
  -d, --output-dir=<value>   Directory where the authoring bundle files are generated.
  -f, --spec=<value>         Path to the agent spec YAML file. If you don't specify the flag, the command provides a
                             list that you can choose from. Use the --no-spec flag to skip using an agent spec entirely.
  -n, --name=<value>         Name (label) of the authoring bundle; if not specified, you're prompted for the name.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-name=<value>     API name of the new authoring bundle; if not specified, the API name is derived from the
                             authoring bundle name (label); the API name can't exist in the org.
      --api-version=<value>  Override the api version used for api requests made by this command
      --force-overwrite      Overwrite the existing authoring bundle if one with the same API name already exists
                             locally.
      --no-spec              Skip prompting for an agent spec and use the default Agent Script boilerplate in the
                             generated authoring bundle.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an authoring bundle from an existing agent spec YAML file.

  Authoring bundles are metadata components that contain an agent's Agent Script file. The Agent Script file is the
  agent's blueprint; it fully describes what the agent can do using the Agent Script language.

  Use this command to generate a new authoring bundle based on an agent spec YAML file, which you create with the "agent
  generate agent-spec" command. The agent spec YAML file is a high-level description of the agent; it describes its
  essence rather than exactly what it can do. The resulting Agent Script file is customized to reflect what's in the
  agent spec file. You can also create an authoring bundle without an agent spec file by specifying the "--no-spec"
  flag; in this case, the resulting Agent Script file is just the default boilerplate.

  The metadata type for authoring bundles is aiAuthoringBundle, which consist of a standard
  "<bundle-api-name>.bundle-meta.xml" metadata file and the Agent Script file (with extension ".agent"). When you run
  this command, the new authoring bundle is generated in the force-app/main/default/aiAuthoringBundles/<bundle-api-name>
  directory. Use the --output-dir flag to generate them elsewhere.

  After you generate the initial authoring bundle, code the Agent Script file so your agent behaves exactly as you want.
  The Agent Script file generated by this command is just a first draft of your agent! Interactively test the agent by
  conversing with it using the "agent preview" command. Then publish the agent to your org with the "agent publish
  authoring-bundle" command.

  This command requires an org because it uses it to access an LLM for generating the Agent Script file.

EXAMPLES
  Generate an authoring bundle by being prompted for all required values, such as the agent spec YAML file, the bundle
  name, and the API name; use your default org:

    $ sf agent generate authoring-bundle

  Generate an authoring bundle without using an agent spec file; give the bundle the label "My Authoring Bundle" and
  use your default org:

    $ sf agent generate authoring-bundle --no-spec --name "My Authoring Bundle"

  Generate an authoring bundle from the "specs/agentSpec.yaml" agent spec YAML file and give it the label "My
  Authoring Bundle"; use your default org:

    $ sf agent generate authoring-bundle --spec specs/agentSpec.yaml --name "My Authoring Bundle"

  Similar to previous example, but generate the authoring bundle files in the "other-package-dir/main/default" package
  directory; use the org with alias "my-dev-org":

    $ sf agent generate authoring-bundle --spec specs/agentSpec.yaml --name "My Authoring Bundle" --output-dir \
      other-package-dir/main/default --target-org my-dev-org
```

_See code: [src/commands/agent/generate/authoring-bundle.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/generate/authoring-bundle.ts)_

## `sf agent generate template`

Generate an agent template from an existing agent in your DX project so you can then package the template in a second-generation managed package.

```
USAGE
  $ sf agent generate template -s <value> --agent-version <value> -f <value> [--json] [--flags-dir <value>] [--api-version
    <value>] [-r <value>]

FLAGS
  -f, --agent-file=<value>     (required) Path to an agent (Bot) metadata file.
  -r, --output-dir=<value>     Directory where the generated BotTemplate and GenAiPlannerBundle files are saved.
  -s, --source-org=<value>     (required) Username or alias of the namespaced scratch org that contains the agent which
                               this template is based on.
      --agent-version=<value>  (required) Version of the agent (BotVersion).
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an agent template from an existing agent in your DX project so you can then package the template in a
  second-generation managed package.

  WARNING: This command doesn't work for agents that were created from an Agent Script file. In other words, you can't
  currently package an agent template for agents that use Agent Script.

  At a high-level, agents are defined by the Bot, BotVersion, and GenAiPlannerBundle metadata types. The
  GenAiPlannerBundle type in turn defines the agent's topics and actions. This command uses the metadata files for these
  three types, located in your local DX project, to generate a BotTemplate metadata file for a specific agent (Bot). You
  then use the BotTemplate metadata file, along with the GenAiPlannerBundle metadata file that references the
  BotTemplate, to package the template in a managed package that you can share between orgs or on AppExchange.

  Use the --agent-file flag to specify the relative or full pathname of the Bot metadata file, such as
  force-app/main/default/bots/My_Awesome_Agent/My_Awesome_Agent.bot-meta.xml. A single Bot can have multiple
  BotVersions, so use the --agent-version flag to specify the version. The corresponding BotVersion metadata file must
  exist locally. For example, if you specify "--agent-version 4", then the file
  force-app/main/default/bots/My_Awesome_Agent/v4.botVersion-meta.xml must exist.

  The new BotTemplate metadata file is generated in the "botTemplates" directory in the output directory specified with
  the --output-dir flag, and has the name <Agent_API_name>\_v<Version>\_Template.botTemplate-meta.xml, such as
  my-package/botTemplates/My_Awesome_Agent_v4_Template.botTemplate-meta.xml. The command displays the full pathname of
  the generated files when it completes.

  See "Develop and Package Agent Templates Using Scratch Orgs"
  (https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/dev2gp_package_agent_templates.htm) for
  details about the complete process, which includes using a scratch org to create and test the agent, retrieving the
  agent metadata to your DX project, running this command to create the agent template, and then packaging the template.

EXAMPLES
  Generate an agent template from the My_Awesome_Agent Bot metadata file in your DX project and save the BotTemplate
  and GenAiPlannerBundle to the specified directory; use version 1 of the agent. The agent that the template is based
  on is in the org with alias "my-scratch-org":

    $ sf agent generate template --agent-file \
      force-app/main/default/bots/My_Awesome_Agent/My_Awesome_Agent.bot-meta.xml --agent-version 1 --output-dir \
      my-package --source-org my-scratch-org
```

_See code: [src/commands/agent/generate/template.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/generate/template.ts)_

## `sf agent generate test-spec`

Generate an agent test spec, which is a YAML file that lists the test cases for testing a specific agent.

```
USAGE
  $ sf agent generate test-spec [--flags-dir <value>] [-d <value>] [--force-overwrite] [-f <value>] [--test-runner
    agentforce-studio|testing-center]

FLAGS
  -d, --from-definition=<value>  Filepath to an AiEvaluationDefinition or AiTestingDefinition metadata XML file in your
                                 DX project that you want to convert to a test spec YAML file.
  -f, --output-file=<value>      Name of the generated test spec YAML file. Default value is
                                 "specs/<AGENT_API_NAME>-testSpec.yaml" (legacy) or
                                 "specs/<AGENT_API_NAME>-ngtTestSpec.yaml" (Agentforce Studio).
      --force-overwrite          Don't prompt for confirmation when overwriting an existing test spec YAML file.
      --test-runner=<option>     Explicitly specify which test runner to use (agentforce-studio or testing-center).
                                 <options: agentforce-studio|testing-center>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.

DESCRIPTION
  Generate an agent test spec, which is a YAML file that lists the test cases for testing a specific agent.

  The first step when using Salesforce CLI to create an agent test in your org is to use this interactive command to
  generate a local YAML-formatted test spec file. The test spec YAML file contains information about the agent being
  tested, such as its API name, and then one or more test cases. This command uses the metadata components in your DX
  project when prompting for information, such as the agent API name; it doesn't look in your org.

  To generate a specific agent test case, this command prompts you for this information; when possible, the command
  provides a list of options for you to choose from:

  - Utterance: Natural language statement, question, or command used to test the agent.
  - Expected topic: API name of the topic you expect the agent to use when responding to the utterance.
  - Expected actions: One or more API names of the expection actions the agent takes.
  - Expected outcome: Natural language description of the outcome you expect.
  - (Optional) Custom evaluation: Test an agent's response for specific strings or numbers.
  - (Optional) Conversation history: Boilerplate for additional context you can add to the test in the form of a
  conversation history.

  You can manually add contextVariables to test cases in the generated YAML file to inject contextual data (such as
  CaseId or RoutableId) into agent sessions. This is useful for testing agent behavior with different contextual
  information.

  When your test spec is ready, you then run the "agent test create" command to actually create the test in your org and
  synchronize the metadata with your DX project. The metadata type for an agent test is `AiEvaluationDefinition` (legacy
  testing-center) or `AiTestingDefinition` (Agentforce Studio / NGT), selected via --test-runner.

  If you have an existing AiEvaluationDefinition or AiTestingDefinition metadata XML file in your DX project, you can
  generate its equivalent YAML test spec file with the --from-definition flag. The runner is inferred from the file
  extension; pass --test-runner to override.

EXAMPLES
  Generate an agent test spec YAML file interactively:

    $ sf agent generate test-spec

  Generate an Agentforce Studio (NGT) test spec YAML file interactively:

    $ sf agent generate test-spec --test-runner agentforce-studio

  Generate an agent test spec YAML file and specify a name for the new file; if the file exists, overwrite it without
  confirmation:

    $ sf agent generate test-spec --output-file specs/Resort_Manager-new-version-testSpec.yaml --force-overwrite

  Generate an agent test spec YAML file from an existing AiEvaluationDefinition metadata XML file in your DX project:

    $ sf agent generate test-spec --from-definition \
      force-app/main/default/aiEvaluationDefinitions/Resort_Manager_Tests.aiEvaluationDefinition-meta.xml

  Generate an Agentforce Studio (NGT) test spec YAML file from an existing AiTestingDefinition metadata XML file:

    $ sf agent generate test-spec --from-definition \
      force-app/main/default/aiTestingDefinitions/Returns_Checkout_Tests.aiTestingDefinition-meta.xml

FLAG DESCRIPTIONS
  --test-runner=agentforce-studio|testing-center

    Explicitly specify which test runner to use (agentforce-studio or testing-center).

    By default, the command automatically detects which test runner to use based on the test definition metadata type in
    your org. Use this flag to explicitly specify the runner type. 'agentforce-studio' uses AiTestingDefinition
    metadata. 'testing-center' uses AiEvaluationDefinition metadata.
```

_See code: [src/commands/agent/generate/test-spec.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/generate/test-spec.ts)_

## `sf agent mcp asset afscript`

Print or add the Agent Script action blocks and reasoning actions for MCP tools of a server.

```
USAGE
  $ sf agent mcp asset afscript -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [-t <value>...]
    [--asset-id <value>...] [--authoring-bundle <value> --subagent <value>...]

FLAGS
  -i, --mcp-server-id=<value>     (required) The ID of the MCP server that owns the tools.
  -o, --target-org=<value>        (required) Username or alias of the target org. Not required if the `target-org`
                                  configuration variable is already set.
  -t, --tool=<value>...           Name of a tool on the server, with or without the `McpTool__` prefix. Repeat the flag
                                  for more tools.
      --api-version=<value>       Override the api version used for api requests made by this command
      --asset-id=<value>...       Asset ID (1XO...) of a tool on the server. Repeat the flag for more tools.
      --authoring-bundle=<value>  API name of a local authoring bundle to update instead of printing the blocks.
                                  Requires --subagent.
      --subagent=<value>...       Name of a subagent (or the start agent) in the authoring bundle to add the tools to.
                                  Repeat the flag for more subagents. Requires --authoring-bundle.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Print or add the Agent Script action blocks and reasoning actions for MCP tools of a server.

  Prints the same Agent Script blocks that Agentforce Builder writes when you add the tool to an agent: one action block
  for the subagent actions section and one reasoning action for the reasoning actions section, for each tool. The blocks
  are indented for a subagent: action blocks at 8 spaces (under `actions:`) and reasoning actions at 12 spaces (under
  `reasoning:` > `actions:`). Paste them as printed. With --json, the blocks are returned without indentation.

  Select tools by name with --tool (with or without the `McpTool__` prefix) or by asset ID with --asset-id. You must use
  at least one of the two flags. Each tool must be allowlisted (active) on the MCP server; run "agent mcp asset replace"
  to allowlist a tool. The output follows the order of the flags: all --tool values first, then all --asset-id values.
  Duplicates are sent once.

  To add the blocks to a local authoring bundle instead of printing them, use --authoring-bundle with one or more
  --subagent flags. The command adds each action block under the subagent's `actions:` and each reasoning action under
  its `reasoning:` > `actions:`, and creates a missing section. It skips an action that the subagent already has, so you
  can run it again safely. It does not compile the bundle; run "agent validate authoring-bundle" after it. Run the
  command from a Salesforce DX project.

  The API call also assigns the MCP runtime permissions that Agentforce Builder assigns, so it is not read-only.

EXAMPLES
  Print the Agent Script for one tool of an MCP server:

    $ sf agent mcp asset afscript --target-org myOrg --mcp-server-id 0XSxx0000000001 --tool hello_world

  Print the Agent Script for two tools:

    $ sf agent mcp asset afscript --target-org myOrg --mcp-server-id 0XSxx0000000001 --tool hello_world --tool add

  Select a tool by its asset ID and output as JSON:

    $ sf agent mcp asset afscript --target-org myOrg --mcp-server-id 0XSxx0000000001 --asset-id 1XOxx0000000001 \
      --json

  Add two tools to the "order_status" and "returns" subagents of the "My_Agent" authoring bundle:

    $ sf agent mcp asset afscript --target-org myOrg --mcp-server-id 0XSxx0000000001 --tool hello_world --tool add \
      --authoring-bundle My_Agent --subagent order_status --subagent returns
```

_See code: [src/commands/agent/mcp/asset/afscript.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/asset/afscript.ts)_

## `sf agent mcp asset list`

List the assets (tools, prompts, and resources) for an MCP server in the catalog.

```
USAGE
  $ sf agent mcp asset list -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -i, --mcp-server-id=<value>  (required) The ID of the MCP server whose assets you want to list.
  -o, --target-org=<value>     (required) Username or alias of the target org. Not required if the `target-org`
                               configuration variable is already set.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the assets (tools, prompts, and resources) for an MCP server in the catalog.

  Returns the assets discovered for the specified MCP server, including each asset's kind (MCP_TOOL, MCP_PROMPT, or
  MCP_RESOURCE), whether it is active, and whether it is available as an agent action.

EXAMPLES
  List the assets for an MCP server in the default target org:

    $ sf agent mcp asset list --target-org myOrg --mcp-server-id 0XSxx0000000001

  List the assets for an MCP server and output as JSON:

    $ sf agent mcp asset list --target-org myOrg --mcp-server-id 0XSxx0000000001 --json
```

_See code: [src/commands/agent/mcp/asset/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/asset/list.ts)_

## `sf agent mcp asset replace`

Replace the asset set of an MCP server in the API Catalog.

```
USAGE
  $ sf agent mcp asset replace -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [--assets <value>
    | --assets-file <value>]

FLAGS
  -i, --mcp-server-id=<value>  (required) ID of the MCP server whose assets you want to replace.
  -o, --target-org=<value>     (required) Username or alias of the target org. Not required if the `target-org`
                               configuration variable is already set.
      --api-version=<value>    Override the api version used for api requests made by this command
      --assets=<value>         The desired asset allowlist as a JSON string (or "-" to read from stdin). Mutually
                               exclusive with --assets-file.
      --assets-file=<value>    Path to a JSON file containing the desired asset allowlist. Mutually exclusive with
                               --assets.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Replace the asset set of an MCP server in the API Catalog.

  Replaces the full set of assets (tools, prompts, resources) for an MCP server with the asset items you supply. Provide
  the assets either inline with `--assets` (a JSON string, or `-` to read from stdin) or from a file with
  `--assets-file`. The JSON must be either an array of asset items or an object of the form `{ "assets": [...] }`. Each
  asset item may include `id`, `name`, `label`, `description`, `active`, and `kind`. This is a full replacement:
  existing assets not present in the supplied set are removed, so provide the complete desired asset set (read the
  current set first with `agent mcp asset list` or `agent mcp fetch`).

EXAMPLES
  Replace the assets inline with a JSON string:

    $ sf agent mcp asset replace --mcp-server-id 0XSxx0000000001 --assets \
      '{"assets":[{"name":"McpTool__add","active":true}]}' --target-org myOrg

  Replace the assets from a JSON file:

    $ sf agent mcp asset replace --mcp-server-id 0XSxx0000000001 --assets-file ./assets.json --target-org myOrg

  Pipe the assets from stdin:
  cat assets.json | sf agent mcp asset replace --mcp-server-id 0XSxx0000000001 --assets - --target-org myOrg
```

_See code: [src/commands/agent/mcp/asset/replace.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/asset/replace.ts)_

## `sf agent mcp create`

Create an MCP server in the API Catalog.

```
USAGE
  $ sf agent mcp create -o <value> -n <value> --server-url <value> [--json] [--flags-dir <value>] [--api-version
    <value>] [--label <value>] [--description <value>] [--auth-type OAUTH|NO_AUTH] [--identity-provider <value>]
    [--client-id <value>] [--client-secret <value>] [--scope <value>]

FLAGS
  -n, --name=<value>               (required) Unique name of the MCP server.
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
      --api-version=<value>        Override the api version used for api requests made by this command
      --auth-type=<option>         [default: NO_AUTH] Authorization type to use when connecting to the MCP server.
                                   <options: OAUTH|NO_AUTH>
      --client-id=<value>          OAuth client ID. Required when auth-type is OAUTH.
      --client-secret=<value>      OAuth client secret. Required when auth-type is OAUTH. Pass "-" to read it from stdin
                                   (piped) and keep it out of shell history.
      --description=<value>        Description of the MCP server.
      --identity-provider=<value>  Identity provider to use for OAuth authorization. Required when auth-type is OAUTH.
      --label=<value>              Human-readable label for the MCP server.
      --scope=<value>              OAuth scope to request. Required when auth-type is OAUTH.
      --server-url=<value>         (required) URL of the external MCP server.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create an MCP server in the API Catalog.

  Registers an external Model Context Protocol (MCP) server with the API Catalog and discovers its assets (tools,
  prompts, and resources). Provide the server URL and, when the server requires it, OAuth authorization details. When
  the authorization type is OAUTH you must supply the identity provider, client ID, client secret, and scope.

EXAMPLES
  Create an MCP server with no authentication:

    $ sf agent mcp create --name myServer --server-url https://mcp.example.com --target-org myOrg

  Create an MCP server that uses OAuth authentication, piping the client secret from stdin to keep it out of shell history:
  cat secret.txt | sf agent mcp create --name myServer --server-url https://mcp.example.com --auth-type OAUTH --identity-provider myIdp --client-id abc123 --client-secret - --scope "read write" --target-org myOrg
```

_See code: [src/commands/agent/mcp/create.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/create.ts)_

## `sf agent mcp delete`

Delete an MCP server from the API Catalog.

```
USAGE
  $ sf agent mcp delete -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [--no-prompt]

FLAGS
  -i, --mcp-server-id=<value>  (required) ID of the MCP server to delete.
  -o, --target-org=<value>     (required) Username or alias of the target org. Not required if the `target-org`
                               configuration variable is already set.
      --api-version=<value>    Override the api version used for api requests made by this command
      --no-prompt              Skip the confirmation prompt and delete the MCP server immediately.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete an MCP server from the API Catalog.

  Permanently removes an MCP (Model Context Protocol) server registration from the API Catalog, identified by its ID. By
  default you are prompted to confirm the deletion; pass --no-prompt to skip the confirmation (for example in scripts
  and CI).

EXAMPLES
  Delete an MCP server, confirming interactively:

    $ sf agent mcp delete --mcp-server-id 0XSxx0000000001 --target-org myOrg

  Delete an MCP server without a confirmation prompt:

    $ sf agent mcp delete --mcp-server-id 0XSxx0000000001 --target-org myOrg --no-prompt
```

_See code: [src/commands/agent/mcp/delete.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/delete.ts)_

## `sf agent mcp fetch`

Fetch the live assets (tools, prompts, resources) advertised by an MCP server.

```
USAGE
  $ sf agent mcp fetch -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -i, --mcp-server-id=<value>  (required) ID of the MCP server to fetch assets from.
  -o, --target-org=<value>     (required) Username or alias of the target org. Not required if the `target-org`
                               configuration variable is already set.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Fetch the live assets (tools, prompts, resources) advertised by an MCP server.

  Performs a live fetch against the configured MCP server identified by its ID, returning the assets (MCP tools,
  prompts, and resources) it currently advertises along with their status and activation state. Use this to refresh the
  view of what an MCP server exposes before activating its assets as agent actions.

EXAMPLES
  Fetch the assets advertised by an MCP server in the default target org:

    $ sf agent mcp fetch --target-org myOrg --mcp-server-id 0XSxx0000000001

  Fetch MCP server assets and output as JSON:

    $ sf agent mcp fetch --target-org myOrg --mcp-server-id 0XSxx0000000001 --json
```

_See code: [src/commands/agent/mcp/fetch.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/fetch.ts)_

## `sf agent mcp get`

Get a single MCP server registered in the API Catalog.

```
USAGE
  $ sf agent mcp get -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -i, --mcp-server-id=<value>  (required) The identifier of the MCP server to retrieve.
  -o, --target-org=<value>     (required) Username or alias of the target org. Not required if the `target-org`
                               configuration variable is already set.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Get a single MCP server registered in the API Catalog.

  Retrieves the details of an MCP (Model Context Protocol) server by its identifier, including its name, label, type,
  status, and server URL.

EXAMPLES
  Get an MCP server by id in the default target org:

    $ sf agent mcp get --target-org myOrg --mcp-server-id 0Mx000000000001

  Get an MCP server and output as JSON:

    $ sf agent mcp get --target-org myOrg --mcp-server-id 0Mx000000000001 --json
```

_See code: [src/commands/agent/mcp/get.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/get.ts)_

## `sf agent mcp list`

List the MCP servers registered in the API Catalog.

```
USAGE
  $ sf agent mcp list -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [--label <value>] [--type
    EXTERNAL] [--status ACTIVE|DISCONNECTED]

FLAGS
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --label=<value>        Filter the MCP servers by label.
      --status=<option>      Filter the MCP servers by connection status. Only ACTIVE and DISCONNECTED are supported as
                             filters.
                             <options: ACTIVE|DISCONNECTED>
      --type=<option>        Filter the MCP servers by type.
                             <options: EXTERNAL>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the MCP servers registered in the API Catalog.

  Returns the Model Context Protocol (MCP) servers registered in the API Catalog, optionally filtered by label, type, or
  status. Use this to discover which MCP servers are available and inspect their server URLs and current status.

EXAMPLES
  List all MCP servers in the default target org:

    $ sf agent mcp list --target-org myOrg

  List external MCP servers filtered by status and output as JSON:

    $ sf agent mcp list --target-org myOrg --type EXTERNAL --status ACTIVE --json
```

_See code: [src/commands/agent/mcp/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/list.ts)_

## `sf agent mcp update`

Update an MCP server registered in the API Catalog.

```
USAGE
  $ sf agent mcp update -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [--label <value>]
    [--description <value>] [--server-url <value>] [--auth-type OAUTH|NO_AUTH] [--identity-provider <value>]
    [--client-id <value>] [--client-secret <value>] [--scope <value>]

FLAGS
  -i, --mcp-server-id=<value>      (required) ID of the MCP server to update.
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
      --api-version=<value>        Override the api version used for api requests made by this command
      --auth-type=<option>         Authorization type to apply to the MCP server (OAUTH or NO_AUTH).
                                   <options: OAUTH|NO_AUTH>
      --client-id=<value>          OAuth client ID (required when --auth-type is OAUTH).
      --client-secret=<value>      OAuth client secret (required when --auth-type is OAUTH). Pass "-" to read it from
                                   stdin (piped) and keep it out of shell history.
      --description=<value>        New description for the MCP server.
      --identity-provider=<value>  Identity provider name for OAuth authorization (required when --auth-type is OAUTH).
      --label=<value>              New display label for the MCP server.
      --scope=<value>              OAuth scope (required when --auth-type is OAUTH).
      --server-url=<value>         New endpoint URL of the MCP server.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update an MCP server registered in the API Catalog.

  Updates an existing MCP server in the API Catalog. Only the fields you provide are changed; omitted fields are left
  untouched. You can update the label, description, and server URL, and replace the authorization configuration. When
  setting `--auth-type OAUTH`, you must also provide `--identity-provider`, `--client-id`, `--client-secret`, and
  `--scope`. When setting `--auth-type NO_AUTH`, no authorization credentials are required. At least one updatable field
  must be supplied.

EXAMPLES
  Update the label and description of an MCP server in the default target org:

    $ sf agent mcp update --mcp-server-id 0XSxx0000000001 --label "Orders MCP" --description "Order tooling" \
      --target-org myOrg

  Update the server URL and switch the authorization to OAuth, piping the client secret from stdin and outputting as JSON:
  cat secret.txt | sf agent mcp update --mcp-server-id 0XSxx0000000001 --server-url https://mcp.example.com --auth-type OAUTH --identity-provider MyIdp --client-id abc --client-secret - --scope "read write" --target-org myOrg --json
```

_See code: [src/commands/agent/mcp/update.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/mcp/update.ts)_

## `sf agent preview`

Interact with an agent to preview how it responds to your statements, questions, and commands (utterances).

```
USAGE
  $ sf agent preview -o <value> [--flags-dir <value>] [--api-version <value>] [-n <value>] [--authoring-bundle
    <value>] [-d <value>] [-x] [--use-live-actions] [--context-variables <value>...] [--context-variables-json <value>]

FLAGS
  -d, --output-dir=<value>              Directory where conversation transcripts are saved.
  -n, --api-name=<value>                API name of the activated published agent you want to interact with.
  -o, --target-org=<value>              (required) Username or alias of the target org. Not required if the `target-org`
                                        configuration variable is already set.
  -x, --apex-debug                      Enable Apex debug logging during the agent preview conversation.
      --api-version=<value>             Override the api version used for api requests made by this command
      --authoring-bundle=<value>        API name of the authoring bundle metadata component that contains the agent's
                                        Agent Script file.
      --context-variables=<value>...    Session variables for the agent preview session, in the form Name=Value.
      --context-variables-json=<value>  Typed session variables for the agent preview session, as a JSON array.
      --use-live-actions                Use real actions in the org; if not specified, preview uses AI to simulate
                                        (mock) actions.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.

DESCRIPTION
  Interact with an agent to preview how it responds to your statements, questions, and commands (utterances).

  Use this command to have a natural language conversation with an agent, either while you code its local Agent Script
  file or when it's published to an org. Previewing an agent acts like an initial test to make sure it responds to your
  utterances as you expect. For example, you can test that the agent uses a particular topic when asked a question, and
  then whether it invokes the correct action associated with that topic. This command is the CLI-equivalent of the
  Preview panel in your org's Agentforce Builder UI.

  Run without flags, this command provides a list of agents to preview, divided into two categories: "Agent Script",
  which are agents that have a local authoring bundle in your DX project, or "Published", which are agents that are
  published and activated in your org. Authoring bundles contain an agent's Agent Script file. You then choose the agent
  you want to preview from the list. Or you can use the --authoring-bundle flag to specify a local authoring bundle's
  API name or --api-name to specify an activated published agent.

  When previewing an agent from its Agent Script file, you can use these two modes:

  - Simulated mode (Default): Uses only the Agent Script file to converse, and it simulates (mocks) all the actions. Use
  this mode if none of the Apex classes, flows, or prompt templates that implement your actions are available yet. The
  LLM uses the information about topics in the Agent Script file to simulate what the action does or how it responds.
  - Live mode: Uses the actual Apex classes, flows, and prompt templates in your development org in the agent preview.
  If you've changed the Apex classe, flows, or prompt templates in your local DX project, then you must deploy them to
  your development org if you want to use them in your live preview.

  You can use the Apex Replay Debugger to debug your Apex classes when using live mode for Agent Script files and for
  activated published agents; specify the --apex-debug flag.

  Once connected to your agent, the preview interface is simple: in the "Start typing..." prompt, enter a statement,
  question, or command; when you're done, enter Return. Your utterance is posted on the right along with a timestamp.
  The agent then responds on the left. To exit the conversation, hit ESC or Control+C.

  When the session concludes, the command asks if you want to save the API responses and chat transcripts. By default,
  the files are saved to the "./temp/agent-preview" directory. Specify a new default directory with the --output-dir
  flag.

EXAMPLES
  Preview an agent by choosing from the list of available local Agent Script or published agents. If previewing a
  local Agent Script agent, use simulated mode. Use the org with alias "my-dev-org".

    $ sf agent preview --target-org my-dev-org

  Preview an agent in live mode by choosing from a list of authoring bundles. Save the conversation transcripts to the
  "./transcripts/my-preview" directory, enable the Apex debug logs, and use your default org:

    $ sf agent preview --use-live-actions --apex-debug --output-dir transcripts/my-preview

FLAG DESCRIPTIONS
  --context-variables=<value>...  Session variables for the agent preview session, in the form Name=Value.

    Sets variables on the agent preview session, mirroring what the in-org Agentforce Builder UI does when you override
    variables before sending a message. Specify this flag multiple times or use comma-separated values. Two namespaces
    are supported, distinguished by the name shape. Names pass through to the runtime verbatim — the CLI doesn't
    transform them.

    Linked context variables use the "$Context." prefix. These map to externally-provided fields that the runtime
    resolves (declared in the bundle's globalConfiguration.contextVariables) and are read by live actions and
    topic-routing expressions via $Context.Name. Example: $Context.MyLinkedVar=some-value.

    State variables use the bare developerName, no prefix. These seed mutable agent state declared in
    agentVersion.stateVariables. Example: MyStateVar=some-value.

    Both namespaces can be mixed in one value. Example: --context-variables '$Context.MyLinkedVar=foo,MyStateVar=bar'.

    Tips: (1) Quote the whole value in single quotes so $Context isn't shell-expanded. (2) Names are sent verbatim — a
    bare name is treated as a state variable, not a linked context variable, so live actions that bind via $Context.Name
    will see null. (3) Type is always Text; to send a typed variable, use --context-variables-json.

  --context-variables-json=<value>  Typed session variables for the agent preview session, as a JSON array.

    Sets typed variables on the agent preview session. Use this instead of --context-variables when a variable is not
    Text, for example a boolean-gated route (available when @variables.myFlag == True) that needs a real Boolean, or a
    Number, Object, List, or Json value.

    The value is a JSON array of objects, each with a "name", a "type", and an optional "value". The "type" is one of
    Text, Date, DateTime, Money, Ref, Boolean, Number, Object, List, or Json. The JSON type of "value" must match
    "type": Boolean takes a boolean, Number takes a number, the string types take a string, Object and List take an
    array, and Json takes an object.

    Example: --context-variables-json
    '[{"name":"probeGate","type":"Boolean","value":true},{"name":"retryCount","type":"Number","value":3}]'.

    You can pass both --context-variables and --context-variables-json in the same command. When the same variable name
    appears in both, the --context-variables-json value wins.

    Tip: names follow the same rules as --context-variables. Use the "$Context." prefix for linked context variables,
    and a bare name for state variables.
```

_See code: [src/commands/agent/preview.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/preview.ts)_

## `sf agent preview end`

End an existing programmatic agent preview session and get trace location.

```
USAGE
  $ sf agent preview end -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [--session-id <value> |
    --all] [-n <value> | --authoring-bundle <value>] [-p]

FLAGS
  -n, --api-name=<value>          API name of the activated published agent you want to preview.
  -o, --target-org=<value>        (required) Username or alias of the target org. Not required if the `target-org`
                                  configuration variable is already set.
  -p, --no-prompt                 Don't prompt for confirmation before ending sessions. Has an effect only when used
                                  with --all.
      --all                       End all active preview sessions. Combine with --api-name or --authoring-bundle to
                                  limit to a specific agent, or use with only --target-org to end sessions for all
                                  agents found in the local session cache. Requires --target-org.
      --api-version=<value>       Override the api version used for api requests made by this command
      --authoring-bundle=<value>  API name of the authoring bundle metadata component that contains the agent's Agent
                                  Script file.
      --session-id=<value>        Session ID outputted by "agent preview start". Not required when the agent has exactly
                                  one active session. Run "agent preview sessions" to see the list of all sessions.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  End an existing programmatic agent preview session and get trace location.

  You must have previously started a programmatic agent preview session with the "agent preview start" command to then
  use this command to end it. This command also displays the local directory where the session trace files are stored.

  The original "agent preview start" command outputs a session ID which you then use with the --session-id flag of this
  command to end the session. You don't have to specify the --session-id flag if an agent has only one active preview
  session. You must also use either the --authoring-bundle or --api-name flag to specify the API name of the authoring
  bundle or the published agent, respectively. To find either API name, navigate to your package directory in your DX
  project. The API name of an authoring bundle is the same as its directory name under the "aiAuthoringBundles" metadata
  directory. Similarly, the published agent's API name is the same as its directory name under the "Bots" metadata
  directory.

  Use the --all flag to end all active preview sessions at once. You can combine --all with --api-name or
  --authoring-bundle to end only sessions for a specific agent, or use --all on its own to end every session across all
  agents in the project.

EXAMPLES
  End a preview session of a published agent by specifying its session ID and API name; use the default org:

    $ sf agent preview end --session-id <SESSION_ID> --api-name My_Published_Agent

  Similar to previous example, but don't specify a session ID; you get an error if the published agent has more than
  one active session. Use the org with alias "my-dev-org":

    $ sf agent preview end --api-name My_Published_Agent --target-org my-dev-org

  End a preview session of an agent using its authoring bundle API name; you get an error if the agent has more than
  one active session.

    $ sf agent preview end --authoring-bundle My_Local_Agent

  End all active preview sessions for a specific agent without prompting:

    $ sf agent preview end --all --authoring-bundle My_Local_Agent --target-org <target_org> --no-prompt

  End all active preview sessions across every agent in the local session cache for an org:

    $ sf agent preview end --all --target-org <target_org>
```

_See code: [src/commands/agent/preview/end.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/preview/end.ts)_

## `sf agent preview send`

Send a message to an existing agent preview session.

```
USAGE
  $ sf agent preview send -o <value> -u <value> [--json] [--flags-dir <value>] [--api-version <value>] [--session-id
    <value>] [-n <value>] [--authoring-bundle <value>]

FLAGS
  -n, --api-name=<value>          API name of the activated published agent you want to preview.
  -o, --target-org=<value>        (required) Username or alias of the target org. Not required if the `target-org`
                                  configuration variable is already set.
  -u, --utterance=<value>         (required) Utterance to send to the agent, enclosed in double quotes.
      --api-version=<value>       Override the api version used for api requests made by this command
      --authoring-bundle=<value>  API name of the authoring bundle metadata component that contains the agent's Agent
                                  Script file.
      --session-id=<value>        Session ID outputted by "agent preview start". Not required when the agent has exactly
                                  one active session. Run "agent preview sessions" to see list of all sessions.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Send a message to an existing agent preview session.

  You must have previously started a programmatic agent preview session with the "agent preview start" command to then
  use this command to send the agent a message (utterance). This command then displays the agent's response.

  The original "agent preview start" command outputs a session ID which you then use with the --session-id flag of this
  command to send a message. You don't have to specify the --session-id flag if an agent has only one active preview
  session. You must also use either the --authoring-bundle or --api-name flag to specify the API name of the authoring
  bundle or the published agent, respecitvely. To find either API name, navigate to your package directory in your DX
  project. The API name of an authoring bundle is the same as its directory name under the "aiAuthoringBundles" metadata
  directory. Similarly, the published agent's API name is the same as its directory name under the "Bots" metadata
  directory.

EXAMPLES
  Send a message to an activated published agent using its API name and session ID; use the default org:

    $ sf agent preview send --utterance "What can you help me with?" --api-name My_Published_Agent --session-id \
      <SESSION_ID>

  Similar to previous example, but don't specify a session ID; you get an error if the agent has more than one active
  session. Use the org with alias "my-dev-org":

    $ sf agent preview send --utterance "What can you help me with?" --api-name My_Published_Agent --target-org \
      my-dev-org

  Send a message to an agent using its authoring bundle API name; you get an error if the agent has more than one
  active session:

    $ sf agent preview send --utterance "what can you help me with?" --authoring-bundle My_Local_Agent
```

_See code: [src/commands/agent/preview/send.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/preview/send.ts)_

## `sf agent preview sessions`

List all known programmatic agent preview sessions.

```
USAGE
  $ sf agent preview sessions [--json] [--flags-dir <value>]

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List all known programmatic agent preview sessions.

  This command lists the agent preview sessions that were started with the "agent preview start" command and are still
  in the local cache. Use this command to discover specific session IDs that you can pass to the "agent preview send" or
  "agent preview end" commands with the --session-id flag.

  Programmatic agent preview sessions can be started for both published activated agents and by using an agent's local
  authoring bundle, which contains its Agent Script file. In this command's output table, the Agent column contains
  either the API name of the authoring bundle or the published agent, whichever was used when starting the session. In
  the table, if the same API name has multiple rows with different session IDs, then it means that you previously
  started multiple preview sessions with the associated agent.

EXAMPLES
  List all cached agent preview sessions:

    $ sf agent preview sessions
```

_See code: [src/commands/agent/preview/sessions.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/preview/sessions.ts)_

## `sf agent preview start`

Start a programmatic agent preview session.

```
USAGE
  $ sf agent preview start -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>]
    [--authoring-bundle <value>] [--use-live-actions | --simulate-actions] [--context-variables <value>...]
    [--context-variables-json <value>]

FLAGS
  -n, --api-name=<value>                API name of the activated published agent you want to preview.
  -o, --target-org=<value>              (required) Username or alias of the target org. Not required if the `target-org`
                                        configuration variable is already set.
      --api-version=<value>             Override the api version used for api requests made by this command
      --authoring-bundle=<value>        API name of the authoring bundle metadata component that contains the agent's
                                        Agent Script file.
      --context-variables=<value>...    Session variables for the agent preview session, in the form Name=Value.
      --context-variables-json=<value>  Typed session variables for the agent preview session, as a JSON array.
      --simulate-actions                Use AI to simulate action execution instead of calling real actions. Required
                                        with --authoring-bundle.
      --use-live-actions                Execute real actions in the org (Apex classes, flows, etc.). Required with
                                        --authoring-bundle.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Start a programmatic agent preview session.

  This command outputs a session ID that you then use with the "agent preview send" command to send an utterance to the
  agent. Use the "agent preview sessions" command to list all active sessions and the "agent preview end" command to end
  a specific session.

  Identify the agent you want to start previewing with either the --authoring-bundle flag to specify a local authoring
  bundle's API name or --api-name to specify an activated published agent's API name. To find either API name, navigate
  to your package directory in your DX project. The API name of an authoring bundle is the same as its directory name
  under the "aiAuthoringBundles" metadata directory. Similarly, the published agent's API name is the same as its
  directory name under the "Bots" metadata directory.

  When starting a preview session with --authoring-bundle, you must explicitly specify the execution mode using one of
  these flags:

  - --use-live-actions: Executes real Apex classes, flows, and other actions in the org. This surfaces compile and
  validation errors during preview.
  - --simulate-actions: Uses AI to simulate action execution without calling real implementations.

  Published agents (--api-name) always use live actions. The mode flags are optional and have no effect for published
  agents.

EXAMPLES
  Start a programmatic agent preview session by specifying an authoring bundle; use simulated actions. Use the org
  with alias "my-dev-org":

    $ sf agent preview start --authoring-bundle My_Agent_Bundle --target-org my-dev-org --simulate-actions

  Similar to previous example but use live actions and the default org:

    $ sf agent preview start --authoring-bundle My_Agent_Bundle --use-live-actions

  Start a preview session with an activated published agent (always uses live actions):

    $ sf agent preview start --api-name My_Published_Agent

FLAG DESCRIPTIONS
  --context-variables=<value>...  Session variables for the agent preview session, in the form Name=Value.

    Sets variables on the agent preview session, mirroring what the in-org Agentforce Builder UI does when you override
    variables before sending a message. Specify this flag multiple times or use comma-separated values. Two namespaces
    are supported, distinguished by the name shape. Names pass through to the runtime verbatim — the CLI doesn't
    transform them.

    Linked context variables use the "$Context." prefix. These map to externally-provided fields that the runtime
    resolves (declared in the bundle's globalConfiguration.contextVariables) and are read by live actions and
    topic-routing expressions via $Context.Name. Example: $Context.MyLinkedVar=some-value.

    State variables use the bare developerName, no prefix. These seed mutable agent state declared in
    agentVersion.stateVariables. Example: MyStateVar=some-value.

    Both namespaces can be mixed in one value. Example: --context-variables '$Context.MyLinkedVar=foo,MyStateVar=bar'.

    Tips: (1) Quote the whole value in single quotes so $Context isn't shell-expanded. (2) Names are sent verbatim — a
    bare name is treated as a state variable, not a linked context variable, so live actions that bind via $Context.Name
    will see null. (3) Type is always Text; to send a typed variable, use --context-variables-json.

  --context-variables-json=<value>  Typed session variables for the agent preview session, as a JSON array.

    Sets typed variables on the agent preview session. Use this instead of --context-variables when a variable is not
    Text, for example a boolean-gated route (available when @variables.myFlag == True) that needs a real Boolean, or a
    Number, Object, List, or Json value.

    The value is a JSON array of objects, each with a "name", a "type", and an optional "value". The "type" is one of
    Text, Date, DateTime, Money, Ref, Boolean, Number, Object, List, or Json. The JSON type of "value" must match
    "type": Boolean takes a boolean, Number takes a number, the string types take a string, Object and List take an
    array, and Json takes an object.

    Example: --context-variables-json
    '[{"name":"probeGate","type":"Boolean","value":true},{"name":"retryCount","type":"Number","value":3}]'.

    You can pass both --context-variables and --context-variables-json in the same command. When the same variable name
    appears in both, the --context-variables-json value wins.

    Tip: names follow the same rules as --context-variables. Use the "$Context." prefix for linked context variables,
    and a bare name for state variables.
```

_See code: [src/commands/agent/preview/start.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/preview/start.ts)_

## `sf agent publish authoring-bundle`

Publish an authoring bundle to your org, which results in a new agent or a new version of an existing agent.

```
USAGE
  $ sf agent publish authoring-bundle -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>]
    [--skip-retrieve] [--source-type Bot] [-v | --concise]

FLAGS
  -n, --api-name=<value>      API name of the authoring bundle you want to publish; if not specified, the command
                              provides a list that you can choose from.
  -o, --target-org=<value>    (required) Username or alias of the target org. Not required if the `target-org`
                              configuration variable is already set.
  -v, --verbose               Display detailed output showing all metadata components retrieved and deployed during the
                              publish process.
      --api-version=<value>   Override the api version used for api requests made by this command
      --concise               Display minimal output with only essential information about the publish operation.
      --skip-retrieve         Don't retrieve the metadata associated with the agent to your DX project.
      --source-type=<option>  Where the agent came from. Use "Bot" when the agent was converted from an Einstein Bot.
                              Applied on the first publish only.
                              <options: Bot>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Publish an authoring bundle to your org, which results in a new agent or a new version of an existing agent.

  An authoring bundle is a metadata type (named aiAuthoringBundle) that provides the blueprint for an agent. The
  metadata type contains two files: the standard metatada XML file and an Agent Script file (extension ".agent") that
  fully describes the agent using the Agent Script language.

  When you publish an authoring bundle to your org, a number of things happen. First, this command validates that the
  Agent Script file successfully compiles. If there are compilation errors, the command exits and you must fix the Agent
  Script file to continue. Once the Agent Script file compiles, then it's published to the org, which in turn creates
  new associated metadata (Bot, BotVersion, GenAiX), or new versions of the metadata if the agent already exists. The
  new or updated metadata is retrieved back to your DX project; specify the --skip-retrieve flag to skip this step.
  Finally, the authoring bundle metadata (AiAuthoringBundle) is deployed to your org.

  This command uses the API name of the authoring bundle.

EXAMPLES
  Publish an authoring bundle by being prompted for its API name; use your default org:

    $ sf agent publish authoring-bundle

  Publish an authoring bundle with API name MyAuthoringBundle to the org with alias "my-dev-org":

    $ sf agent publish authoring-bundle --api-name MyAuthoringbundle --target-org my-dev-org

  Publish with verbose output to see all retrieved and deployed metadata components:

    $ sf agent publish authoring-bundle --api-name MyAuthoringbundle --verbose

  Publish with concise output showing only essential information:

    $ sf agent publish authoring-bundle --api-name MyAuthoringbundle --concise
```

_See code: [src/commands/agent/publish/authoring-bundle.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/publish/authoring-bundle.ts)_

## `sf agent test conversation delete`

Delete a conversation-level test suite from your org.

```
USAGE
  $ sf agent test conversation delete -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>]
  [--no-prompt]

FLAGS
  -i, --suite-id=<value>     (required) ID of the conversation-level test suite to delete.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --no-prompt            Don't ask for confirmation. Required with --json.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete a conversation-level test suite from your org.

  Permanently deletes the test suite and its test cases. You can't undo this action. The command asks you to confirm
  unless you specify --no-prompt.

  To keep a copy of the test cases, run "agent test conversation retrieve" first.

EXAMPLES
  Delete a suite from the org with alias "my-org", after confirming:

    $ sf agent test conversation delete --suite-id 1W4xx0000000001 --target-org my-org

  Delete a suite without confirmation; useful in continuous integration (CI):

    $ sf agent test conversation delete --suite-id 1W4xx0000000001 --no-prompt
```

_See code: [src/commands/agent/test/conversation/delete.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/conversation/delete.ts)_

## `sf agent test conversation ephemeral`

Run conversation-level agent tests from a local test spec without saving a test suite in your org.

```
USAGE
  $ sf agent test conversation ephemeral -o <value> -s <value> [--json] [--flags-dir <value>] [--api-version <value>] [--result-format
    json|human|junit|tap] [-d <value>]

FLAGS
  -d, --output-dir=<value>      Directory to write the agent test results into.
  -o, --target-org=<value>      (required) Username or alias of the target org. Not required if the `target-org`
                                configuration variable is already set.
  -s, --spec=<value>            (required) Path to a conversation-level test spec YAML file.
      --api-version=<value>     Override the api version used for api requests made by this command
      --result-format=<option>  [default: human] Format of the agent test run results.
                                <options: json|human|junit|tap>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run conversation-level agent tests from a local test spec without saving a test suite in your org.

  A conversation-level test spec is a YAML file with `testScope: CONVERSATION_LEVEL`. Each test case has a
  `conversationGoal`, which describes what a simulated user tries to do in a multi-turn conversation with the agent, and
  the scorers that grade the conversation.

  This command validates the spec locally, runs the test cases against the agent in your org, and waits for the results.
  Nothing is saved in your org, so you can quickly try new test cases or agent changes.

  Specify the agent in the spec in one of these ways:

  - `subjectName`: the API name of a published agent. The latest version is used unless you also specify
  `subjectVersion`.
  - `project`: the `projectId` and `projectVersionId` of an agent you're still building in Agentforce Builder.

  A run can have up to 10 test cases, or more if your org has a higher limit, and up to 30 turns per conversation
  (`maxTurns`). The command checks the spec's structure before calling your org. A scorer, persona, or limit that the
  command doesn't recognize produces a warning, and your org makes the final check.

EXAMPLES
  Run the tests in a spec against an agent in the org with alias "my-org":

    $ sf agent test conversation ephemeral --spec specs/orderAgent-conversation.yaml --target-org my-org

  Run the tests and write JUnit results into the "test-results" directory; useful in continuous integration (CI):

    $ sf agent test conversation ephemeral --spec specs/orderAgent-conversation.yaml --target-org my-org \
      --result-format junit --output-dir test-results

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write the agent test results into.

    If the agent test run completes, write the results to the specified directory. If the test is still running, the
    test results aren't written.

  -s, --spec=<value>  Path to a conversation-level test spec YAML file.

    Scorers you can use when running without saving: `task_resolution` (Task Resolution, the default),
    `acceptance_criteria` (Success Criteria), `topic_sequence_match` (Subagents Assertion), and `action_sequence_match`
    (Action Assertion). Each scorer except `task_resolution` needs an `expected` value. Personas: `DEFAULT`,
    `FRUSTRATED`, `DISTRACTED_DAD` (Distracted), and `ACCENT`. You can also use the Testing Center names for a scorer or
    persona: `success_criteria`, `subagents_assertion`, `action_assertion`, and `DISTRACTED`.
```

_See code: [src/commands/agent/test/conversation/ephemeral.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/conversation/ephemeral.ts)_

## `sf agent test conversation history`

List the recent conversation-level test runs for an agent.

```
USAGE
  $ sf agent test conversation history -o <value> -n <value> [--json] [--flags-dir <value>] [--api-version <value>] [--version
    <value>] [-i <value>] [--limit <value>]

FLAGS
  -i, --suite-id=<value>     Show only the runs of this test suite.
  -n, --api-name=<value>     (required) API name of the published agent.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --limit=<value>        [default: 20] Maximum number of runs to display, from 1 to 20.
      --version=<value>      Show only the runs for this agent version, such as v3.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the recent conversation-level test runs for an agent.

  Displays up to 20 of the most recent runs, newest first, across all the agent's test suites. Each row shows the run
  ID, suite, agent version, start and end time, who started it, its status, and the pass rates for Task Resolution and
  for all scorers. Use --suite-id to show the runs of one suite, and --version to show the runs of one agent version.

  Specify a published agent with --api-name.

EXAMPLES
  List the recent runs for the agent "Order_Agent" in the org with alias "my-org":

    $ sf agent test conversation history --api-name Order_Agent --target-org my-org

  List the last 5 runs of one suite:

    $ sf agent test conversation history --api-name Order_Agent --suite-id 1W4xx0000000001 --limit 5
```

_See code: [src/commands/agent/test/conversation/history.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/conversation/history.ts)_

## `sf agent test conversation list`

List the conversation-level test suites for an agent in your org.

```
USAGE
  $ sf agent test conversation list -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>] [--project-id
    <value>]

FLAGS
  -n, --api-name=<value>     API name of the published agent.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --project-id=<value>   ID of an agent you're building in Agentforce Builder (its AiAuthoringBundleDef ID). Specify
                             instead of --api-name.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the conversation-level test suites for an agent in your org.

  Displays the name, ID, and creation date of each conversation-level test suite for the agent. Use the ID with the
  "agent test conversation retrieve", "update", and "delete" commands.

  Specify a published agent with --api-name, or an agent you're still building in Agentforce Builder with --project-id.

EXAMPLES
  List the conversation-level test suites for the agent "Order_Agent" in the org with alias "my-org":

    $ sf agent test conversation list --api-name Order_Agent --target-org my-org
```

_See code: [src/commands/agent/test/conversation/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/conversation/list.ts)_

## `sf agent test conversation retrieve`

Retrieve the test cases of a saved conversation-level test suite into a local test spec.

```
USAGE
  $ sf agent test conversation retrieve -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value> |
    --project-id <value>] [-f <value>] [--force-overwrite]

FLAGS
  -f, --output-file=<value>  Path of the spec file to write. Default: "specs/<suite name>-conversation.yaml", or
                             "specs/<suite ID>-conversation.yaml" without --api-name or --project-id.
  -i, --suite-id=<value>     (required) ID of the conversation-level test suite to retrieve.
  -n, --api-name=<value>     API name of the published agent the suite belongs to.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --force-overwrite      Overwrite the spec file if it already exists, without confirmation.
      --project-id=<value>   ID of the agent you're building in Agentforce Builder (its AiAuthoringBundleDef ID) that
                             the suite belongs to. Specify instead of --api-name.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Retrieve the test cases of a saved conversation-level test suite into a local test spec.

  Writes the suite's test cases into a conversation-level test spec YAML file, so you can store the tests in source
  control, edit them, and run them with the other "agent test conversation" commands. Each test case in the file
  includes an `id`, which the "agent test conversation update" command uses to match it to the test case in your org.
  Don't change or copy the `id` values.

  Each test case lists the suite's scorers, with its expected values for Success Criteria (`acceptance_criteria`),
  Subagents Assertion (`topic_sequence_match`), and Action Assertion (`action_sequence_match`). Custom scorers, scorers
  whose expected values the org doesn't return, and expected response formats aren't written to the spec; the command
  warns about them, and they stay on the saved suite.

  The org doesn't return the suite's `maxTurns`, so the spec doesn't have one; a suite created from the spec uses the
  org's default unless you add it.

  The org doesn't return a suite's name or agent with its test cases. Specify --api-name for a published agent, or
  --project-id for an agent you're building in Agentforce Builder, to look up the suite's name: the spec gets it as
  `name`, and the default file name uses it. With --api-name, the spec also gets `subjectName`. With --project-id, add a
  `project:` block with the `projectId` and `projectVersionId` before you run the spec. Without either flag, the spec's
  `name` is the suite ID; add `subjectName` (a published agent) or `project:` (a draft agent) before you run the spec.

EXAMPLES
  Retrieve a suite of the agent "Order_Agent" into the default spec file, from the org with alias "my-org":

    $ sf agent test conversation retrieve --suite-id 1W4xx0000000001 --api-name Order_Agent --target-org my-org

  Retrieve a suite of an agent you're building in Agentforce Builder:

    $ sf agent test conversation retrieve --suite-id 1W4xx0000000001 --project-id 1bYxx0000000001

  Retrieve a suite into a specific file, and overwrite it if it exists:

    $ sf agent test conversation retrieve --suite-id 1W4xx0000000001 --output-file \
      specs/orderAgent-conversation.yaml --force-overwrite

FLAG DESCRIPTIONS
  -n, --api-name=<value>  API name of the published agent the suite belongs to.

    Use it to write the suite's name and the agent's API name (`subjectName`) to the spec. The command fails if the
    suite isn't one of the agent's conversation-level suites.

  --project-id=<value>

    ID of the agent you're building in Agentforce Builder (its AiAuthoringBundleDef ID) that the suite belongs to.
    Specify instead of --api-name.

    Use it to write the suite's name to the spec. The command fails if the suite isn't one of the agent's
    conversation-level suites. Add `project:` with `projectId` and `projectVersionId` to the spec before you run it.
```

_See code: [src/commands/agent/test/conversation/retrieve.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/conversation/retrieve.ts)_

## `sf agent test conversation update`

Update the test cases of a saved conversation-level test suite from a local test spec.

```
USAGE
  $ sf agent test conversation update -o <value> -i <value> -s <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--preview] [--no-prompt]

FLAGS
  -i, --suite-id=<value>     (required) ID of the conversation-level test suite to update.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -s, --spec=<value>         (required) Path to a conversation-level test spec YAML file.
      --api-version=<value>  Override the api version used for api requests made by this command
      --no-prompt            Don't ask for confirmation before changing the suite. Required with --json.
      --preview              Display the test cases that would be added, updated, and deleted, without changing the
                             suite.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update the test cases of a saved conversation-level test suite from a local test spec.

  Compares the test cases in the spec with the test cases in the saved suite, and applies the differences:

  - A test case with an `id` that matches a saved test case updates it.
  - A test case without an `id` is added to the suite.
  - A saved test case whose `id` isn't in the spec is deleted from the suite.

  Start from a spec that you retrieved with "agent test conversation retrieve". The command displays the changes and
  asks you to confirm before it applies them. Use --preview to only display the changes.

  The command compares each test case's `conversationGoal`, `contextVariables`, and `connections`, and the `expected`
  values of the `acceptance_criteria`, `topic_sequence_match`, and `action_sequence_match` scorers. Removing one of
  those scorers or a context variable from a test case clears its value. The suite's scorers are set for the whole
  suite, so adding or removing other scorers in the spec doesn't change them; the command warns about those changes. It
  also doesn't change suite-level fields, such as `description`, `maxTurns`, `persona`, `evaluationMode`, and
  `simulation`, and warns when the spec sets them.

  Added test cases get their ids from the org, but the spec isn't changed. After an update that adds test cases, run
  "agent test conversation retrieve" again before the next update. The spec doesn't need `subjectName`; when it has it,
  messages show the suite's name.

EXAMPLES
  Preview the changes that a spec would make to a suite in the org with alias "my-org":

    $ sf agent test conversation update --suite-id 1W4xx0000000001 --spec specs/orderAgent-conversation.yaml \
      --preview --target-org my-org

  Apply the changes without confirmation; useful in continuous integration (CI):

    $ sf agent test conversation update --suite-id 1W4xx0000000001 --spec specs/orderAgent-conversation.yaml \
      --no-prompt
```

_See code: [src/commands/agent/test/conversation/update.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/conversation/update.ts)_

## `sf agent test create`

Create an agent test in your org using a local test spec YAML file.

```
USAGE
  $ sf agent test create -o <value> [--json] [--flags-dir <value>] [--api-name <value>] [--spec <value>] [--api-version
    <value>] [--preview] [--force-overwrite] [--test-runner agentforce-studio|testing-center]

FLAGS
  -o, --target-org=<value>    (required) Username or alias of the target org. Not required if the `target-org`
                              configuration variable is already set.
      --api-name=<value>      API name of the new test; the API name must not exist in the org.
      --api-version=<value>   Override the api version used for api requests made by this command
      --force-overwrite       Don't prompt for confirmation when overwriting an existing test (based on API name) in
                              your org.
      --preview               Preview the test metadata file without deploying to your org.
      --spec=<value>          Path to the test spec YAML file.
      --test-runner=<option>  Explicitly specify which test runner to use (agentforce-studio or testing-center).
                              <options: agentforce-studio|testing-center>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create an agent test in your org using a local test spec YAML file.

  To run this command, you must have an agent test spec file, which is a YAML file that lists the test cases for testing
  a specific agent. Use the "agent generate test-spec" CLI command to generate a test spec file. Then specify the file
  to this command with the --spec flag, or run this command with no flags to be prompted.

  When this command completes, your org contains the new agent test, which you can view and edit using the Testing
  Center UI (legacy) or Agentforce Studio (NGT). This command also retrieves the metadata component associated with the
  new test to your local Salesforce DX project and displays its filename. By default, the legacy AiEvaluationDefinition
  is created; use --test-runner agentforce-studio to author an AiTestingDefinition (NGT) instead.

  After you've created the test in the org, use the "agent test run" command to run it.

EXAMPLES
  Create an agent test interactively and be prompted for the test spec and API name of the test in the org; use the
  default org:

    $ sf agent test create

  Create an agent test and use flags to specify all required information; if a test with same API name already exists
  in the org, overwrite it without confirmation. Use the org with alias "my-org":

    $ sf agent test create --spec specs/Resort_Manager-testSpec.yaml --api-name Resort_Manager_Test \
      --force-overwrite --target-org my-org

  Preview what the agent test metadata (AiEvaluationDefinition) looks like without deploying it to your default org:

    $ sf agent test create --spec specs/Resort_Manager-testSpec.yaml --api-name Resort_Manager_Test --preview

  Author an Agentforce Studio (NGT) test from an NGT-shaped YAML; writes an AiTestingDefinition metadata file:

    $ sf agent test create --spec specs/ReturnsCheckout.ngt.yaml --api-name Returns_Checkout --test-runner \
      agentforce-studio --target-org my-org

FLAG DESCRIPTIONS
  --test-runner=agentforce-studio|testing-center

    Explicitly specify which test runner to use (agentforce-studio or testing-center).

    By default, the command automatically detects which test runner to use based on the test definition metadata type in
    your org. Use this flag to explicitly specify the runner type. 'agentforce-studio' uses AiTestingDefinition
    metadata. 'testing-center' uses AiEvaluationDefinition metadata.
```

_See code: [src/commands/agent/test/create.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/create.ts)_

## `sf agent test list`

List the available agent tests in your org.

```
USAGE
  $ sf agent test list -o <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the available agent tests in your org.

  The command outputs a table with the name (API name) of each test along with its unique ID, type ('agentforce-studio'
  or 'testing-center'), and the date it was created in the org.

EXAMPLES
  List the agent tests in your default org:

    $ sf agent test list

  List the agent tests in an org with alias "my-org""

    $ sf agent test list --target-org my-org
```

_See code: [src/commands/agent/test/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/list.ts)_

## `sf agent test results`

Get the results of a completed agent test run.

```
USAGE
  $ sf agent test results -o <value> -i <value> [--json] [--flags-dir <value>] [--api-version <value>] [--result-format
    json|human|junit|tap] [-d <value>] [--test-runner agentforce-studio|testing-center] [--verbose]

FLAGS
  -d, --output-dir=<value>      Directory to write the agent test results into.
  -i, --job-id=<value>          (required) Job ID of the completed agent test run.
  -o, --target-org=<value>      (required) Username or alias of the target org. Not required if the `target-org`
                                configuration variable is already set.
      --api-version=<value>     Override the api version used for api requests made by this command
      --result-format=<option>  [default: human] Format of the agent test run results.
                                <options: json|human|junit|tap>
      --test-runner=<option>    Explicitly specify which test runner to use (agentforce-studio or testing-center).
                                <options: agentforce-studio|testing-center>
      --verbose                 Show generated data in the test results output.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Get the results of a completed agent test run.

  This command requires a job ID, which the original "agent test run" command displays when it completes. You can also
  use the --use-most-recent flag to see results for the most recently run agent test.

  By default, this command outputs test results in human-readable tables for each test case. The tables show whether the
  test case passed, the expected and actual values, the test score, how long the test took, and more. Use the
  --result-format to display the test results in JSON or Junit format. Use the --output-dir flag to write the results to
  a file rather than to the terminal.

EXAMPLES
  Get the results of an agent test run in your default org using its job ID:

    $ sf agent test results --job-id 4KBfake0000003F4AQ

  Get the results of the most recently run agent test in an org with alias "my-org":

    $ sf agent test results --use-most-recent --target-org my-org

  Get the results of the most recently run agent test in your default org, and write the JSON-formatted results into a
  directory called "test-results":

    $ sf agent test results --use-most-recent --output-dir ./test-results --result-format json

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write the agent test results into.

    If the agent test run completes, write the results to the specified directory. If the test is still running, the
    test results aren't written.

  --test-runner=agentforce-studio|testing-center

    Explicitly specify which test runner to use (agentforce-studio or testing-center).

    By default, the command automatically detects which test runner to use based on the test definition metadata type in
    your org. Use this flag to explicitly specify the runner type. 'agentforce-studio' uses AiTestingDefinition
    metadata. 'testing-center' uses AiEvaluationDefinition metadata.

  --verbose  Show generated data in the test results output.

    When enabled, includes detailed generated data (such as invoked actions) in the human-readable test results output.
    This is useful for debugging test failures and understanding what actions were actually invoked during the test run.

    The generated data is in JSON format and includes the Apex classes or Flows that were invoked, the Salesforce
    objects that were touched, and so on. Use the JSON structure of this information to build the test case JSONPath
    expression when using custom evaluations.
```

_See code: [src/commands/agent/test/results.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/results.ts)_

## `sf agent test resume`

Resume an agent test that you previously started in your org so you can view the test results.

```
USAGE
  $ sf agent test resume -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-i <value>] [-r] [-w
    <value>] [--result-format json|human|junit|tap] [-d <value>] [--test-runner agentforce-studio|testing-center]
    [--verbose]

FLAGS
  -d, --output-dir=<value>      Directory to write the agent test results into.
  -i, --job-id=<value>          Job ID of the original agent test run.
  -o, --target-org=<value>      (required) Username or alias of the target org. Not required if the `target-org`
                                configuration variable is already set.
  -r, --use-most-recent         Use the job ID of the most recent agent test run.
  -w, --wait=<value>            [default: 5 minutes] Number of minutes to wait for the command to complete and display
                                results to the terminal window.
      --api-version=<value>     Override the api version used for api requests made by this command
      --result-format=<option>  [default: human] Format of the agent test run results.
                                <options: json|human|junit|tap>
      --test-runner=<option>    Explicitly specify which test runner to use (agentforce-studio or testing-center).
                                <options: agentforce-studio|testing-center>
      --verbose                 Show generated data in the test results output.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Resume an agent test that you previously started in your org so you can view the test results.

  This command requires a job ID, which the original "agent test run" command displays when it completes. You can also
  use the --use-most-recent flag to see results for the most recently run agent test.

  Use the --wait flag to specify the number of minutes for this command to wait for the agent test to complete; if the
  test completes by the end of the wait time, the command displays the test results. If not, the CLI returns control of
  the terminal to you, and you must run "agent test resume" again.

  By default, this command outputs test results in human-readable tables for each test case. The tables show whether the
  test case passed, the expected and actual values, the test score, how long the test took, and more. Use the
  --result-format to display the test results in JSON or Junit format. Use the --output-dir flag to write the results to
  a file rather than to the terminal.

EXAMPLES
  Resume an agent test in your default org using a job ID:

    $ sf agent test resume --job-id 4KBfake0000003F4AQ

  Resume the most recently-run agent test in an org with alias "my-org" org; wait 10 minutes for the tests to finish:

    $ sf agent test resume --use-most-recent --wait 10 --target-org my-org

  Resume the most recent agent test in your default org, and write the JSON-formatted results into a directory called
  "test-results":

    $ sf agent test resume --use-most-recent --output-dir ./test-results --result-format json

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write the agent test results into.

    If the agent test run completes, write the results to the specified directory. If the test is still running, the
    test results aren't written.

  --test-runner=agentforce-studio|testing-center

    Explicitly specify which test runner to use (agentforce-studio or testing-center).

    By default, the command automatically detects which test runner to use based on the test definition metadata type in
    your org. Use this flag to explicitly specify the runner type. 'agentforce-studio' uses AiTestingDefinition
    metadata. 'testing-center' uses AiEvaluationDefinition metadata.

  --verbose  Show generated data in the test results output.

    When enabled, includes detailed generated data (such as invoked actions) in the human-readable test results output.
    This is useful for debugging test failures and understanding what actions were actually invoked during the test run.

    The generated data is in JSON format and includes the Apex classes or Flows that were invoked, the Salesforce
    objects that were touched, and so on. Use the JSON structure of this information to build the test case JSONPath
    expression when using custom evaluations.
```

_See code: [src/commands/agent/test/resume.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/resume.ts)_

## `sf agent test run`

Start an agent test in your org.

```
USAGE
  $ sf agent test run -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>] [-w <value>]
    [--result-format json|human|junit|tap] [-d <value>] [--test-runner agentforce-studio|testing-center] [--verbose]

FLAGS
  -d, --output-dir=<value>      Directory to write the agent test results into.
  -n, --api-name=<value>        API name of the agent test to run; corresponds to the name of the AiEvaluationDefinition
                                metadata component that implements the agent test.
  -o, --target-org=<value>      (required) Username or alias of the target org. Not required if the `target-org`
                                configuration variable is already set.
  -w, --wait=<value>            Number of minutes to wait for the command to complete and display results to the
                                terminal window.
      --api-version=<value>     Override the api version used for api requests made by this command
      --result-format=<option>  [default: human] Format of the agent test run results.
                                <options: json|human|junit|tap>
      --test-runner=<option>    Explicitly specify which test runner to use (agentforce-studio or testing-center).
                                <options: agentforce-studio|testing-center>
      --verbose                 Show generated data in the test results output.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Start an agent test in your org.

  Use the --api-name flag to specify the name of the agent test you want to run. Use the output of the "agent test list"
  command to get the names of all the available agent tests in your org.

  By default, this command starts the agent test in your org, but it doesn't wait for the test to finish. Instead, it
  displays the "agent test resume" command, with a job ID, that you execute to see the results of the test run, and then
  returns control of the terminal window to you. Use the --wait flag to specify the number of minutes for the command to
  wait for the agent test to complete; if the test completes by the end of the wait time, the command displays the test
  results. If not, run "agent test resume".

  By default, this command outputs test results in human-readable tables for each test case, if the test completes in
  time. The tables show whether the test case passed, the expected and actual values, the test score, how long the test
  took, and more. Use the --result-format to display the test results in JSON or Junit format. Use the --output-dir flag
  to write the results to a file rather than to the terminal.

EXAMPLES
  Start an agent test called Resort_Manager_Test for an agent in your default org, don't wait for the test to finish:

    $ sf agent test run --api-name Resort_Manager_Test

  Start an agent test for an agent in an org with alias "my-org" and wait for 10 minutes for the test to finish:

    $ sf agent test run --api-name Resort_Manager_Test --wait 10 --target-org my-org

  Start an agent test and write the JSON-formatted results into a directory called "test-results":

    $ sf agent test run --api-name Resort_Manager_Test --wait 10 --output-dir ./test-results --result-format json

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write the agent test results into.

    If the agent test run completes, write the results to the specified directory. If the test is still running, the
    test results aren't written.

  --test-runner=agentforce-studio|testing-center

    Explicitly specify which test runner to use (agentforce-studio or testing-center).

    By default, the command automatically detects which test runner to use based on the test definition metadata type in
    your org. Use this flag to explicitly specify the runner type. 'agentforce-studio' uses AiTestingDefinition
    metadata. 'testing-center' uses AiEvaluationDefinition metadata.

  --verbose  Show generated data in the test results output.

    When enabled, includes detailed generated data (such as invoked actions) in the human-readable test results output.
    This is useful for debugging test failures and understanding what actions were actually invoked during the test run.

    The generated data is in JSON format and includes the Apex classes or Flows that were invoked, the Salesforce
    objects that were touched, and so on. Use the JSON structure of this information to build the test case JSONPath
    expression when using custom evaluations.
```

_See code: [src/commands/agent/test/run.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/run.ts)_

## `sf agent test run-eval`

Run rich evaluation tests against an Agentforce agent.

```
USAGE
  $ sf agent test run-eval -o <value> -s <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>]
    [--result-format json|human|junit|tap] [--batch-size <value>] [--no-normalize]

FLAGS
  -n, --api-name=<value>        Agent API name (also called DeveloperName) used to resolve agent_id and
                                agent_version_id. Auto-inferred from the YAML spec's subjectName.
  -o, --target-org=<value>      (required) Username or alias of the target org. Not required if the `target-org`
                                configuration variable is already set.
  -s, --spec=<value>            (required) Path to test spec file (YAML or JSON). Supports reading from stdin when
                                piping content.
      --api-version=<value>     Override the api version used for api requests made by this command
      --batch-size=<value>      [default: 5] Number of tests per API request (max 5).
      --no-normalize            Disable auto-normalization of field names and shorthand references.
      --result-format=<option>  [default: human] Format of the agent test run results.
                                <options: json|human|junit|tap>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run rich evaluation tests against an Agentforce agent.

  Specify the tests you want to run with one of these inputs to the --spec flag:

  - YAML test spec generated by the `agent generate test-spec` CLI command
  - JSON payload

  When you provide a YAML test spec, this command automatically translates test cases into internal state-based
  evaluation framework calls and infers the agent name from the test spec's `subjectName` field. As a result, you can
  use the same test spec with both the `agent test run` and `agent test run-eval` commands. YAML test specs also support
  context variables, which allow you to inject contextual data (such as CaseId or RoutableId) into agent sessions for
  testing with different contexts.

  When you provide a JSON payload, it's sent directly to the evaluation framework with optional normalization. The
  normalizer auto-corrects common field name mistakes, converts shorthand references to JSONPath, and injects defaults.
  Use `--no-normalize` to disable this auto-normalization. JSON payloads can also include context_variables on
  agent.create_session steps for the same contextual testing capabilities as when you use a YAML test spec.

  This command supports more than 8 evaluator types, including subagent routing assertions, action invocation checks,
  string/numeric assertions, semantic similarity scoring, and LLM-based quality ratings.

EXAMPLES
  Run tests using a YAML test spec on the org with alias "my-org":

    $ sf agent test run-eval --spec specs/my-agent-testSpec.yaml --target-org my-org

  Run tests using a YAML spec with explicit agent name override; use your default org:

    $ sf agent test run-eval --spec specs/my-agent-testSpec.yaml --api-name My_Agent

  Run tests using a JSON payload:

    $ sf agent test run-eval --spec specs/eval-payload.json --target-org my-org

  Run tests and output results in JUnit format; useful for continuous integration and deployment (CI/CD):

    $ sf agent test run-eval --spec specs/my-agent-testSpec.yaml --target-org my-org --result-format junit

  Run tests with contextVariables to inject contextual data into agent sessions (add contextVariables to test cases in
  your YAML spec):

    $ sf agent test run-eval --spec specs/agent-with-context.yaml --target-org my-org

  Pipe JSON payload from stdin (--spec flag is automatically populated from stdin):
  $ echo '{"tests":[...]}' | sf agent test run-eval --spec --target-org my-org
```

_See code: [src/commands/agent/test/run-eval.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/test/run-eval.ts)_

## `sf agent trace delete`

Delete trace files from an agent preview session.

```
USAGE
  $ sf agent trace delete [--json] [--flags-dir <value>] [-a <value>] [--session-id <value>] [--older-than <value>]
    [--no-prompt]

FLAGS
  -a, --agent=<value>       API name of the agent used to filter the list of trace files you want to delete. Matches
                            against the API name used when starting the session, either an authoring bundle or a
                            published agent API name.
      --no-prompt           Skip the confirmation prompt and delete immediately.
      --older-than=<value>  Duration used to filter the list of trace files; only files older than the duration are
                            deleted. Accepts a number followed by a unit: m/minutes, h/hours, d/days, w/weeks. Examples:
                            7d, 24h, 2w.
      --session-id=<value>  Session ID used to filter the list of trace files you want to delete. Use the "agent preview
                            sessions" CLI command to list all known agent preview sessions along with their session IDs.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete trace files from an agent preview session.

  When you run an agent preview conversation (either interactive or programmatic), trace files are automatically
  recorded and saved in your local DX project. Use this command to delete some or all of the trace files.

  By default, this command shows a preview of what will be deleted and prompts for confirmation. Use --no-prompt to skip
  confirmation.

  Without filters, this comamnd deletes all trace files for all agents and sessions. Use flags to narrow the scope:
  filter by agent API name (--agent), by session (--session-id), or by age (--older-than).

EXAMPLES
  Delete all traces for all agents and sessions; prompt for confirmation:

    $ sf agent trace delete

  Delete all traces for a specific agent:

    $ sf agent trace delete --agent My_Agent

  Delete traces from a specific session:

    $ sf agent trace delete --session-id <SESSION_ID>

  Delete traces older than 7 days:

    $ sf agent trace delete --older-than 7d

  Delete traces older than 24 hours for a specific agent; don't prompt for confirmation:

    $ sf agent trace delete --agent My_Agent --older-than 24h --no-prompt

  Delete all traces for all agents and sessions; don't prompt for confirmation:

    $ sf agent trace delete --no-prompt
```

_See code: [src/commands/agent/trace/delete.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/trace/delete.ts)_

## `sf agent trace list`

List the available trace files that were recorded during all agent preview sessions.

```
USAGE
  $ sf agent trace list [--json] [--flags-dir <value>] [--session-id <value>] [-a <value>] [--since <value>]

FLAGS
  -a, --agent=<value>       API name of the agent used to filter the list of available trace files. Matches against the
                            API name used when starting the session, either an authoring bundle or a published agent API
                            name.
      --session-id=<value>  Session ID used to filter the list of trace files. Use the "agent preview sessions" CLI
                            command to list all known agent preview sessions along with their session IDs.
      --since=<value>       Date used to filter the list of trace files; only those recorded on or after the date are
                            listed.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the available trace files that were recorded during all agent preview sessions.

  When you run an agent preview conversation (either interactive or programmatic), trace files are automatically
  recorded and saved in your local DX project. By default, this command lists all trace files for all agents and all of
  their sessions. Use flags to narrow results: filter by agent name (--agent), by session (--session-id), or by date
  (--since).

  Each row in the output corresponds to one trace file, which in turn corresponds to one agent session. The Agent column
  shows the authoring bundle or API name used when starting the session.

EXAMPLES
  List all trace files for all agents and sessions:

    $ sf agent trace list

  List all trace files for a specific agent:

    $ sf agent trace list --agent My_Agent

  List trace files for a specific session:

    $ sf agent trace list --session-id <SESSION_ID>

  List trace files recorded on or after April 20, 2026 (date-only, interpreted as UTC midnight):

    $ sf agent trace list --since 2026-04-20

  List trace files recorded on or after a specific UTC time:

    $ sf agent trace list --since 2026-04-20T14:00:00Z

  Filter by agent and date together:

    $ sf agent trace list --agent My_Agent --since 2026-04-20

  Return results as JSON:

    $ sf agent trace list --json

FLAG DESCRIPTIONS
  --since=<value>  Date used to filter the list of trace files; only those recorded on or after the date are listed.

    Accepts ISO 8601 format: date-only (2026-04-20), date-time (2026-04-20T14:00:00Z), or date-time with milliseconds
    (2026-04-20T14:00:00.000Z). The "Recorded At" values shown in the table output are valid inputs.
```

_See code: [src/commands/agent/trace/list.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/trace/list.ts)_

## `sf agent trace read`

Read trace files from an agent preview session.

```
USAGE
  $ sf agent trace read -s <value> [--json] [--flags-dir <value>] [-f summary|detail|raw] [-d
    actions|grounding|routing|errors] [-t <value>]

FLAGS
  -d, --dimension=<option>  Dimension to drill into when using "--format detail"; used to filter and organize the trace
                            data to answer a specific type of question.
                            <options: actions|grounding|routing|errors>
  -f, --format=<option>     [default: summary] Output format of the trace data; specifies the level of detail you want
                            in the trace files.
                            <options: summary|detail|raw>
  -s, --session-id=<value>  (required) Session ID to read traces for. Use the "agent preview sessions" CLI command to
                            list all known agent preview sessions along with their session IDs
  -t, --turn=<value>        Turn number for which you want trace data. A turn is a single utterance or response in a
                            conversation, starting with 1.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Read trace files from an agent preview session.

  When you run an agent preview conversation (either interactive or programmatic), trace files are automatically
  recorded and saved in your local DX project. Each turn (utterance or response) of a conversation creates trace data.
  Use this command to view trace data for a specific preview session, so you can then analyze the trace data to observe,
  monitor, investigate, and troubleshoot agent events and behavior.

  Use the --format flag to specify one of these formats of the outputted trace data:

  - summary (Default): A per-turn narrative showing topic routing, actions executed, and the agent's response. Use this
  to quickly understand what happened in a preview session.
  - detail: Diagnostic drill-down into a specific dimension. Filters output to only the trace steps relevant to that
  dimension, minimizing noise.
  - raw: Unprocessed trace JSON. Use this as a fallback when the trace schema has changed or you need to perform custom
  analysis.

  If you specify "--format detail", you must also specify a dimension with the --dimension flag. Dimensions are a way to
  slice and analyze the agent execution trace from a specific angle or concern. Instead of looking at the raw sequence
  of everything that happened, each dimension filters and organizes the trace data to answer a specific type of
  question. These are the available dimensions and the information they provide:

  - actions: The actions the agent executed. Includes action name, input parameters, output, and latency. Use this
  dimension to understand what the agent actually did when answering an utterance in the preview session.
  - grounding: The reasoning steps used by the LLM. Use this dimension to see how the agent "thought" about the problem
  - the AI reasoning that determined which actions to take.
  - routing: How the agent navigated between subagents. Use this dimension to understand conversation flow - when and
  why the agent switched between different subagents or contexts during the conversation.
  - errors: Aggregates all errors during the session. Use this dimension to quickly identify and debug issues across all
  steps.

EXAMPLES
  Show a session trace summary for all turns in the session with the specified ID:

    $ sf agent trace read --session-id <SESSION_ID>

  Show a trace summary for the second turn (utterance or response) of the conversation:

    $ sf agent trace read --session-id <SESSION_ID> --turn 2

  Drill into action execution across all turns:

    $ sf agent trace read --session-id <SESSION_ID> --format detail --dimension actions

  Drill into routing decisions for the first turn of the conversation:

    $ sf agent trace read --session-id <SESSION_ID> --format detail --dimension routing --turn 1

  Show all errors across the session:

    $ sf agent trace read --session-id <SESSION_ID> --format detail --dimension errors

  Output raw trace JSON for custom parsing:

    $ sf agent trace read --session-id <SESSION_ID> --format raw

  Return results as JSON:

    $ sf agent trace read --session-id <SESSION_ID> --json
```

_See code: [src/commands/agent/trace/read.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/trace/read.ts)_

## `sf agent validate authoring-bundle`

Validate an authoring bundle to ensure its Agent Script file compiles successfully and can be used to publish an agent.

```
USAGE
  $ sf agent validate authoring-bundle -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-n <value>]

FLAGS
  -n, --api-name=<value>     API name of the authoring bundle you want to validate; if not specified, the command
                             provides a list that you can choose from.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate an authoring bundle to ensure its Agent Script file compiles successfully and can be used to publish an
  agent.

  An authoring bundle is a metadata type (named aiAuthoringBundle) that provides the blueprint for an agent. The
  metadata type contains two files: the standard metatada XML file and an Agent Script file (extension ".agent") that
  fully describes the agent using the Agent Script language.

  This command validates that the Agent Script file in the authoring bundle compiles without errors so that you can
  later publish the bundle to your org. Use this command while you code the Agent Script file to ensure that it's valid.
  If the validation fails, the command outputs the list of syntax errors, a brief description of the error, and the
  location in the Agent Script file where the error occurred.

  This command uses the API name of the authoring bundle. If you don't provide an API name with the --api-name flag, the
  command searches the current DX project and outputs a list of authoring bundles that it found for you to choose from.

EXAMPLES
  Validate an authoring bundle by being prompted for its API name; use your default org:

    $ sf agent validate authoring-bundle

  Validate an authoring bundle with API name MyAuthoringBundle; use the org with alias "my-dev-org":

    $ sf agent validate authoring-bundle --api-name MyAuthoringBundle --target-org my-dev-org
```

_See code: [src/commands/agent/validate/authoring-bundle.ts](https://github.com/salesforcecli/plugin-agent/blob/2.6.0/src/commands/agent/validate/authoring-bundle.ts)_

<!-- commandsstop -->
