# Contributing to Pixel Cat

Thank you for your interest in making Pixel Cat better! Contributions from beginners and experienced developers are welcome.

## Ways to contribute

- Fix bugs and improve extension performance.
- Improve character animations, expressions and accessibility.
- Suggest new features or usability improvements.
- Improve documentation, tests and installation instructions.
- Help review issues or pull requests.

Please read our [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues privately using the [Security Policy](SECURITY.md).

## Getting started

1. Fork the repository.
2. Clone your fork to your computer using the clone URL from GitHub.
3. Create a branch for your change:

   ```bash
   git switch -c feature/your-change
   ```

4. Open Chrome and visit `chrome://extensions`.
5. Enable **Developer mode**, choose **Load unpacked**, and select the source folder containing `manifest.json`.
6. Make your changes, reload the extension and refresh the test webpage.

Pixel Cat is a Manifest V3 Chrome extension built with JavaScript, HTML, CSS and local character assets. The source should run as an unpacked extension without a separate build step unless the current README specifies otherwise.

## Testing changes

Test affected functionality on regular webpages and check the Chrome extension error console. Where relevant, confirm that:

- The cat appears, moves and responds correctly to user activity.
- Settings persist across page refreshes and browser tabs as intended.
- Updates do not block normal page interactions.
- Existing colors, poses, timers and reminders still work.
- Disabled or away modes behave correctly.
- The extension works without unnecessary network requests or permissions.

For changes to visuals, include a screenshot or GIF in your pull request when possible.

## Code and privacy guidelines

- Keep changes focused, readable and consistent with the existing code.
- Prefer local processing and bundled assets.
- Do not record typed text, credentials, form contents or browsing history for animation features.
- Avoid adding broad permissions or new dependencies without explaining why they are necessary.
- Do not commit secrets, personal information, generated ZIP files or third-party assets you lack permission to redistribute.
- Use only original or appropriately licensed artwork, animations and other assets; document applicable licenses and attribution.

## Submitting a pull request

1. Search existing issues before creating a duplicate.
2. Discuss large or breaking changes in an issue first.
3. Commit your changes with a clear description, for example:

   ```bash
   git add .
   git commit -m "Fix cat eye tracking"
   git push -u origin feature/your-change
   ```

4. Open a pull request against the repository's default branch.
5. Describe what changed, why it matters, how you tested it and any known limitations.

Please be patient during review and respond constructively to feedback. Maintainership and release decisions remain with the project maintainers.

## License

By submitting code contributions, you agree that those contributions may be distributed under the repository's [MIT License](LICENSE). Only submit material you have the right to contribute. Original character assets or third-party material may have separate licensing terms; do not assume they are covered by MIT.

Thank you for contributing to Pixel Cat!
