# Erbil Utilities coding standard

We use the Airbnb JavaScript Style Guide as a reference for naming, scope and control flow. Follow the local Prettier settings for formatting. ESLint checks its recommended rules and the project overrides in `eslint.config.js`. It does not enforce every Airbnb recommendation.

- Prefer `const`. Use `let` when a value changes. Use descriptive camelCase names and uppercase constants for fixed limits.
- Keep one responsibility per function. Return early for invalid input. Explain the reason for a rule where the code alone cannot show it.
- Document public functions with their inputs, return values and error conditions. Preserve the existing route names and exports.
- Validate at the service boundary even if the form checks the same field. A neighbourhood slug must be a string from the shared list. Use parameterised SQL for values.
- Use translation keys for interface text. Insert plain text with `textContent`. Keep outage numbers left to right in Arabic and Sorani.
- Use `node:test` and strict assertions. Isolate database state and close each test database. Test an error path as well as a successful request.
- Run `npm run lint` and `npm test` before requesting review. Check the diff for unrelated changes and include the story ID and test evidence in the pull request.

Reference: [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript).
