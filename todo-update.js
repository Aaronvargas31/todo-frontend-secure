let listID = urlParam("listID");
let encodedListName = urlParam("listName");
let listName = decodeURI(encodedListName);

const ITEM_STATE_IN_PROGRESS = "in-progress"
const ITEM_STATE_COMPLETE = "complete"
const ITEM_STATE_CANCELED = "canceled"

// console.log("listID: " + listID);
// console.log("encodedListName " + encodedListName);
// console.log("listName: " + listName);


function urlParam(name) {
    var results = new RegExp("[\?&]" + name + "=([^&]*)").exec(
        window.location.href
    );
    if (results == null) {
        return null;
    } else {
        return results[1] || 0;

    }

}




function updateList() {


    let listName = document.getElementById("listName").value;
    let jsonData = JSON.stringify(
        {

            "name": listName

        }
    );

    // console.log("listName: " + listName);

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            console.log("Delete success ");
            window.location.href = "todo-list.html";
        } else if (xmlhttp.readyState === 4) {
            console.log("Delete error, status: " + this.statusText);
            console.log("incoming Text " + this.responseText);
        }
    };
    xmlhttp.open("PUT", "/todoapi/lists/" + listID, true);
    xmlhttp.setRequestHeader("Content-Type", "application/json");
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    xmlhttp.send(jsonData);
}

function deleteList() {

    // alert("Delete list with id = " + id);

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            console.log("Delete success ");
            window.location.href = "todo-list.html";
        } else if (xmlhttp.readyState === 4) {
            console.log("Delete error " + this.statusText);
            console.log("incoming Text " + this.responseText);
        }
    };
    xmlhttp.open("DELETE", "/todoapi/lists/" + listID, true);
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    xmlhttp.send();
}

function goToList() {

    window.location.href = "todo-list.html";

    alert("GoTo Lists")


}


function saveListItemAtIndex(itemIndex) {

    alert('saveListItem() -- item Index= ' + itemIndex);

    let itemIdInputs = document.querySelectorAll('input[name="itemId"]');
    let itemNamesInputs = document.querySelectorAll('input[name="itemName"]');
    let itemDescriptionInputs = document.querySelectorAll('input[name="itemDescription"]');
    let itemStatesInputs = document.querySelectorAll('input[name="itemState"]');

    let itemId = itemIdInputs[itemIndex].value;
    let itemName = itemNamesInputs[itemIndex].value;
    let itemDescription = itemDescriptionInputs[itemIndex].value;
    let itemState = itemStatesInputs[itemIndex].value;

    let jsonDataString = JSON.stringify(

        {
            "name": itemName,
            "description": itemDescription,
            "state": itemState
        }
    );

    console.log('jsonDataString= ' + jsonDataString);
    console.log({
        "name": itemName,
        "description": itemDescription,
        "states": itemState
    });

    let theXmlHttpRequest = new XMLHttpRequest();

    theXmlHttpRequest.onreadystatechange = function () {

        if (this.readyState === 4 && this.status === 200) {
            console.log("Update success ");
            displayListItemTable();
            ///   window.location.href = "todo-list.html";
            /// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@################
        } else if (this.readyState === 4) {
            console.log("Update error status" + this.statusText);
            console.log(" Error response text " + this.responseText);
        }

    }

    theXmlHttpRequest.open('PUT', '/todoapi/lists/' + listID + '/items/' + itemId, true);
    theXmlHttpRequest.setRequestHeader("Content-Type", "application/json");
    theXmlHttpRequest.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    theXmlHttpRequest.send(jsonDataString);



}

