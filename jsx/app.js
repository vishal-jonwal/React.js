const ReactElemnts = {
    type : 'h1',
    addtibute : 'id',
    text : 'hi i am enjoying react Js'

}

const domElment = document.createElement(ReactElemnts.type)
domElment.innerHTML= ReactElemnts.text;
const mainUI = document.querySelector('.root').appendChild(domElment)




