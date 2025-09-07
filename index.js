const colorForm = document.getElementById("color-form")
const scheme = document.getElementById("scheme")
const getColorBtn = document.getElementById("get-color")
const seedColor = document.getElementById("fav-color")
const colorsSection = document.getElementById("colors")

colorForm.addEventListener("submit", (e)=>{
    e.preventDefault()
    let renderColors = ``
    const seedHex = seedColor.value.slice(1)
    fetch(`https://www.thecolorapi.com/scheme?hex=${seedHex}&mode=${scheme.value}&count=5`, {method:"GET"})
    .then(response => response.json())
    .then(data => {
        for(let i =0; i<5; i++){
            renderColors += `
                <div class="color${i}" id="color${i}">
                    <div class="color-value"></div>
                    <p class="color-name">${data.colors[i].hex.value}</p>
                </div>
            `
        }
        //console.log(data.colors[0].hex.value)
        colorsSection.innerHTML = renderColors 
        for(let i=0; i<5; i++){
            document.getElementById(`color${i}`).style.backgroundColor = data.colors[i].hex.value
        }
    })
})