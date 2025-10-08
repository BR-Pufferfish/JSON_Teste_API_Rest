
function getPokemon(){
    const infos = JSON.parse(localStorage.getItem("pokemon"))
    console.log(infos, "pokemon")
    const div = document.querySelector("div")
    const p = document.createElement("p")
    p.innerText = infos.name
    div.append(p)

       //expeirence
        const experience = document.createElement("p")
        experience.innerText ="Base experience: " + infos.base_experience

        //abilities
        const abilities = document.createElement("div")
        const abilityTitle = document.createElement("p")
        abilityTitle.innerText = "Abilities"
        abilities.append(abilityTitle)
        infos.abilities.forEach((item)=>{
            const ability = document.createElement("p")
            ability.innerText = item.ability.name
            abilities.append(ability)
        })

}
getPokemon()