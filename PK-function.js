
function randomTheropod()
{
    const randomIndex = Math.floor(
        Math.random() * theropods.length
        );

    const selected = theropods[randomIndex];
    //Image+Name
    document.getElementById("image").src = selected.image;
    document.getElementById("Species").textContent = selected.name;
    //Stats
    document.getElementById("Length").textContent = selected.length != null ? selected.length + " m" : "Onbekend";
    document.getElementById("Height").textContent = selected.height != null ? selected.height + " m" : "Onbekend";
    document.getElementById("Weight").textContent = selected.weight != null ? selected.weight + " t" : "Onbekend";
    //Science data
    document.getElementById("Formation").textContent = selected.formation ?? "Onbekend";
    document.getElementById("Era").textContent = selected.era ?? "Onbekend";
    document.getElementById("Clade").textContent = selected.clade ?? "Onbekend";
    //Style+function
    document.getElementById("DinosaurDisplay").style.display = "block";
    document.getElementById("dinodetails").open = false;

}