function addListItemAtIndex(itemIndex) {

   // alert('saveListItem() -- item Index= ' + itemIndex);

    
    let itemNamesInputs = document.querySelectorAll('input[name="itemName"]');
    let itemDescriptionInputs = document.querySelectorAll('input[name="itemDescription"]');
    let itemStatesInputs = document.querySelectorAll('input[name="itemState"]');

    
    let itemName = itemNamesInputs[itemIndex].value;
    let itemDescription = itemDescriptionInputs[itemIndex].value;
    let itemState = itemStatesInputs[itemIndex].value;

    if (itemState.trim() ===  '') {

        itemState = ITEM_STATE_IN_PROGRESS;
        
    }

    let jsonDataString = JSON.stringify(

        {
            "name": itemName,
            "description": itemDescription,
            "state": itemState
        }
    );

    console.log('jsonDataString= ' + jsonDataString);
    console.log({
        "name": itemName,
        "description": itemDescription,
        "states": itemState
    });

    let theXmlHttpRequest = new XMLHttpRequest();

    theXmlHttpRequest.onreadystatechange = function () {

        if (this.readyState === 4 && this.status === 201) {
            console.log("Item Created successfully ");
            displayListItemTable();
            ///   window.location.href = "todo-list.html";
            /// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@################
        } else if (this.readyState === 4) {
            console.log("Error creating item -- status = " + this.statusText);
            console.log(" Error response text " + this.responseText);
        }

    }

    theXmlHttpRequest.open('POST', '/todoapi/lists/' + listID + '/items/', true);
    theXmlHttpRequest.setRequestHeader("Content-Type", "application/json");
    theXmlHttpRequest.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    theXmlHttpRequest.send(jsonDataString);



}

function deleteListItemAtIndex(itemIndex) {

    ///  alert('deleteListItem() -- item Index = ' + itemIndex);


    let itemIdInputs = document.querySelectorAll('input[name="itemId"]');

    let itemId = itemIdInputs[itemIndex].value;


    theXmlHttpRequest = new XMLHttpRequest();

    theXmlHttpRequest.onreadystatechange = function () {

        if (this.readyState === 4 && this.status === 200) {
            console.log("Delete success ");
            displayListItemTable();
            /// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@################
        } else if (this.readyState === 4) {
            console.log("Delete error " + this.statusText);
            console.log(" Error response text " + this.responseText);
        }

    }

    theXmlHttpRequest.open('DELETE', '/todoapi/lists/' + listID + '/items/' + itemId, true);
    theXmlHttpRequest.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    theXmlHttpRequest.send();


}



function displayListItemTable() {

    let theXmlHttpRequest = new XMLHttpRequest();

    theXmlHttpRequest.onreadystatechange = function () {
        if (theXmlHttpRequest.readyState === 4 && theXmlHttpRequest.status === 200) {


            let responseJson = JSON.parse(this.responseText);

            createListItemTableWithListItems(responseJson.items);

            return responseJson.items;
        }

    };

    theXmlHttpRequest.open("GET", "/todoapi/lists/" + listID + "/items", true);
    theXmlHttpRequest.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    theXmlHttpRequest.send();

}


function updateStateForItemStateAtIndex(itemIndex) {


    let itemIdInputs = document.querySelectorAll('input[name="itemId"]');
    let itemCheckBoxInputs = document.querySelectorAll('input[name="itemCheckbox"]');

    let itemId = itemIdInputs[itemIndex].value
    let itemState = (itemCheckBoxInputs[itemIndex].checked)
        ? ITEM_STATE_COMPLETE : ITEM_STATE_IN_PROGRESS;


    let jsonDataString = JSON.stringify(

        {
            "state": itemState
        }
    );

    let theXmlHttpRequest = new XMLHttpRequest();

    theXmlHttpRequest.onreadystatechange = function () {

        if (this.readyState === 4 && this.status === 200) {
            console.log("Updated State successfully ");

            let itemStatesInputs = document.querySelectorAll('input[name="itemState"]');
            itemStatesInputs[itemIndex].value = itemState;


            /// displayListItemTable();
            ///   window.location.href = "todo-list.html";
            /// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@################
        } else if (this.readyState === 4) {
            console.log("Error when updating STATE. status" + this.statusText);
            console.log(" Error response text " + this.responseText);
        }

    }

    theXmlHttpRequest.open('PUT', '/todoapi/lists/' + listID + '/items/' + itemId, true);
    theXmlHttpRequest.setRequestHeader("Content-Type", "application/json");
    theXmlHttpRequest.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    theXmlHttpRequest.send(jsonDataString);

}

