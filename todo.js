whenDocumentIsReady(doAllTheThings);

function whenDocumentIsReady(callback) {
    if (document.readyState === 'loading' || document.readyState === 'interactive') {
        document.addEventListener('DOMContentLoaded', callback);
    } else {
        callback();
    }

}


function doAllTheThings() {
    console.log('Doing all the things!!!!!');
    setPageHeaderDiv();
}


function getAuthHeaderWithBearerToken() {
    const token = localStorage.getItem("token");
    let authheader = "";
    if (token) {
        authheader = 'Bearer ' + token;
    }
    return authheader;
}


function setPageHeaderDiv() {

    console.log("Looking for #auth-div...");

    const authDiv = document.getElementById("auth-div");
    console.log("document.getElementById('auth-div') result: ", authDiv);

    if (authDiv) {
        setUserInfoInDiv(authDiv);
    } else {
        console.log("auth-div does not exist")
    }

}


function setUserInfoInDiv(authDiv) {

    // get the user info and populate the div.

    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/todoapi/users");
    xhr.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());

     
    xhr.onreadystatechange = function () {

        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                

                const responseJson = JSON.parse(this.responseText);
                const currentUser = responseJson.user;

                let userString =
                    'Hello, '
                    + currentUser.firstName
                    + ' ' + currentUser.lastName
                    + ' (' + currentUser.username + ')';
                let logoutbutton = '<button onclick="logout()">Logout</button>';
                authDiv.innerHTML = userString + '&nbsp; ' + logoutbutton;
            } else {
                authDiv.textContent = "User not logged in.";
                alert('User not logged in.');
                window.location.href="todo-login.html";
            }

        }
    };
    xhr.send();
}

function logout() {

    var xhr = new XMLHttpRequest();
        xhr.open("POST", "/todoapi/users/logout", true);
        xhr.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            console.log ("Logout success ");
            
            localStorage.removeItem('token');
            window.location.href = "todo-login.html";
        } else if ( xhr.readyState === 4) {
            
            const responseJson = JSON.parse(this.responseText);
            const errorMessage = ''
                + responseJson.status
                + ' - ' + responseJson.statusText
                + ': ' + responseJson.message;
            alert(errorMessage);
           
            console.log(errorMessage);
            console.log('username : ', xhr.data);

        }
    };

    xhr.send();

}