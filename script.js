

let eye = document.getElementById('eye')
let pass = document.getElementById('passInput')
eye.addEventListener('click', () => {

    if (pass.type == 'password') {
        pass.type = 'text'
        eye.style.color = 'red'
    }
    else {
        pass.type = 'password'
        eye.style.color = 'black'
    }
})

let user = document.getElementById("userInput")
let UC = document.getElementById("user-content")

user.addEventListener("focus", () => {
    user.classList.add('User')
    UC.innerHTML = 'username is required'
    UC.classList.add('UC')
    msg.innerHTML = ""
})

user.addEventListener("blur", () => {
    user.classList.remove("User")
    UC.innerHTML = ""
})


let PC = document.getElementById("pass-content")
pass.addEventListener("focus", () => {
    pass.classList.add('Pass')
    PC.classList.add("pass")
    PC.innerHTML = 'password is required'
    msg.innerHTML = ""
})

pass.addEventListener("blur", () => {
    pass.classList.remove("pass")
    PC.innerHTML = ""
})



let msg = document.getElementById("msg")



let btn = document.getElementById("btn")
btn.addEventListener("click", () => {
    if (user.value === "" || pass.value === "") {
        msg.classList.add('msg')
        msg.innerHTML = '❌plz fillout all feilds'
        msg.style.color = 'red'
        return;
    }
    else {
        msg.innerHTML = ""

    }
    window.location.href = "http://127.0.0.1:5500/zepto/index.html"
})

localStorage.setItem('userame', 'mahesh')
localStorage.setItem('password', '12345')