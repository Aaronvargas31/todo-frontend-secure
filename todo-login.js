function loginUser() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();


    if (!username) {
        displayError('Username is required. ');
        usernameInput.focus();
        return;
    }

    if (!password) {
        displayError('Password is required. ');
        passwordInput.focus();
        return;
    }

    try {

        var xhr = new XMLHttpRequest();
        xhr.open("POST", "/todoapi/users/login", true);
        xhr.setRequestHeader(
            'Authorization',
            'Basic ' + btoa(username + ':' + password)
        );

        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {


                const token = JSON.parse(this.responseText).token;
                localStorage.setItem('token', token);
                console.log('login successful');
                
                window.location.href = "todo-list.html";
            } else if (xhr.readyState === 4) {
                const responseJson = JSON.parse(this.responseText);

                const errorMessage = ''
                    + this.status
                    + ' - ' + this.statusText
                    + ': ' + responseJson.message;
                displayError(errorMessage);
                console.log(errorMessage);
            }
        };

        xhr.send();

    } catch (error) {
        console.error('Error during login:', error);
        displayError('An error occurred. Please try again.');

    }

}

function displayError (message) {
    const errorMessageElement = document.getElementById('page-error-message');
    errorMessageElement.textContent = message;
    errorMessageElement.style.display = 'block';
}