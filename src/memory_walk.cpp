#include <iostream>

int main() {
    int value = 7;
    int* ptr = &value;
    int& alias = value;

    std::cout << "initial: value=" << value << ", *ptr=" << *ptr
              << ", alias=" << alias << '\n';

    *ptr = 11;
    std::cout << "after *ptr=11: value=" << value << ", alias=" << alias << '\n';

    alias = 13;
    std::cout << "after alias=13: value=" << value << ", *ptr=" << *ptr << '\n';

    ptr = nullptr;
    std::cout << "after ptr=nullptr: value=" << value << '\n';
}

