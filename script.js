
// Get the input elements
const roleInput = document.getElementById("role");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const formatInput = document.getElementById("format");

// Get the output box
const outputBox = document.getElementById("output");

// Get the buttons
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");


// Generate Prompt Button
generateBtn.addEventListener("click", function () {

    // Get values from input fields
    const role = roleInput.value.trim();
    const task = taskInput.value.trim();
    const context = contextInput.value.trim();
    const constraints = constraintsInput.value.trim();
    const format = formatInput.value.trim();

    // Check if Role and Task are entered
    if (role === "" || task === "") {
        alert("Please enter at least the Role and Task.");
        return;
    }

    // Create the prompt
    let prompt = "";

    prompt += role + "\n\n";
    prompt += "Task:\n" + task + "\n\n";

    // Add Context if provided
    if (context !== "") {
        prompt += "Context:\n" + context + "\n\n";
    }

    // Add Constraints if provided
    if (constraints !== "") {
        prompt += "Constraints:\n" + constraints + "\n\n";
    }

    // Add Output Format if provided
    if (format !== "") {
        prompt += "Output Format:\n" + format;
    }

    // Display the generated prompt
    outputBox.value = prompt.trim();

});


// Copy Prompt Button
copyBtn.addEventListener("click", async function () {

    // Check if a prompt is available
    if (outputBox.value.trim() === "") {
        alert("Please generate a prompt first.");
        return;
    }

    // Copy prompt to clipboard
    try {
        await navigator.clipboard.writeText(outputBox.value);
        alert("Prompt copied successfully!");
    } catch (error) {
        // Fallback copy method if clipboard access fails
        outputBox.select();
        document.execCommand("copy");
        alert("Prompt copied!");
    }

});


// Clear All Button
clearBtn.addEventListener("click", function () {

    // Clear all input fields
    roleInput.value = "";
    taskInput.value = "";
    contextInput.value = "";
    constraintsInput.value = "";
    formatInput.value = "";

    // Clear generated prompt
    outputBox.value = "";

});
