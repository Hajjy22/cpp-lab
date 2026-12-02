#include <cassert>
#include <string>
#include <utility>
#include <vector>

struct Recorder {
    std::vector<std::string>& events;
    std::string name;

    Recorder(std::vector<std::string>& log, std::string label)
        : events(log), name(std::move(label)) {
        events.push_back("construct " + name);
    }

    ~Recorder() { events.push_back("destroy " + name); }
};

int main() {
    int value = 7;
    int* ptr = &value;
    int& alias = value;
    assert(ptr == &value);
    assert(&alias == &value);

    *ptr = 11;
    assert(value == 11 && alias == 11);
    alias = 13;
    assert(value == 13 && *ptr == 13);
    ptr = nullptr;
    assert(ptr == nullptr && value == 13);

    std::vector<std::string> events;
    {
        Recorder outer{events, "outer"};
        {
            Recorder inner{events, "inner"};
        }
    }
    assert((events == std::vector<std::string>{
        "construct outer", "construct inner", "destroy inner", "destroy outer"}));
}

