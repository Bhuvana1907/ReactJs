
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import react from 'react'
//function CustomApp(){
 //   return(
  //      <>
        
       // <h1>hello world|vite </h1>
     //   <p>hey its a aparagraph demo</p>
        //</>
    //)
//}
const CustomReactElement={
    type:"a",
    props: {
        href: 'https://google.com',
        target:'_blank'

    },
    content:'Click on me to navigate google maps'
}
const AnotherElement=(
    <a href='https://google.com' target='_blank'>Click on me to navigate google maps</a>
)
const myName='Bhuvana'
const ReactElem=React.createElement('a',{
     href:'https://google.com', target:'_blank'},
 'click on me to naviate google map',myName);

createRoot(document.getElementById('root')).render(

   // <CustomApp />
   //CustomApp()
   ReactElem
   
 
)
