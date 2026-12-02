// Debugging exercise only: do not execute this program.
// The pointer returned by broken() dangles when local's lifetime ends.
#include <iostream>

int* broken() {
    int local = 42;
    return &local;
}

int main() {
    int* ptr = broken();
    std::cout << *ptr << '\n'; // Undefined behavior: ptr no longer points to a live int.
}

