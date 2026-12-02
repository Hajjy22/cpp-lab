# Debug: a dangling pointer

Read [`broken.cpp`](broken.cpp) and predict what happens to `local` when `broken()` returns. The compiler may warn that the function returns the address of a local variable. **Do not run the broken program:** dereferencing the returned pointer would have undefined behavior, so one observed output cannot explain the language rule.

Your task: change the function so the caller can safely receive `42`. Compare your solution with [`fixed.cpp`](fixed.cpp), which returns the `int` by value and is built and tested by CMake.

Try this after cloning the repository:

```sh
cmake -S . -B build
cmake --build build
ctest --test-dir build --output-on-failure
```

The site challenge asks you to identify the fix before opening the answer.

