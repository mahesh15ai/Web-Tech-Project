let uc = document.getElementById("uc")
let pc = document.getElementById("pc")
let ec = document.getElementById("ec")
let cc = document.getElementById("cc")
let msg = document.getElementById("msg")

let username = document.getElementById("username")
let password = document.getElementById("password")
let email = document.getElementById("email")
let contact = document.getElementById("contact")
let btn = document.getElementById("btn")

username.addEventListener("focus", () => {
    uc.innerHTML = 'username is required'
    uc.classList.add('uc')
    username.classList.add('username')
    msg.innerHTML=""
})

username.addEventListener("blur", () => {
    uc.classList.remove('uc')
    uc.innerHTML = ''
    username.classList.remove('username')
})

password.addEventListener("focus", () => {
    pc.innerHTML = "password is required"
    password.classList.add("password")
    pc.classList.add('pc')
    msg.innerHTML=""
})

password.addEventListener("blur", () => {
    pc.innerHTML = ""
    password.classList.remove("password")
    pc.classList.remove('pc')   // ← FIXED
})

email.addEventListener("focus", () => {
    ec.innerHTML = "email is required"
    email.classList.add("email")
    ec.classList.add('ec')
    msg.innerHTML=""
})

email.addEventListener("blur", () => {
    ec.innerHTML = ""
    email.classList.remove("email")
    ec.classList.remove('ec')
})

contact.addEventListener("focus", () => {
    cc.innerHTML = "contact is required"
    contact.classList.add("contact")
    cc.classList.add('cc')
    msg.innerHTML=""
})

contact.addEventListener("blur", () => {
    cc.innerHTML = ""
    contact.classList.remove("contact")
    cc.classList.remove('cc')
})

btn.addEventListener("click",()=>{
    if(username.value=="" || password.value=="" || email.value=="" || contact.value==""){
        msg.innerHTML="plz filled all the details❌"
        msg.classList.add('msg')
    }
    else{
        msg.innerHTML=""
    }
    
})
