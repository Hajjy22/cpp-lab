# Contributing to cpp-lab

Thanks for helping other learners build a reliable C++ mental model. Contributions of any size are welcome, especially precise corrections and small experiments.

## What belongs here

- A question that can be answered with a short C++20 program.
- A prediction and a reproducible observation, with compiler and version when behavior depends on the implementation.
- An explanation that distinguishes C++ language guarantees from a common implementation detail.
- A test or check that protects a claim the project makes.

Please avoid copied tutorials, unexplained code dumps, and demonstrations that execute undefined behavior to “prove” a result. If undefined behavior is the lesson, explain why the code is invalid and provide a safe corrected version; do not assert one particular output.

## Make a contribution

1. Open an issue describing the learning question or bug. For a small typo or correction, a pull request is fine directly.
2. Fork the repository and create a branch.
3. Keep an experiment focused. Put runnable code in `src/`, tests in `tests/`, and any site changes in `site/`.
4. Run `cmake -S . -B build`, `cmake --build build`, and `ctest --test-dir build --output-on-failure`.
5. If you changed the website, run `node --test tests/site.test.mjs` and check it on a narrow screen.
6. Open a pull request with your prediction, observed result, compiler, and the insight a learner should take away.

## Journal notes

Use the template in [`journal/README.md`](journal/README.md). Tell readers what you actually ran. It is useful to include a wrong prediction and explain how you corrected it. Do not present generated prose as personal experience.

## Style and scope

Use C++20 as the baseline for now. Prefer standard library features and small examples over extra dependencies. Keep browser interactions accessible by keyboard and explain when a visualization is only a model. Be kind and specific when reviewing another learner's work.

Please follow the project's [Code of Conduct](CODE_OF_CONDUCT.md).

