#include <iostream>
#include <cstdint>
int main(){
    int prefix;
    if(!(std::cin >> prefix) || prefix < 24 || prefix > 30){
        std::cerr << "Choose a prefix from 24 to 30.\n";
        return 1;
    }
    const auto count = std::uint32_t{1} << (32-prefix);
    std::cout << "Network 192.0.2.0/" << prefix << "\n"
              << "Usable 192.0.2.1 to 192.0.2." << count-2 << "\n"
              << "Broadcast 192.0.2." << count-1 << "\n";
}
