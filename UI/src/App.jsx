
import { useState } from "react"
import "./index.css"
import GetAll from "./assets/Api"



// let Card = ({title, active= false, children}) => {
//   return(<>
//     <section className={active ? 'card Active' : 'card'}>
//       <h1>{title}</h1>
//       <p>{children}</p>
//     </section>
//     </>
//   )
// }



const app = () =>{
  return(
    <>
      {/* <Card title="Profile" active><p>Hello</p></Card> */}

      <GetAll />

    </>
  )
}

export default app