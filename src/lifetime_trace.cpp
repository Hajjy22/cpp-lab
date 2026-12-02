#include <iostream>
#include <string_view>

struct Trace {
    std::string_view name;

    explicit Trace(std::string_view label) : name(label) {
        std::cout << "construct " << name << '\n';
    }

    ~Trace() {
        std::cout << "destroy " << name << '\n';
    }
};

int main() {
    Trace outer{"outer"};
    {
        Trace inner{"inner"};
    }
}

