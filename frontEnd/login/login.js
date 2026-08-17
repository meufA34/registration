let accounts = [];
fetch('http://localhost:3000/api/accounts').then(res => res.json()).then(data => {
    accounts = data.accounts;
    console.log('accounts looded');
}).catch(err => console.log('error: ', err));


document.getElementById('sign_inBtn').addEventListener('click', (event) => {
    event.preventDefault();
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    // email checking
        // email exist
            // if the password is the same
            // if the password is not the same
        // email doesn't exist
            // don't check the password
    let emailExist = false;
    let letter_email = document.getElementById('warning_phrase1');
    if(email.value.trim().length === 0){
        letter_email.innerText = 'please enter your email';
        letter_email.style.display = 'block';
    }
    //else{
    //     letter_email.innerText = 'email does not exist';
    // }
    let temp_forPass;
    for(let index = 0; index < accounts.length; index++){
        if(accounts[index].email === email.value){
            emailExist = true;
            temp_forPass = index;
            break;
        }
    }
    if(!emailExist){
        letter_email.style.display = 'block';
    }

    

    // password checking
        // if there is no password
        // if the password is wrong
    let letter_password = document.getElementById('warning_phrase2');
    if(password.value.trim().length === 0){
        letter_password.innerText = 'please enter your password';
        letter_password.style.display = 'block';
    }
    // else{
    //     letter_password.innerText = 'Wrong password';
    //     letter_password.style.display = 'none';
    // }
    if(password.value === accounts[temp_forPass].password){
        alert("you've registered");
    }
})





console.log('script loaded (login.js)');
/*
TODO:
chick if the email exist
chick if the password right to the email



*/