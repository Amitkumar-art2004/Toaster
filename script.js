function createToaster(config){
    return function(notification){
        let div = document.createElement("div");
        div.className = "flex items-center bg-green-500 text-white px-5 py-3 rounded-lg shadow-lg";
        let p = document.createElement("p");
        p.textContent = notification;
        div.appendChild(p)
        let parent = document.querySelector(".parent");
        parent.appendChild(div)

        setTimeout(function(){
             parent.removeChild(div)
        },config.duration * 1000)
        
        if(config.positionX !== "left" || config.positionY !== "top"){
            parent.className += 
            ` ${config.positionX === "right" ? "right-5" : "left-5"} ${config.positionY === "bottom" ? "bottom-5" : "top-5"}`
        }
    }
}

let toaster = createToaster({
    positionX : "left",
    positionY : "top",
    duration : 4
})
toaster("✅ Successfully saved!")

setTimeout(function(){
    toaster("✅ Ki Haal Aaaa!")
},3000)
