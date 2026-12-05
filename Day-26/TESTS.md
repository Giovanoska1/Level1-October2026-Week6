# Day 26: test record

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation | Result / repair / retest             |
| -------------------------------------------------------------------------------------- | ------------------ | ------------------------------------ |
| Initial page: visible input label and instructions; no unexpected error.               | tested             | tested                               |
| Submit empty input: helpful feedback, no page reload.                                  | tested             | it shows type a name you prefer text |
| Submit only spaces: helpful feedback, no page reload.                                  | tested             | no feedback                          |
| Submit `Sky`: greeting uses `Sky` without surrounding spaces.                      | tested             | No issues                            |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation.                   | tested             | literal text                         |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable.    | tested             | no issues                            |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | tested             | no issues                            |
| Console through load/submissions: no unexpected JavaScript errors.                     | tested             | no errors                            |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
