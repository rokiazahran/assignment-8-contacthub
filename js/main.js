// variables

var contactModel=document.getElementById('contactModal')
var formNameInput=document.getElementById('fullName')
var formPhoneInput=document.getElementById('phone')
var formEmailInput=document.getElementById('email')
var formAdressInput=document.getElementById('adress')
var formGroupInput=document.getElementById('group')
var formNoteInput=document.getElementById('note')

var formFavoriteInput = document.getElementById('favorite')
var formEmergencyInput = document.getElementById('emergency')
var editIndex = null;

var formList=[]


if (localStorage.getItem('myForm')){
    formList= JSON.parse(localStorage.getItem('myForm'))
    
    }




// functions
function showModel(){
    contactModal.style.display = 'flex';

    var saveButton = document.querySelector('.save-btn');

    saveButton.textContent = 'Save';
    saveButton.onclick = saveContact;
    contactModel.style.display="flex";
}

function closeModel(){
    contactModel.style.display="none";
}

function saveContact(){
    var form={
        name:formNameInput.value,
        phone:formPhoneInput.value,
        email:formEmailInput.value,
        adress:formAdressInput.value,
        group:formGroupInput.value,
        note:formNoteInput.value,
        favorite: formFavoriteInput.checked,
        emergency: formEmergencyInput.checked

    }
    formList.push(form)
    localStorage.setItem('myForm',JSON.stringify(formList))
    
    displayForm();
    displayFavorites();
    displayEmergency();
    updateStatus();
    closeModel();

    Swal.fire({
        title: "Good job!",
        text: "Contact added successfully",
        icon: "success"
    });
}


function addFavorite(index){
    if (formList[index].favorite == true) {

        formList[index].favorite = false;}
    else {
        formList[index].favorite = true;
    }

    localStorage.setItem('myForm', JSON.stringify(formList));

    
    displayForm();
    displayFavorites();
    updateStatus();

}


function addEmergency(index) {

    if (formList[index].emergency == true) {
        formList[index].emergency = false;
    } else {
        formList[index].emergency = true;
    }

    localStorage.setItem('myForm', JSON.stringify(formList));

    displayForm();
displayEmergency();
updateStatus();
}




function displayForm() {

    var cartona = '';

    if (formList.length == 0) {

        cartona = `
            <div class="empty-state">
                <h5>No contacts found</h5>
                <p>Try adding a new contact</p>
            </div>
        `;

    } else {

        for (var i = 0; i < formList.length; i++) {

           
            var name = formList[i].name;
            var initials = name.charAt(0);
            var spaceIndex = name.indexOf(' ');

            if (spaceIndex !== -1) {
                initials += name.charAt(spaceIndex + 1);
            }

            initials = initials.toUpperCase();

            cartona += `

                <div class="contact-card">

                    <!-- Card Body -->
                    <div class="card-content">

                        <!-- Header -->
                        <div class="card-header-info">

                            <div class="avatar">

                                ${initials}

                                ${formList[i].favorite ? `
                                    <span class="badge-star">
                                        <i class="fa-solid fa-star"></i>
                                    </span>
                                ` : ''}

                                ${formList[i].emergency ? `
                                    <span class="badge-heart">
                                        <i class="fa-solid fa-heart-pulse"></i>
                                    </span>
                                ` : ''}

                            </div>

                            <div class="profile-info">

                                <h2>${formList[i].name}</h2>

                                <div class="phone">
                                    <span class="icon-box phone-icon">
                                        <i class="fa-solid fa-phone"></i>
                                    </span>

                                    <span>${formList[i].phone}</span>
                                </div>

                            </div>

                        </div>

                        <!-- Email -->
                        ${formList[i].email ? `
                            <div class="info-row">
                                <span class="icon-box email-icon">
                                    <i class="fa-solid fa-envelope"></i>
                                </span>

                                <span>${formList[i].email}</span>
                            </div>
                        ` : ''}

                        <!-- Address -->
                        ${formList[i].adress ? `
                            <div class="info-row">
                                <span class="icon-box location-icon">
                                    <i class="fa-solid fa-location-dot"></i>
                                </span>

                                <span>${formList[i].adress}</span>
                            </div>
                        ` : ''}

                        <!-- Tags -->
                        <div class="tags">

                            ${formList[i].group ? `
                                <span class="tag friends">
                                    ${formList[i].group}
                                </span>
                            ` : ''}

                            ${formList[i].favorite ? `
                                <span class="tag favorite">
                                    <i class="fa-solid fa-star"></i>
                                    Favorite
                                </span>
                            ` : ''}

                            ${formList[i].emergency ? `
                                <span class="tag emergency">
                                    <i class="fa-solid fa-heart-pulse"></i>
                                    Emergency
                                </span>
                            ` : ''}

                        </div>

                    </div>

                    <!-- Footer -->
                    <div class="card-footer-custom">

                        <div class="footer-actions">

                            <a href="tel:${formList[i].phone}"
                               class="action-btn call-btn">
                                <i class="fa-solid fa-phone"></i>
                            </a>

                            ${formList[i].email ? `
                                <a href="mailto:${formList[i].email}"
                                   class="action-btn email-btn">
                                    <i class="fa-solid fa-envelope"></i>
                                </a>
                            ` : ''}

                        </div>

                        <div class="footer-actions">

                            <button onclick="addFavorite(${i})"
                                    class="action-btn favorite-btn">
                                <i class="fa-solid fa-star"></i>
                            </button>

                            <button onclick="addEmergency(${i})"
                                    class="action-btn emergency-btn">
                                <i class="fa-solid fa-heart-pulse"></i>
                            </button>

                            <button onclick="editContact(${i})" class="action-btn edit-btn">
                                <i class="fa-solid fa-pen"></i>
                            </button>

                            <button onclick="deleteContact(${i})" class="action-btn delete-btn">
                                <i class="fa-solid fa-trash"></i>
                            </button>

                        </div>

                    </div>

                </div>

            `;
        }
    }

    document.getElementById('displayBody').innerHTML = cartona;
}




