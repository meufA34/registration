// get all the accoutns from the database (using fetch)
let accounts = [];
fetch('http://localhost:3000/api/accounts').then(res => res.json()).then(data => {
    accounts = data.accounts;
    console.log('accounts looded');
}).catch(err => console.log('error: ', err));


// 'sign up' button
document.getElementById('submit_button').addEventListener('click', (e) => {
    e.preventDefault(); // stop the form from submitting normally
    // name logic conditions
        // just letters

    let nameOk = false;
    const name = document.getElementById('name');
    const letter_name = document.getElementById('warning_phrase1');
    if(/^[A-Za-z]+$/.test(name.value)){ // maybe it's not ok with space
        letter_name.style.display = 'none';
        nameOk = true;
    }else{
        letter_name.style.display = 'block';
    }

    // Email logic conditions
        // real email
        // do not exist in the db before
    let emailOk = false;
    const email = document.getElementById('email');
    const letter_email = document.getElementById('warning_phrase2');
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
        emailOk = true;
        letter_email.style.display = 'none';
    }else{
        letter_email.style.display = 'block';
    }
    if(emailOk){
        for(let index = 0; index < accounts.length; index++){
            if(accounts[index].email === email.value){
                emailOk = false;
                letter_email.innerText = 'email already exists';
                letter_email.style.display = 'block';
                break;
            }
        }
    }
    if(emailOk){
        letter_email.style.display = 'none';
        letter_email.innerText = 'wrong email';
    }

    // password logic conditions
        // at least 7 letters and numbers - countCh
        // at least 1 number - cuontNum
        // do not exist in the db before
    
    const password = document.getElementById('password');
    const letter_password = document.getElementById('warning_phrase3');
    let countCh = 0; let countNum = 0;
    for(let index = 0; index < password.value.length; index++){
        const ch = password.value[index];
        if(ch >= '0' && ch <= '9'){
            countNum++;
        }
        if((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <='Z')){
            countCh++;
        }
    }
    let passwordOk = countNum >= 1 && countCh >= 7;
    if(!passwordOk){
        letter_password.style.display = 'block';
    }else{
        letter_password.style.display = 'none';
    }


    // confirm password
        // the same password
    const confirmPassword = document.getElementById('confirm-password');
    const letter_confirmPassword = document.getElementById('warning_phrase4');
    let confirmPasswordOk = confirmPassword.value === password.value;
    if(!confirmPasswordOk){
        letter_confirmPassword.style.display = 'block';
    }else{
        letter_confirmPassword.style.display = 'none';
    }


    // send the data to the api if all the booleans are true
    if(nameOk && emailOk && passwordOk && confirmPasswordOk){
        fetch('http://localhost:3000/api/accounts/signup', {
            method: 'POST',
            headers: {'Content-type': 'application/json'},
            body: JSON.stringify({
                name: name.value,
                email: email.value,
                password: password.value
            })
        }).then(res => res.json()).then(data => {
            console.log('success: ', data);
            alert(data.success ? "you've registered!" : data.message);
        }).catch(err => console.log('error: ', err));
    }








})




console.log('script loaded (signup.js)');
/*







*/