// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract FarmFundr {
    struct Project {
        address payable farmer;
        string name;
        string description;
        uint goal;
        uint raised;
        bool completed;
        mapping(address => uint) investors;
    }

    uint public projectCount;
    mapping(uint => Project) public projects;

    event ProjectCreated(uint indexed projectId, string name, uint goal);
    event Funded(uint indexed projectId, address investor, uint amount);
    event Completed(uint indexed projectId, uint totalRaised);

    function createProject(string memory _name, string memory _desc, uint _goal) public {
        projectCount++;
        Project storage p = projects[projectCount];
        p.farmer = payable(msg.sender);
        p.name = _name;
        p.description = _desc;
        p.goal = _goal;
        p.raised = 0;
        emit ProjectCreated(projectCount, _name, _goal);
    }

    function fundProject(uint _id) public payable {
        Project storage p = projects[_id];
        require(msg.value > 0, "Amount must be > 0");
        require(!p.completed, "Project already completed");

        p.farmer.transfer(msg.value);
        p.raised += msg.value;
        p.investors[msg.sender] += msg.value;
        emit Funded(_id, msg.sender, msg.value);

        if (p.raised >= p.goal) {
            p.completed = true;
            emit Completed(_id, p.raised);
        }
    }
}
