//Function to replace the content and show output area. Called from HTML.
function replaceContent() {
	//declaring the variables
	let myRecipientName;
	// Declare variable for host name
	let myHostName;
	
	//setting the variable to the input field's id named recipient-input's value
	myRecipientName = document.getElementById("recipient-input").value;
	
	// Read the entry from the host-input field and store it in the host name variable
	myHostName = document.getElementById("host-input").value;

	//logging to devtools console
	console.log('Variable myRecipientName: ' + myRecipientName);
	
	// Log the value in the host name variable to the console
	console.log('Variable myHostName: ' + myHostName);
	
	//setting the HTML content in the span id recipient-placeholder with the recipient variable 
	document.getElementById("recipient-placeholder").innerHTML = myRecipientName;
	
	// Replace the host-placeholder text with the host's name
	document.getElementById("host-placeholder").innerHTML = myHostName;

	//make output area visible by removing hidden class
	document.getElementById("outputArea").classList.remove("hidden");
}