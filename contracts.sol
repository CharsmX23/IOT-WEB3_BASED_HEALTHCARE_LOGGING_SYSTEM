// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HealthData {
    struct Record {
        uint256 pulse;
        bool motion;
        uint256 timestamp;
    }

    Record[] public records;

    function storeData(uint256 _pulse, bool _motion) public {
        records.push(Record(_pulse, _motion, block.timestamp));
    }

    function getRecord(uint index) public view returns (uint256, bool, uint256) {
        Record memory r = records[index];
        return (r.pulse, r.motion, r.timestamp);
    }

    function getCount() public view returns (uint) {
        return records.length;
    }
}
