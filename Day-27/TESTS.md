# Day 27: test record

**Browser/version:** Google Chrome

**Date:** 12/8/2026

**Page/path tested:** Activity lists, arrays acitivyt Day 28

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                        | Actual observation                                                                             | Result / repair / retest |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------ |
| Before push: array has exactly three own fictional title strings.                         | the initial 3 titles are in script.js line 2                                                   | no repair, left as is    |
| Index `0`: first title and starting length are observed and recorded.                   | that would be for Reading circle, the script file does not contain length and index 0 behavior | no repair                |
| After one push: source array has four titles; observed length is four.                    | 4 titles, the 3 ones cited above and drawing studio.                                           | no repair                |
| Initial render: four rows match the array titles and count.                               | tested, if click add activity button it keeps adding more titles                              | tested                   |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | Unresolved                                                                                     | Not yet tested           |
| 320 px and 1280 px: readable list/status without horizontal scrolling.                    | tested,  form fits browser pages just need to scroll down                                     | tested                   |
| Console through load/repeat render: no unexpected JavaScript errors.                      | console printed testing                                                                        | no repair                |

## One finding

I added a console.log in js to check any errors in the browser. I Left unresolved issues visible I typed a console.log to answer a test required,   I left unresolved the call renderTitles again because the add activity button keeps adding duplicated titles.