function updateItemState(listID, itemId, itemState) {


    jsonDataString = JSON.stringify(
        {
            "state": itemState
        }
    );

    let theXmlHttpRequest = new XMLHttpRequest();

    theXmlHttpRequest.onreadystatechange = function () {

        if (this.readyState === 4 && this.status === 200) {
            console.log("Updated State successfully ");

            let itemStatesInputs = document.querySelectorAll('input[name="itemState"]');
            itemStatesInputs[itemIndex].value = itemState;


            /// displayListItemTable();
            ///   window.location.href = "todo-list.html";
            /// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@################
        } else if (this.readyState === 4) {
            console.log("Error when updating STATE. status" + this.statusText);
            console.log(" Error response text " + this.responseText);
        }

    }

    theXmlHttpRequest.open('PUT', '/todoapi/lists/' + listID + '/items/' + itemId, true);
    theXmlHttpRequest.setRequestHeader("Content-Type", "application/json");
    theXmlHttpRequest.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    theXmlHttpRequest.send(jsonDataString);


}


function updateItemStateTextAtIndex(itemIndex) {

    // let itemIdInputs = document.querySelectorAll('input[name="itemId"]');
    let itemStateInputs = document.querySelectorAll('input[name="itemState"]');
    let userInputItemState = itemStateInputs[itemIndex].value;

    switch (userInputItemState) {
        case ITEM_STATE_IN_PROGRESS:
        case ITEM_STATE_COMPLETE:
        case ITEM_STATE_CANCELED:
            break;
        default:
            document.getElementById('page-message').innerHTML = 'Invalid item state';
            itemStateInputs[itemIndex].focus();
            itemStateInputs[itemIndex].select();
            // alert("Invalid item state. Please enter one of the following: " + ITEM_STATE_IN_PROGRESS + ", " + ITEM_STATE_COMPLETE + ", " + ITEM_STATE_CANCELED); 
            //  itemStatesInputs[itemIndex].value = '';
            return;
    }

    //   let itemId = itemIdInputs[itemIndex].value;
    let itemStateCheckboxInputs = document.querySelectorAll('input[name="itemCheckbox"]');
    itemStateCheckboxInputs[itemIndex].checked = (userInputItemState === ITEM_STATE_COMPLETE);

}


function createListItemTableWithListItems(listItems) {

    // console.log("listItems = ");
    // console.log(listItems);


    let tableHtML
        = "<table class= 'center'>"
        + "<tr>"
        + "<th>Complete</th>"
        + "<th>Name</th>"
        + "<th>Description</th>"
        + "<th>State</th>"
        + "<th>Action</th>"
        + "</tr>";

    let isChecked = '';


    for (i = 0; i < listItems.length; i++) {



        // (use ternary assigment rathen tha if-else)
        isChecked = (listItems[i].state === ITEM_STATE_COMPLETE) ? 'checked' : '';


        tableHtML
            += '<tr>'

            + "<td><input type='checkbox' name='itemCheckbox' onclick='updateStateForItemStateAtIndex(" + i + ")' " + isChecked + "></td>"
            + "<td><input type='text' name='itemName' value='" + listItems[i].name + "'></td>"
            + "<td><input type='text' name='itemDescription' value='" + listItems[i].description + "'></td>"
            + "<td><input type='text' name='itemState' onblur='updateItemStateTextAtIndex(" + i + ")' value='" + listItems[i].state + "'></td>"
            + "<td>"
            + "<button onclick= 'saveListItemAtIndex(" + i + ")'>Save</button>"
            + "<button onclick= 'deleteListItemAtIndex(" + i + ")'>Delete</button>"
            + "<input type='hidden' name='itemId' value='" + listItems[i].id + "'>"
            + "</td>"
            + '</tr>';





    }



    tableHtML
        += '<tr>'

        + "<td><input type='checkbox' name='itemCheckbox' onclick='updateStateForItemStateAtIndex(" + i + ")'></td>"
        + "<td><input type='text' name='itemName' value=''></td>"
        + "<td><input type='text' name='itemDescription' value=''></td>"
        + "<td><input type='text' name='itemState' onblur='updateItemStateTextAtIndex(" + i + ")' value=''></td>"
        + "<td>"
        + "<button onclick= 'addListItemAtIndex(" + i + ")'>Add</button>"
        + "</td>"
        + '</tr>';

    tableHtML += "</table>"
    document.getElementById("div-todo-list-item-table").innerHTML = tableHtML;



}
document.onreadystatechange = function () {
    if (document.readyState === "complete") {

        document.getElementById("listName").value = listName;
        displayListItemTable();


    }
}