import {useState} from "react"

function ForgotPassword(){

const [email,setEmail]=useState("")

const handleSubmit=(e)=>{

e.preventDefault()

alert("Email envoyé pour réinitialisation")

}

return(

<div className="flex items-center justify-center min-h-screen bg-gray-100">

<div className="bg-white p-8 rounded-xl shadow-md w-96">

<h2 className="text-xl font-bold mb-4 text-center">

Réinitialiser mot de passe

</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="email"
placeholder="Votre email"
className="w-full border p-2 rounded"
onChange={(e)=>setEmail(e.target.value)}
/>

<button
className="w-full bg-blue-500 text-white p-2 rounded"
>

Envoyer

</button>

</form>

</div>

</div>

)

}

export default ForgotPassword