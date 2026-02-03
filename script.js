//selectionner les elements du document
 let ajouter= document.getElementById("ajouter")
 let tache = document.getElementById("tache")
 let zone_tache= document.querySelector(".zone_tache")

function recuperer_saisi(){
    
   //ajout des taches
    ajouter.addEventListener("click", (event)=>{
    event.preventDefault()
    if(tache.value==''){return}
    //creation d'un element
    let tache_ajouter= document.createElement('li')
    tache_ajouter.textContent= tache.value
    //creation d'un bouton supprimer
    let delete_button= document.createElement('button')
    delete_button.classList.add("suprimer")
    delete_button.textContent="suprimer"
    //suppression de tache
    delete_button.addEventListener("click",()=>{
        zone_tache.removeChild(tache_ajouter)
    })
    tache_ajouter.appendChild(delete_button)
    zone_tache.appendChild(tache_ajouter) 
    tache.value=''
    })
}
recuperer_saisi()