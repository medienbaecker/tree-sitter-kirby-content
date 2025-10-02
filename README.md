# tree-sitter-kirby-content

Tree-sitter grammar for [Kirby CMS](https://getkirby.com) content files.

## Features

Provides syntax highlighting for Kirby's field-based content format:

```
Title: Beim Fischer

----

Url: https://example.com

----

Text: Content goes here

----
```

## Installation

This grammar is used by the [Zed Kirby Content extension](https://github.com/medienbaecker/zed-kirby-content).

## Development

```bash
npm install
tree-sitter generate
tree-sitter test
```

## License

MIT
