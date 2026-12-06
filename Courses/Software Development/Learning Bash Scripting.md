---
type: course
slug: learning-bash-scripting-26210777
url: "https://www.linkedin.com/learning/learning-bash-scripting-26210777"
language: en
evidence_kind: reviewed-notes
---

# Learning Bash Scripting

[Course on LinkedIn Learning](https://www.linkedin.com/learning/learning-bash-scripting-26210777) · 40 video lessons

Timestamped study notes summarize selected teaching passages from the course. Each time opens the original lesson.

## Lessons

### Introduction

#### [Learning Bash scripting](https://www.linkedin.com/learning/learning-bash-scripting-26210777/learning-bash-scripting)

#### [Following along on a PC](https://www.linkedin.com/learning/learning-bash-scripting-26210777/following-along-on-a-pc)

#### [Following along using GitHub Codespaces](https://www.linkedin.com/learning/learning-bash-scripting-26210777/following-along-using-github-codespaces)

### 1. Using Bash

#### [What's Bash?](https://www.linkedin.com/learning/learning-bash-scripting-26210777/what-s-bash)

#### [Pipes and redirections](https://www.linkedin.com/learning/learning-bash-scripting-26210777/pipes-and-redirections)

> [!note] Reviewed lesson evidence
> **[5:01](https://www.linkedin.com/learning/learning-bash-scripting-26210777/pipes-and-redirections?seekTo=301)** With `<<`, the shell passes the lines up to a delimiter to the command as standard input.
> **[5:44](https://www.linkedin.com/learning/learning-bash-scripting-26210777/pipes-and-redirections?seekTo=344)** The `<<-` form removes leading tab characters from the supplied block. Space indentation stays in the input.

#### [Bash builtins and other commands](https://www.linkedin.com/learning/learning-bash-scripting-26210777/bash-builtins-and-other-commands)

> [!note] Reviewed lesson evidence
> **[3:00](https://www.linkedin.com/learning/learning-bash-scripting-26210777/bash-builtins-and-other-commands?seekTo=180)** Use the Bash `help` builtin to look up shell builtins and their options.

#### [Brackets and braces in Bash](https://www.linkedin.com/learning/learning-bash-scripting-26210777/brackets-and-braces-in-bash)

#### [Bash expansions and substitutions](https://www.linkedin.com/learning/learning-bash-scripting-26210777/bash-expansions-and-substitutions)

#### [Brace expansion](https://www.linkedin.com/learning/learning-bash-scripting-26210777/brace-expansion)

#### [Parameter expansion](https://www.linkedin.com/learning/learning-bash-scripting-26210777/parameter-expansion)

#### [Command substitution](https://www.linkedin.com/learning/learning-bash-scripting-26210777/command-substitution)

#### [Arithmetic expansion](https://www.linkedin.com/learning/learning-bash-scripting-26210777/arithmetic-expansion)

### 2. Programming with Bash

#### [Understanding Bash script syntax](https://www.linkedin.com/learning/learning-bash-scripting-26210777/understanding-bash-script-syntax)

#### [Displaying text with "echo"](https://www.linkedin.com/learning/learning-bash-scripting-26210777/displaying-text-with-echo)

> [!note] Reviewed lesson evidence
> **[3:02](https://www.linkedin.com/learning/learning-bash-scripting-26210777/displaying-text-with-echo?seekTo=182)** Double-quoted arguments retain their boundaries while allowing parameter and command substitution.

#### [Working with variables](https://www.linkedin.com/learning/learning-bash-scripting-26210777/working-with-variables)

#### [Working with numbers](https://www.linkedin.com/learning/learning-bash-scripting-26210777/working-with-numbers)

#### [Comparing values with test](https://www.linkedin.com/learning/learning-bash-scripting-26210777/comparing-values-with-test)

#### [Comparing values with extended test](https://www.linkedin.com/learning/learning-bash-scripting-26210777/comparing-values-with-extended-test)

#### [Formatting and styling text output](https://www.linkedin.com/learning/learning-bash-scripting-26210777/formatting-and-styling-text-output)

#### [Formatting output with printf](https://www.linkedin.com/learning/learning-bash-scripting-26210777/formatting-output-with-printf)

> [!note] Reviewed lesson evidence
> **[3:51](https://www.linkedin.com/learning/learning-bash-scripting-26210777/formatting-output-with-printf?seekTo=231)** Bash `printf` uses `%(format)T` to turn an epoch-second argument into a formatted date or time.

#### [Working with arrays](https://www.linkedin.com/learning/learning-bash-scripting-26210777/working-with-arrays)

#### [Challenge: Make a script that generates a system report](https://www.linkedin.com/learning/learning-bash-scripting-26210777/challenge-make-a-script-that-generates-a-system-report)

#### [Solution: Make a script that generates a system report](https://www.linkedin.com/learning/learning-bash-scripting-26210777/solution-make-a-script-that-generates-a-system-report)

### 3. Bash Control Structures

#### [Conditional statements with the "if" keyword](https://www.linkedin.com/learning/learning-bash-scripting-26210777/conditional-statements-with-the-if-keyword)

#### [Working with while and until loops](https://www.linkedin.com/learning/learning-bash-scripting-26210777/working-with-while-and-until-loops)

#### [Introducing "for" loops](https://www.linkedin.com/learning/learning-bash-scripting-26210777/introducing-for-loops)

#### [Selecting behavior using "case"](https://www.linkedin.com/learning/learning-bash-scripting-26210777/selecting-behavior-using-case)

#### [Using functions](https://www.linkedin.com/learning/learning-bash-scripting-26210777/using-functions)

#### [Reading and writing text files](https://www.linkedin.com/learning/learning-bash-scripting-26210777/reading-and-writing-text-files)

#### [Challenge: Build a script using control structures](https://www.linkedin.com/learning/learning-bash-scripting-26210777/challenge-build-a-script-using-control-structures)

#### [Solution: Build a script using control structures](https://www.linkedin.com/learning/learning-bash-scripting-26210777/solution-build-a-script-using-control-structures)

### 4. Interacting with the User

#### [Working with arguments](https://www.linkedin.com/learning/learning-bash-scripting-26210777/working-with-arguments)

#### [Working with options](https://www.linkedin.com/learning/learning-bash-scripting-26210777/working-with-options)

> [!note] Reviewed lesson evidence
> **[1:26](https://www.linkedin.com/learning/learning-bash-scripting-26210777/working-with-options?seekTo=86)** During a `getopts` iteration, Bash places an option's argument in `OPTARG`.

#### [Getting input during execution](https://www.linkedin.com/learning/learning-bash-scripting-26210777/getting-input-during-execution)

> [!note] Reviewed lesson evidence
> **[1:06](https://www.linkedin.com/learning/learning-bash-scripting-26210777/getting-input-during-execution?seekTo=66)** On a terminal, `read -s` hides typed characters. The next example adds an inline prompt with `read -p`.
> **[2:32](https://www.linkedin.com/learning/learning-bash-scripting-26210777/getting-input-during-execution?seekTo=152)** The lesson points to `read` options for collecting an array or setting a response timeout.
> **[2:44](https://www.linkedin.com/learning/learning-bash-scripting-26210777/getting-input-during-execution?seekTo=164)** The `select` construct presents a numbered menu of choices.

#### [Ensuring a response](https://www.linkedin.com/learning/learning-bash-scripting-26210777/ensuring-a-response)

> [!note] Reviewed lesson evidence
> **[0:35](https://www.linkedin.com/learning/learning-bash-scripting-26210777/ensuring-a-response?seekTo=35)** Combine `read -e`, `-p`, and `-i` to open a terminal prompt with editable initial text.

#### [Challenge: Make a script that uses input](https://www.linkedin.com/learning/learning-bash-scripting-26210777/challenge-make-a-script-that-uses-input)

#### [Solution: Make a script that uses input](https://www.linkedin.com/learning/learning-bash-scripting-26210777/solution-make-a-script-that-uses-input)

### 5. Bash in the Real World

#### [Troubleshooting](https://www.linkedin.com/learning/learning-bash-scripting-26210777/troubleshooting)

#### [Ensuring script portability](https://www.linkedin.com/learning/learning-bash-scripting-26210777/ensuring-script-portability)

> [!note] Reviewed lesson evidence
> **[0:36](https://www.linkedin.com/learning/learning-bash-scripting-26210777/ensuring-script-portability?seekTo=36)** Use `BASH_VERSION` or the components in `BASH_VERSINFO` to check the Bash interpreter a script is running under.

### Conclusion

#### [Next steps](https://www.linkedin.com/learning/learning-bash-scripting-26210777/next-steps)
