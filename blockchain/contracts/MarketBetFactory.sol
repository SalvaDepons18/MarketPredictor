// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./MarketBet.sol";

contract MarketBetFactory {
    event MarketBetCreated(address indexed owner, address marketAddress, string prediction, uint finalDate);

    address[] public allMarkets;
    mapping(address => address[]) public userMarkets;

    function createMarket(string memory _prediction, uint _finalDate) external returns (address) {
        MarketBet newMarket = new MarketBet(msg.sender, _prediction, _finalDate);
        allMarkets.push(address(newMarket));
        userMarkets[msg.sender].push(address(newMarket));

        emit MarketBetCreated(msg.sender, address(newMarket), _prediction, _finalDate);
        return address(newMarket);
    }

    function getAllMarkets() external view returns (address[] memory) {
        return allMarkets;
    }

    function getUserMarkets(address _user) external view returns (address[] memory) {
        return userMarkets[_user];
    }
}