export default function Test(){
    return (
        <div>
            <div class="relative min-h-screen">
  <div class="relative z-10 p-10">
    <h1 class="text-4xl font-bold text-white">Titre au-dessus</h1>
    <p class="text-white mt-4">Contenu qui reste visible au-dessus</p>
  </div>

  <img src="image-arriere.jpg" 
       class="fixed top-0 left-0 w-full h-full object-cover -z-10 opacity-0 transition-opacity duration-1000"
       id="bgImage" alt="Arrière-plan"/>
</div>
        </div>
    );
};