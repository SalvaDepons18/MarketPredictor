// SPDX-License-Identifier: MIT
// Juan Salvador Depons (303738)

pragma solidity ^0.8.19; 

contract MarketBet {
    address public owner; // Creador de la prediccion o apuesta
    string public prediction; // Descripcion de la prediccion
    uint public finalDate; // Fecha tope hasta la cual se pueden realizar apuestas
    uint8 public outcome; // Resultado de la prediccion 0-Sin resultado aun, 1-Resultado true, 2-Resultado false
    uint public totalYes; // Cantidad de ETH apostado a que la prediccion resulta true
    uint public totalNo; // Cantidad de ETH apostado a que la prediccion resulta false
    uint public amountVoteYes; // Cantidad de personas que apostaron true
    uint public amountVoteNo; // Cantidad de personas que apostaron false
    mapping(address => uint) public amountBetByAddress; // Cantidad de ETH apostado por usuario
    mapping(address => uint) public registryByAddress; 
    // Registro de usuarios 0-No apostador, 1-Apostador por true, 2- Apostador por false, 3-Apostado y Reclamado
    // Lo hago de esta forma para no tener que hacer varios maps y ahorrar memoria

    // Exeptions personalizadas
    error ZeroAmount();
    error BettingClosed();
    error NotOwner();
    error BetStillInProgress();
    error AlreadyResolved();
    error InvalidOutcome();
    error BetNotResolved();
    error NoRewardEarned();
    error NotBetsWerePlaced();
    error AlreadyClaimed();

    constructor(address _creator, string memory _prediction, uint _finalDate) {
        owner = _creator;
        prediction = _prediction;
        finalDate = _finalDate;
    }

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    function placeBet(bool _prediction) external payable {
        if (msg.value == 0) revert ZeroAmount();
        if (block.timestamp > finalDate) revert BettingClosed();
        if (outcome != 0) revert BettingClosed();

        amountBetByAddress[msg.sender] += msg.value;
        if (_prediction) {
            totalYes += msg.value;
            amountVoteYes++;
            registryByAddress[msg.sender] = 1;
            return;
        }
        totalNo += msg.value;
        amountVoteNo++;
        registryByAddress[msg.sender] = 2;
    }
    
    function setOutcome(uint8 _outcome) external onlyOwner{
        if (block.timestamp < finalDate) revert BetStillInProgress();
        if (outcome != 0) revert AlreadyResolved();
        if (_outcome != 1 && _outcome != 2) revert InvalidOutcome();
        outcome = _outcome;
    }

    function claimRewards() external{
        if (block.timestamp < finalDate) revert BetStillInProgress();
        if (outcome == 0) revert BetNotResolved();
        if (registryByAddress[msg.sender] != outcome) revert NoRewardEarned();
        if (registryByAddress[msg.sender] == 0) revert NotBetsWerePlaced();
        if (registryByAddress[msg.sender] == 3) revert AlreadyClaimed();
        
        registryByAddress[msg.sender] = 3;
        uint reward;
        if(outcome == 1){
            reward =  amountBetByAddress[msg.sender] + (totalNo/amountVoteYes);
        }else{
            reward =  amountBetByAddress[msg.sender] + (totalYes/amountVoteNo);
        }

        (bool success, ) = payable(msg.sender).call{value: reward}("");
        require(success, "Transfer failed");
    }

    function getTotals() external view returns (uint totalYesAmount, uint totalNoAmount) {
        return (totalYes, totalNo);
    }

    function getStatus() external view returns (string memory) {
        if (block.timestamp < finalDate) return "Apuestas abiertas";
        if (block.timestamp >= finalDate && outcome == 0) return "Apuestas cerradas, esperando confirmacion";
        if (outcome == 1) return "Prediccion Finalizada resultado: Verdadero";
        if (outcome == 2) return "Prediccion Finalizada resultado: Falso";
        return "Estado desconocido";  
    }

    receive() external payable {
        revert("Use placeBet() to send ETH");
    }

    fallback() external payable {
        revert("Invalid call");
    }
}