# cpp-lab

**Learn C++ from the inside out. Experiment first. Understand deeply. Build real systems.**

`cpp-lab` is an open-source, experiment-driven place to learn modern C++. Version 0.1, **The Memory Lab**, starts with pointers, references, aliasing, and automatic object lifetime. The [interactive website](https://hajjy22.github.io/cpp-lab/) is a visual teaching model; the C++ programs in this repository are the real experiments you can compile, change, and test.

The project uses **C++20** as its minimum standard. C++23 topics can be added as the lab grows.

## Try the lab

Open the [Memory Lab website](https://hajjy22.github.io/cpp-lab/). Step through both visualizations, then try the predict, execute, and debug challenges. The browser saves challenge completion locally. It does **not** compile C++ or inspect actual memory addresses.

## Quick start

Install a C++20-capable compiler and CMake 3.20 or newer. Then:

```sh
git clone https://github.com/Hajjy22/cpp-lab.git
cd cpp-lab
cmake -S . -B build
cmake --build build
ctest --test-dir build --output-on-failure
```

Run the experiments:

```sh
./build/memory_walk
./build/lifetime_trace
```

On Windows, the executables may be in `build/Debug/` or `build/Release/` and have an `.exe` suffix. `ctest` locates them automatically. The visual model uses symbolic addresses so the observations stay portable across machines.

## Experiments

| Program | Question | What to change |
| --- | --- | --- |
| [`memory_walk.cpp`](src/memory_walk.cpp) | How do a pointer and reference reach one object? | Change the initial value or the order of writes; predict each printed line. |
| [`lifetime_trace.cpp`](src/lifetime_trace.cpp) | When do nested automatic objects die? | Add another nested scope and predict the construction and destruction order. |

The [dangling pointer debugging challenge](challenges/dangling_pointer/) includes deliberately broken source and a safe, runnable fix. Do not execute the broken version: its dereference has undefined behavior.

Each experiment has a CTest check. The website's content also has a small Node test. GitHub Actions runs both checks on pushes and pull requests.

## Learning journal

The [`journal/`](journal/) directory is for dated experiment notes: hypothesis, code change, observed output, explanation, and remaining questions. Its first entry documents the memory model used by this release. New entries should record actual experiments, including surprises and mistakes, rather than copy tutorial prose.

## Contribute

Start with [CONTRIBUTING.md](CONTRIBUTING.md). A good contribution asks one testable question, supplies a small runnable C++ example, adds a check, and explains the observation in plain language. Bug reports and corrections to the memory model are welcome.

## Roadmap

- **v0.1:** Memory, pointers, references, object lifetime, and a static GitHub Pages lab.
- **Next:** Ownership and RAII experiments, then containers and iterators.
- **Later:** Concurrency, architecture, and performance, grounded in measured experiments.

These are directions, not claims that the later material is complete. See [issues](https://github.com/Hajjy22/cpp-lab/issues) for specific work.

## License

MIT. See [LICENSE](LICENSE).

