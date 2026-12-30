# IPv4 planning labs

Three offline CCNA practice tools for sizing a LAN, finding usable addresses and allocating variable-length subnets inside a documentation network.

## Run locally

Download the repository, extract it and open `index.html` in a modern browser. No install or account is needed for the browser examples.

## Examples

- [IPv4 subnet calculator](ipv4-subnet-calculator.html)
- [VLSM subnet planner](subnet-planner.html)
- [LAN capacity](lan-capacity.html)

## Scope

This public portfolio edition demonstrates selected interactions with sample data. Some examples were rebuilt for offline use. External integrations, customer records and production settings are excluded.

Muhammad Hammad Ali

## More code

[C++ subnet exercise](subnet.cpp) reconstructs the IPv4 exercise for the 192.0.2.0 documentation block. Compile with `g++ -std=c++17 subnet.cpp -o subnet` and enter a prefix from 24 through 30. For 26 the last usable address ends in 62.
