// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

/// @title Land Registry (User-controlled)
/// @notice Simple land registry where users register land and control transfers. No admin role.
contract LandRegistry {

    struct Land {
        uint256 id;
        address owner;
        string location;     // e.g., "Village X, Plot 123"
        string documentHash; // e.g., IPFS hash or document fingerprint
        uint256 timestamp;   // registration timestamp
        bool exists;
    }

    // landId -> Land
    mapping(uint256 => Land) private lands;

    // Events
    event LandRegistered(uint256 indexed landId, address indexed owner, uint256 timestamp);
    event OwnershipTransferred(uint256 indexed landId, address indexed from, address indexed to);
    event DocumentHashUpdated(uint256 indexed landId, address indexed owner, string newHash);

    /// @notice Register a new land record. The caller becomes the owner.
    /// @param landId Unique numeric ID for the land (choose a scheme in frontend).
    /// @param location Human-readable location / survey number
    /// @param documentHash Hash of supporting document (e.g., IPFS CID)
    function registerLand(
        uint256 landId,
        string calldata location,
        string calldata documentHash
    ) external {
        require(!lands[landId].exists, "Land already registered");
        require(landId != 0, "landId cannot be 0");

        lands[landId] = Land({
            id: landId,
            owner: msg.sender,
            location: location,
            documentHash: documentHash,
            timestamp: block.timestamp,
            exists: true
        });

        emit LandRegistered(landId, msg.sender, block.timestamp);
    }

    /// @notice Transfer ownership of a land to a new owner. Only current owner can call.
    /// @param landId ID of the land
    /// @param newOwner Address of the new owner
    function transferLand(uint256 landId, address newOwner) external {
        require(lands[landId].exists, "Land not registered");
        require(msg.sender == lands[landId].owner, "Only owner can transfer");
        require(newOwner != address(0), "Invalid new owner");

        address previousOwner = lands[landId].owner;
        lands[landId].owner = newOwner;

        emit OwnershipTransferred(landId, previousOwner, newOwner);
    }

    /// @notice Update the document hash (e.g., when uploading new proof). Only owner can call.
    /// @param landId ID of the land
    /// @param newHash New document hash
    function updateDocumentHash(uint256 landId, string calldata newHash) external {
        require(lands[landId].exists, "Land not registered");
        require(msg.sender == lands[landId].owner, "Only owner can update document");

        lands[landId].documentHash = newHash;
        emit DocumentHashUpdated(landId, msg.sender, newHash);
    }

    /// @notice Get land details for a landId
    /// @param landId ID of the land
    /// @return owner Owner address
    /// @return location Land location string
    /// @return documentHash Hash of stored document
    /// @return timestamp Registration time
    /// @return exists True if record exists
    function getLandDetails(uint256 landId)
    public
    view
    returns (
       address owner,
        string memory location,
        string memory documentHash,
        uint256 timestamp,
        bool exists
    )
    {

    Land memory land = lands[landId];
    return (
       land.owner,
        land.location,
        land.documentHash,
        land.timestamp,
        land.exists
    );
    }
}



    