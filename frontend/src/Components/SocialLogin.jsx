function SocialLogin(){

return(

<div className="space-y-3 mt-4">

<button className="w-full border p-2 rounded-lg flex justify-center gap-2 hover:bg-gray-100">
<img
src="https://www.svgrepo.com/show/475656/google-color.svg"
alt="google"
className="w-5"
/>
Continuer avec Google
</button>

<button className="w-full border p-2 rounded-lg flex justify-center gap-2 hover:bg-gray-100">
<img
src="https://www.svgrepo.com/show/475647/facebook-color.svg"
alt="facebook"
className="w-5"
/>
Continuer avec Facebook
</button>

</div>

)

}

export default SocialLogin