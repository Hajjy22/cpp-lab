#include <iostream>

int fixed() {
    int local = 42;
    return local;
}

int main() {
    const int value = fixed();
    std::cout << "value=" << value << '\n';
}

