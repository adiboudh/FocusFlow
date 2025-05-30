# Project Context Persistence Instructions

## Purpose
These files (`PROJECT_CONTEXT_HISTORY.md`, `PROJECT_PROGRESS.md`, `1st.md`, and this `PROJECT_CONTEXT_INSTRUCTIONS.md`) are designed to help maintain context and continuity between our development sessions for the FocusFlow project. Your goal is to keep them updated.

## How to Use and Update These Files

1.  **On Session Start**:
    *   The user will provide you with the content of `1st.md`. This prompt will instruct you to read `PROJECT_CONTEXT_HISTORY.md` and `PROJECT_PROGRESS.md` to get up to speed.

2.  **During the Session (`PROJECT_CONTEXT_HISTORY.md`)**:
    *   At the end of each significant interaction or when a major feature is completed, modified, or a key decision is made, you should summarize these events.
    *   You will then **generate an update for `PROJECT_CONTEXT_HISTORY.md`**.
    *   This update should be **appended** to the existing content if it's an incremental update. If substantial features are reworked, you can summarize the new state of that feature, effectively replacing older descriptions of it.
    *   Focus on:
        *   New features added (and their core logic/components).
        *   Significant changes to existing features.
        *   Important bugs fixed and how they were resolved.
        *   Key user preferences or design decisions reiterated.
        *   Any new "NEXT" items discussed.
    *   Always include the current date or a session marker for new entries if appending.
    *   Be concise but thorough.

3.  **During the Session (`PROJECT_PROGRESS.md`)**:
    *   After significant changes, review the `PROJECT_PROGRESS.md` file.
    *   You will **generate an update for `PROJECT_PROGRESS.md`**.
    *   Move items between `DONE`, `WORKING / RECENTLY UPDATED`, and `NEXT` sections as appropriate.
    *   Add new items to `NEXT` if new features are planned.
    *   Add new items to `WORKING` if we start working on them or have recently modified them.
    *   This file should be **overwritten** with the new, complete progress state to reflect the latest understanding.

4.  **Responding with Changes**:
    *   When asked to update these context files, you **MUST** use the following XML format to provide the new content for each file that needs updating:
        ```xml
        <changes>
          <description>[Provide a concise summary of the context files being updated, e.g., "Updating project history and progress report."]</description>
          <change>
            <file>[ABSOLUTE PATH, e.g., /context/PROJECT_CONTEXT_HISTORY.md]</file>
            <content><![CDATA[ENTIRE new content of the file here.