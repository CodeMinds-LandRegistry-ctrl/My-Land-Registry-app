// Paste your contract ABI and address here after deployment:
let contractAbi = [
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "landId",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "location",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "documentHash",
				"type": "string"
			}
		],
		"name": "registerLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "landId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "landId",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "newHash",
				"type": "string"
			}
		],
		"name": "updateDocumentHash",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "landId",
				"type": "uint256"
			}
		],
		"name": "getLandDetails",
		"outputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "location",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "documentHash",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "exists",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];      // <---- Replace later
let contractAddress = "0x413ab8f2f3f8532364e26f50bb61a73b5b56f790";  // <---- Replace later

let contract;
let signer;
let userAccount;

// Connect Metamask

// async function connectWallet() {
// if (window.ethereum) {
//     web3 = new Web3(window.ethereum);
//     const accounts = await ethereum.request({ method: "eth_requestAccounts" });
//     userAccount = accounts[0];
//     document.getElementById("walletAddress").innerText = "Connected: " + userAccount;

//     contract = new ethers.Contract(contractAddress, contractABI, signer);
// } 
// else {
//     alert("Please install Metamask!");
// }

// }
// document.getElementById("connectBtn").addEventListener("click", connectWallet);

document.getElementById("connectBtn").addEventListener("click", async (e) => {
	if (window.ethereum) {
        const provider = new ethers.providers.Web3Provider(window.ethereum);

        await provider.send("eth_requestAccounts", []);

        signer = provider.getSigner();
        userAccount = await signer.getAddress();

        document.getElementById("walletAddress").innerText =
            "Connected: " + userAccount;

        contract = new ethers.Contract(contractAddress, contractAbi, signer);

        console.log("Wallet connected successfully");
		alert("MetaMasl Wallet connected successfully !")
    } else {
        alert("Please install Metamask!");
    }
})

// Register land
// document.getElementById("registerForm").addEventListener("submit", async (e) => {
// e.preventDefault();

document.getElementById("registerForm").addEventListener("submit", async (e) => {
	e.preventDefault();

	let landId = document.getElementById("landId").value;
	let location = document.getElementById("location").value;
	let documentHash = document.getElementById("docHash").value;

	try {
        const tx = await contract.registerLand(landId, location, documentHash);
        await tx.wait();
        alert("Land Registered Successfully!");
    } catch (error) {
        console.error(error);
        alert("Transaction failed.");
    }

	// contract.methods.registerLand(id, location, hash)
	//     .send({ from: userAccount })
    //    .then(() => alert("Land Registered Successfully"));
})

// Transfer land
// document.getElementById("transferForm").addEventListener("submit", async (e) => {
// e.preventDefault();

// let landId = document.getElementById("transferLandId").value;
// let newOwner = document.getElementById("newOwner").value;

// contract.transferLand(landId, newOwner)
//     .send({ from: userAccount })
//     .then(() => alert("Ownership Transferred"));

// });

// Transfer land ownership
document.getElementById("transferForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const landId = document.getElementById("transferLandId").value;
    const newOwner = document.getElementById("newOwner").value;

    try {
        const tx = await contract.transferLand(landId, newOwner);
        console.log("Transaction sent:", tx.hash);

        await tx.wait();
        alert("Ownership transferred successfully!");
    } catch (error) {
        console.error(error);
        alert("Transaction failed. Check console.");
    }
});


// Get land details
// async function getLand() {
// let landId = document.getElementById("searchLandId").value;

// contract.getLandDetails(landId).call().then((data) => {
//     document.getElementById("landDetails").innerText =
//         "Owner: " + data.owner +
//         "\nLocation: " + data.location +
//         "\nDocument Hash: " + data.documentHash;
// });
// } 

// Fetch land details
document.getElementById("getLandBtn").addEventListener("click", getLand);
async function getLand() {
    const landId = document.getElementById("searchLandId").value;

    try {
        const data = await contract.getLandDetails(landId);

        document.getElementById("landDetails").innerText =
            "Owner: " + data.owner +
            "\nLocation: " + data.location +
            "\nDocument Hash: " + data.documentHash +
            "\nTimestamp: " + new Date(data.timestamp * 1000).toLocaleString() +
            "\nExists: " + data.exists;
    } catch (error) {
        console.error(error);
        alert("Query failed. Check console.");
    }
}

