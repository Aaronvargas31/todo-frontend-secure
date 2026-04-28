// alert('todo-add-user.js loaded' );



function addUser() {
    
    console.log("Hello, world!");
    const firstName = document.getElementById("firstName").value.trim(); //this is for github 8B
    const lastName = document.getElementById("lastName").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessageElement = document.getElementById("page-error-message");

    errorMessageElement.textContent = "";

    if (!firstName) {
        errorMessageElement.textContent = "First name is required.";
        document.getElementById("firstName").focus();
        return;
    }

    if (!lastName) {
        errorMessageElement.textContent = "Last Name is required.";
        document.getElementById("lastName").focus();
        return;
    }

    if (!username) {
        errorMessageElement.textContent = "Username is required.";
        document.getElementById("username").focus();
        return;
    }

    if (!password) {
        errorMessageElement.textContent = "Password required.";
        document.getElementById("password").focus();
        return;
    }

    // Create the user object to send to the bakcend API.
    const userData = {
        firstName: firstName,
        lastName: lastName,
        username: username,
        password: password
    };

    // send the user data to the backend API to create the user.

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/todoapi/users");
    xhr.setRequestHeader("Content-Type", "application/json");
    
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
            // Was a user successfully created ?
            if (xhr.status === 201) {
                // Upon successful creation of a user, the todo backend acttually.
                // logins the user in a returns a token in a response body.
                // Store the token and redirect to the todo list page.
                const responseJson = JSON.parse(this.responseText);
                const token = responseJson.token;
                localStorage.setItem('token', token);
                console.log('User created and logged in successfully');
                // will this page get the token in localStorage before the redirect to the List
                window.location.href = "todo-list.html";
            } else {
                //
                const responseJson = JSON.parse(this.responseText);
                const errorMessage = ''  //
                    + this.status
                    + ' - ' + this.statusText
                    + ': ' + responseJson.Message;
                console.log(errorMessage);
                errorMessageElement.textContent = errorMessage;
            }


        }
    };

    xhr.send(JSON.stringify(userData));


}