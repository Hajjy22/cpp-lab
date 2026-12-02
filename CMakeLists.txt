cmake_minimum_required(VERSION 3.20)
project(cpp_lab VERSION 0.1.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(memory_walk src/memory_walk.cpp)
add_executable(lifetime_trace src/lifetime_trace.cpp)
add_executable(dangling_fixed challenges/dangling_pointer/fixed.cpp)

include(CTest)
if(BUILD_TESTING)
  add_executable(memory_tests tests/memory_tests.cpp)
  add_test(NAME memory_tests COMMAND memory_tests)
  add_test(NAME memory_walk_output COMMAND memory_walk)
  set_tests_properties(memory_walk_output PROPERTIES
    PASS_REGULAR_EXPRESSION "after alias=13: value=13, [*]ptr=13")
  add_test(NAME lifetime_trace_output COMMAND lifetime_trace)
  set_tests_properties(lifetime_trace_output PROPERTIES
    PASS_REGULAR_EXPRESSION "destroy outer")
  add_test(NAME dangling_fixed_output COMMAND dangling_fixed)
  set_tests_properties(dangling_fixed_output PROPERTIES
    PASS_REGULAR_EXPRESSION "value=42")
endif()

