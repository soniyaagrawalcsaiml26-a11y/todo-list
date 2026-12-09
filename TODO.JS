function handleSubmit(event) {
    event.preventDefault();

    // Get input value
    let taskInput = document.getElementById("task");
    let task = taskInput.value.trim();

    // Check empty input
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create new list item
    let li = document.createElement("li");

    li.textContent = task;

    // Add task to list
    let list = document.getElementById("list");
    list.appendChild(li);

    // Clear input
    taskInput.value = "";
}