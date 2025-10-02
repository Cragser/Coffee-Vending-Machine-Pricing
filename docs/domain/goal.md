⚠️ This document is publicly accessible ⚠️

Sureify does not need to handle a massive amount of data very quickly. Sureify does not need
to handle massive amounts of traffic very quickly. Instead we focus on reducing defects and
development costs. Because maintenance is a large part of development cost, we value easily
maintainable code.

In this exercise we’re asking you to write TypeScript code that is easy to maintain. We are not
looking for code that is efficient with time or space. This exercise is not a “tricky” problem. We
are evaluating your ability to write maintainable code, we’re not evaluating your ability to solve a
**riddle**.

At Sureify we **strive** to find errors early in the development process – ideally errors can be
discovered during compilation or testing.

The exercise
We’re building an automated coffee vending machine. This machine might be found at a train
station or a large office building. Your job is to write the function that calculates the price of the
coffee.
This function is deep inside the coffee vending machine, this function is not exposed as
an HTTP API. All other parts of the coffee vending machine have already been built.
The following variables affect the price of the coffee: size, creamer, and sweetener.
The prices are:
Size
Small: $1.00
Medium: $1.50
Large: $2.00

Creamer
None: $0.00
Dairy: $0.25
Non-Dairy: $0.50

Sweetener
None: $0.00
Sugar: $0.20
Sugar alternative: $0.50

Some examples of how the pricing works
A small coffee with no creamer and no sweetener is $1.

A large coffee with non-dairy creamer and sugar alternative is $3.

Write a **function that accepts size, creamer, and sweetener as parameters and returns the
formatted price of the coffee.** Explain your choice of formatting code. Keep in mind that the
code you write will need to be maintained over time and you’re looking to make that
maintenance easy.
