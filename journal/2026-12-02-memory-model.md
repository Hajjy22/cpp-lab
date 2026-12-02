# 2026-12-02 — What changes when a pointer is cleared?

## Prediction

The model predicts that assigning `nullptr` to `ptr` changes the pointer variable only. The `int` object remains alive because its scope has not ended, and its value remains `13`.

## Experiment

[`src/memory_walk.cpp`](../src/memory_walk.cpp) creates one `int`, one pointer to it, and one reference to it. It writes through the pointer, writes through the reference, then clears the pointer. Run it with the commands in the repository README and compare the printed lines with the site's steps.

## Observation

The source's final print is `after ptr=nullptr: value=13`. The automated test checks that the pointer is null and `value` is still `13`. The project's CI runs the program with GCC and Clang. This entry describes the checked behavior in the repository; it is not a claim about a learner's personal run.

## Explanation

`ptr` is its own object and stores an address. Reassigning it does not change the object it previously pointed to. A reference is bound to the original `int`; assigning through the reference changes that `int`. The website uses symbolic addresses and does not claim a fixed physical address or stack layout.

## Next question

What if the `int` goes out of scope while a pointer to it remains? That leads to dangling pointers and lifetime rules.

