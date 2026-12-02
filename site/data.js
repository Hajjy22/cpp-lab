export const scenarios = {
  alias: {
    file: 'src/memory_walk.cpp',
    code: `int value = 7;
int* ptr = &value;
int& alias = value;

*ptr = 11;
alias = 13;
ptr = nullptr;`,
    steps: [
      { name: 'One object, three names', description: 'value owns an int object. ptr stores its address; alias refers to that same object.', value: '7', pointer: '&value', alias: 'value', active: 'value', note: 'No extra int is created by the reference.' },
      { name: 'Write through the pointer', description: '*ptr = 11 changes the object at the stored address. Reading value or alias now gives 11.', value: '11', pointer: '&value', alias: 'value', active: 'ptr', note: 'The pointer and reference still lead to one object.' },
      { name: 'Write through the reference', description: 'alias = 13 assigns to value. It does not reseat the reference.', value: '13', pointer: '&value', alias: 'value', active: 'alias', note: 'Reading *ptr now also gives 13.' },
      { name: 'Clear the pointer', description: 'ptr = nullptr changes the pointer variable. The int object remains alive with value 13.', value: '13', pointer: 'nullptr', alias: 'value', active: 'ptr', note: 'Never dereference a null pointer.' }
    ]
  },
  lifetime: {
    file: 'src/lifetime_trace.cpp',
    code: `Trace outer{"outer"};
{
    Trace inner{"inner"};
}
// outer is destroyed at scope exit`,
    steps: [
      { name: 'Enter outer scope', description: 'outer is constructed when execution reaches its declaration.', outer: 'alive', inner: 'not created', event: 'construct outer', note: 'Automatic storage lasts until the enclosing scope exits.' },
      { name: 'Enter inner scope', description: 'inner is constructed inside the nested block. Both objects are alive.', outer: 'alive', inner: 'alive', event: 'construct inner', note: 'Construction order is outer, then inner.' },
      { name: 'Leave inner scope', description: 'The nested block ends. inner is destroyed, while outer remains alive.', outer: 'alive', inner: 'destroyed', event: 'destroy inner', note: 'Using inner after this point would be invalid.' },
      { name: 'Leave outer scope', description: 'main ends. outer is destroyed after inner.', outer: 'destroyed', inner: 'destroyed', event: 'destroy outer', note: 'Destruction happens in reverse construction order here.' }
    ]
  }
};

export const challenges = [
  {
    id: 'reference', level: '01', type: 'PREDICT', title: 'One object, two names',
    prompt: 'What does this print?',
    code: `int x = 4;
int& r = x;
r += 3;
std::cout << x;`,
    options: ['4', '7', 'Undefined behavior'], answer: 1,
    explanation: 'r is a reference to x. Adding 3 through r changes x from 4 to 7.'
  },
  {
    id: 'pointer', level: '02', type: 'EXECUTE', title: 'Trace a pointer write',
    prompt: 'Predict the last value of value, then reveal the checked output. Run src/memory_walk.cpp locally to verify.',
    code: `int value = 7;
int* ptr = &value;
int& alias = value;
*ptr = 11;
alias = 13;
ptr = nullptr;`,
    output: 'after ptr=nullptr: value=13',
    explanation: 'Changing ptr to null does not destroy or change value. The last write to the int was alias = 13.'
  },
  {
    id: 'lifetime', level: '03', type: 'DEBUG', title: 'Catch a dangling pointer',
    prompt: 'Which change fixes the lifetime bug?',
    code: `int* broken() {
    int local = 42;
    return &local;
}
// The pointer dangles after broken() returns.`,
    source: 'challenges/dangling_pointer/broken.cpp',
    options: ['Return int by value instead', 'Mark local as const', 'Dereference the pointer immediately after the call'], answer: 0,
    explanation: 'local has automatic storage and is destroyed when broken returns. Returning its value avoids exposing an address to a dead object.'
  }
];
