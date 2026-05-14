
const task = document.getElementById('task');
const add = document.getElementById('add');
const errormessage = document.getElementById('errormessage');
const tolist = document.getElementById('tolist');

add.addEventListener('click', function() {
    // 1. Validation Check
    if (task.value.trim() === "") {
        errormessage.textContent = 'Please type your task';
        errormessage.style.color = 'red';
        return; // Stops execution if input is empty
    }

    // 2. Clear error message if input is valid
    errormessage.textContent = '';

    // 3. Create List Item (li)
    const li = document.createElement('li');
    
    // 4. Create text node for the task content
    const taskText = document.createTextNode(task.value);
    li.appendChild(taskText);

    // 5. Create Delete Button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    
    // 6. Add click event to Delete Button
    deleteBtn.addEventListener('click', function() {
        tolist.removeChild(li);
    });

    // 7. Assemble elements and clear input
    li.appendChild(deleteBtn);
    tolist.appendChild(li);
    task.value = ""; // Clear input field
});

