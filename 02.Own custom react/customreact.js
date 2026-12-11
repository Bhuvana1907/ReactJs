const mainContainer=document.querySelector('#root')
const reactElement={
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    content: 'Click on me to navigate google page'
}
function customRender(reactElemnt, mainContainer){
  // const domElement= document.createElement(reactElement.type)
  // domElement.innerHTML = reactElement.content
   //domElement.setAttribute('href',reactElement.props)
     // domElement.setAttribute('target',reactElement.target)
     // mainContainer.appendChild(domElement)

 const domElement= document.createElement(reactElement.type)
   domElement.innerHTML = reactElement.content
   for(const prop in reactElement.props){
    if(prop==='content') continue;
    domElement.setAttribute(prop, reactElement.props[prop])
   }
   mainContainer.appendChild(domElement)


}
customRender(reactElement, mainContainer)
