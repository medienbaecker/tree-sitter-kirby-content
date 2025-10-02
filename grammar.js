/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: 'kirby_content',

  rules: {
    document: $ => repeat(choice(
      $.field,
      $.separator
    )),

    field: $ => seq(
      $.field_name,
      token(':'),
      optional(seq(
        token(/ +/),
        $.field_value
      )),
      '\n'
    ),

    field_name: $ => /[A-Z][a-z0-9_]*/,

    field_value: $ => /[^\n]+/,

    separator: $ => seq(
      token('----'),
      '\n'
    ),
  }
});
