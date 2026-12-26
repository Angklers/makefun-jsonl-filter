# JSONL Object Filter in Node 22

Entry for the make.fun bounty
[First to pass: JSONL object filter in Node 22](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7).

`main.ts` reads the sole file in `/input` (or `$MAKEFUN_INPUT_DIR`) and writes
to the matching file in `/output` (or `$MAKEFUN_OUTPUT_DIR`) only the lines
that parse as a single JSON object, byte for byte unchanged, each followed by
one LF. Every other line is dropped.

Licensed under the MIT License; see `LICENSE`.
