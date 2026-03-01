let m = document.querySelectorAll('.m')
let images = document.querySelector('.images')
let left = document.querySelector('.button-left')
let right = document.querySelector('.button-right')

let index = 0
let time

function position(){
    images.style.left = (index*-100)+"%"
    for(let i=0; i<m.length; i++){
        m[i].style.borderColor = "rgba(255,255,255,0.1)"
    }
    m[index].style.borderColor = "rgba(0,0,0,0.3)"
}
function add(){
    index>=m.length-1 ? index=0 : index++
}
function desc(){
    index<1 ? index=m.length-1 : index--
}
function timer(){
    time = setInterval(()=>{
        index++;
        desc()
        add()
        position()
    },3000)
}
left.addEventListener('click',()=>{
    desc()
    position()
    clearInterval(time)
    timer()
})
right.addEventListener('click',()=>{
    add()
    position()
    clearInterval(time)
    timer()
})
m[0].style.borderColor = "rgba(0,0,0,0.5)"
timer()