function displaySearch(list) {

    var cartona = '';

    if (list.length == 0) {

        cartona = `
            <div class="empty-state">
                <h5>No contacts found</h5>
                <p>Try adding a new contact</p>
            </div>
        `;

    } else {

        for (var i = 0; i < list.length; i++) {

           
            var name = list[i].name;
            var initials = name.charAt(0);
            var spaceIndex = name.indexOf(' ');

            if (spaceIndex !== -1) {
                initials += name.charAt(spaceIndex + 1);
            }

            initials = initials.toUpperCase();

            cartona += `

                <div class="contact-card">

                    <!-- Card Body -->
                    <div class="card-content">

                        <!-- Header -->
                        <div class="card-header-info">

                            <div class="avatar">

                                ${initials}

                                ${list[i].favorite ? `
                                    <span class="badge-star">
                                        <i class="fa-solid fa-star"></i>
                                    </span>
                                ` : ''}

                                ${list[i].emergency ? `
                                    <span class="badge-heart">
                                        <i class="fa-solid fa-heart-pulse"></i>
                                    </span>
                                ` : ''}

                            </div>

                            <div class="profile-info">

                                <h2>${list[i].name}</h2>

                                <div class="phone">
                                    <span class="icon-box phone-icon">
                                        <i class="fa-solid fa-phone"></i>
                                    </span>

                                    <span>${list[i].phone}</span>
                                </div>

                            </div>

                        </div>

                        <!-- Email -->
                        ${list[i].email ? `
                            <div class="info-row">
                                <span class="icon-box email-icon">
                                    <i class="fa-solid fa-envelope"></i>
                                </span>

                                <span>${list[i].email}</span>
                            </div>
                        ` : ''}

                        <!-- Address -->
                        ${list[i].adress ? `
                            <div class="info-row">
                                <span class="icon-box location-icon">
                                    <i class="fa-solid fa-location-dot"></i>
                                </span>

                                <span>${list[i].adress}</span>
                            </div>
                        ` : ''}

                        <!-- Tags -->
                        <div class="tags">

                            ${list[i].group ? `
                                <span class="tag friends">
                                    ${list[i].group}
                                </span>
                            ` : ''}

                            ${list[i].favorite ? `
                                <span class="tag favorite">
                                    <i class="fa-solid fa-star"></i>
                                    Favorite
                                </span>
                            ` : ''}

                            ${list[i].emergency ? `
                                <span class="tag emergency">
                                    <i class="fa-solid fa-heart-pulse"></i>
                                    Emergency
                                </span>
                            ` : ''}

                        </div>

                    </div>

                    <!-- Footer -->
                    <div class="card-footer-custom">

                        <div class="footer-actions">

                            <a href="tel:${list[i].phone}"
                               class="action-btn call-btn">
                                <i class="fa-solid fa-phone"></i>
                            </a>

                            ${list[i].email ? `
                                <a href="mailto:${list[i].email}"
                                   class="action-btn email-btn">
                                    <i class="fa-solid fa-envelope"></i>
                                </a>
                            ` : ''}

                        </div>

                        <div class="footer-actions">

                            <button onclick="addFavorite(${i})"
                                    class="action-btn favorite-btn">
                                <i class="fa-solid fa-star"></i>
                            </button>

                            <button onclick="addEmergency(${i})"
                                    class="action-btn emergency-btn">
                                <i class="fa-solid fa-heart-pulse"></i>
                            </button>

                            <button onclick="editContact(${i})" class="action-btn edit-btn">
                                <i class="fa-solid fa-pen"></i>
                            </button>

                            <button onclick="deleteContact(${i})" class="action-btn delete-btn">
                                <i class="fa-solid fa-trash"></i>
                            </button>

                        </div>

                    </div>

                </div>

            `;
        }
    }

    document.getElementById('displayBody').innerHTML = cartona;
}


