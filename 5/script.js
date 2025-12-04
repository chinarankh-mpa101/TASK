const tikla=document.getElementById('btn')
const adCixsin=document.getElementById('text')






function writeName(){
    adCixsin.innerText="Chinara"
}


tikla.addEventListener('click', writeName)



const box=document.querySelector('.divv')
const divWidth=document.getElementById('width')
const divHeight=document.getElementById('height')
const btnTikla=document.getElementById('btn')

function changeSize(){
    box.style.width=divWidth.value
    box.style.height=divHeight.value
}

btnTikla.addEventListener('click',changeSize)