function displayFavorites() {

    var cartona = '';

    for (var i = 0; i < formList.length; i++) {

        if (formList[i].favorite == true) {

            var name = formList[i].name;

            var initials = name.charAt(0);

            var spaceIndex = name.indexOf(' ');

            if (spaceIndex !== -1) {
                initials += name.charAt(spaceIndex + 1);
            }

            initials = initials.toUpperCase();

            cartona += `
                <div class="favorite-item">

                    <div class="favorite-avatar">
                        ${initials}
                    </div>

                    <div class="favorite-info">
                        <h3>${formList[i].name}</h3>
                        <p>${formList[i].phone}</p>
                    </div>

                    <a href="tel:${formList[i].phone}"
                       class="favorite-call">
                        <i class="fa-solid fa-phone"></i>
                    </a>

                </div>
            `;
        }
    }

    if (cartona == '') {
        cartona = `
            <div class="favorites-empty">
                <i class="fa-regular fa-star"></i>
                <p>No favorites yet</p>
            </div>
        `;
    }

    document.getElementById('favoritesList').innerHTML = cartona;
}



function displayEmergency() {

    var cartona = '';

    for (var i = 0; i < formList.length; i++) {

        if (formList[i].emergency == true) {

            var name = formList[i].name;

            var initials = name.charAt(0);

            var spaceIndex = name.indexOf(' ');

            if (spaceIndex !== -1) {
                initials += name.charAt(spaceIndex + 1);
            }

            initials = initials.toUpperCase();

            cartona += `
                <div class="emergency-item">

                    <div class="emergency-avatar">
                        ${initials}
                    </div>

                    <div class="emergency-info">
                        <h3>${formList[i].name}</h3>
                        <p>${formList[i].phone}</p>
                    </div>

                    <a href="tel:${formList[i].phone}"
                       class="emergency-call">
                        <i class="fa-solid fa-phone"></i>
                    </a>

                </div>
            `;
        }
    }

    if (cartona == '') {
        cartona = `
            <div class="emergency-empty">
                <i class="fa-regular fa-heart"></i>
                <p>No emergency contacts</p>
            </div>
        `;
    }

    document.getElementById('emergencyList').innerHTML = cartona;
}




function updateStatus() {

    var allContacts = formList.length;
    var favorites = 0;
    var emergency = 0;

    for (var i = 0; i < formList.length; i++) {

        if (formList[i].favorite == true) {
            favorites++;
        }

        if (formList[i].emergency == true) {
            emergency++;
        }
    }

    document.getElementById('allContactsCount').innerHTML = allContacts;

    document.getElementById('favoritesCount').innerHTML = favorites;

    document.getElementById('emergencyCount').innerHTML = emergency;
}

function deleteContact(index) {

    formList.splice(index, 1);

    localStorage.setItem('myForm', JSON.stringify(formList));

    displayForm();
    displayFavorites();
    displayEmergency();
    updateStatus();

}

 
function editContact(index) {

    editIndex = index;

    fullName.value = formList[index].name;
    phone.value = formList[index].phone;
    email.value = formList[index].email;
    adress.value = formList[index].adress;
    group.value = formList[index].group;
    note.value = formList[index].note;

    favorite.checked = formList[index].favorite;
    emergency.checked = formList[index].emergency;

    showModel();

    var saveButton = document.querySelector('.save-btn');

    saveButton.textContent = 'Update';
    saveButton.onclick = updateContact;

}



function updateContact() {

    formList[editIndex] = {
        name: fullName.value,
        phone: phone.value,
        email: email.value,
        adress: adress.value,
        group: group.value,
        note: note.value,
        favorite: favorite.checked,
        emergency: emergency.checked
    };

    localStorage.setItem('myForm', JSON.stringify(formList));

    displayForm();
    displayFavorites();
    displayEmergency();
    updateStatus();

    editIndex = null;

    closeModel();

    Swal.fire({
        title: "Updated!",
        text: "Contact updated successfully",
        icon: "success"
    });

}



function searchContacts() {

    var searchValue = document.getElementById('searchInput').value.toLowerCase();

    var searchList = formList.filter(function(contact) {
        return contact.name.toLowerCase().includes(searchValue);
    });

    displaySearch(searchList);
}



function deleteContact(index) {

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            formList.splice(index, 1);

            localStorage.setItem("myForm", JSON.stringify(formList));

            displayForm();

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success"
            });
        }
    });
}


displayForm();
displayFavorites();
displayEmergency();
updateStatus();