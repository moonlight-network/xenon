//The main engine script.
//God I hate working on this thing
try {
    function hBump() {
        let k = ui.viewer.src
        let d = hInfo.history[hInfo.index - 1]
        let e = hInfo.history[hInfo.index + 1] //hey look, it's the linux desktop environment people.
        setTimeout(function () { if (k == ui.viewer.src && ui.viewer.src != d && e !== undefined && ui.viewer.src != e) { hInfo.history.push(ui.viewer.src); hInfo.index++ } }, 250)
    }//I'm making this entire thing because people want to be nosy motherfuckers
    function checkHLength() {
        while (hInfo.history.length > hInfo.cap) {
            hInfo.history.shift()
            hInfo.index--
        }
    }
    if (JSON.parse(localStorage.getItem("lastHistory")) == null || localStorage.getItem("sessionRestore") == "off") {
        document.getElementById("session-restore").classList.add("hidden")
    }
    //Hey Rich Preece, fuck you!
    function nav(act, link = "about:blank") {//Trying to make a forward button is hell

        if (act == "forward") {
            hInfo.index++
            ui.viewer.src = hInfo.history[hInfo.index]
            ui.navUrl.value = ui.viewer.src
            ui.viewer.classList.remove("hidden")
        }
        if (act == "back") {
            hInfo.index--
            ui.viewer.src = hInfo.history[hInfo.index]
            ui.navUrl.value = ui.viewer.src
            ui.viewer.classList.remove("hidden")
        }
        if (act == "go") {//i swear to god this part of the function does nothing but eat shit

            if (ui.navUrl.value == undefined) {

            }
            else {
                ui.viewer.classList.remove("hidden")
                if (hInfo.history.length > hInfo.cap) {
                    if (hInfo.index > 0) {
                        hInfo.index--
                    }
                    hInfo.history.shift()
                }
                let s2 = ""
                let final = ""
                let thing = 0
                while (hInfo.history[hInfo.index + 1] != undefined) {
                    hInfo.history.pop()
                }
                if (link != ui.viewer.src) { //FUCK THIS SHIT! THIS FUCKING CONDITION GAVE ME HELL
                    if (/:\/\//.test(link) && !/about:blank/.test(link) && !link.startsWith("data:")) {
                        s2 = link
                    } else {
                        s2 = `https://${link}/`
                    }
                    if (!s2.endsWith("/")) {
                        final = `${s2}/`
                    } else {
                        final = s2
                    }
                    hInfo.index++
                    ui.viewer.src = final
                    hInfo.history.push(ui.viewer.src)
                    ui.navUrl.value = final
                }
            }
        }//Highly redundant. I don't think I'm capable of implementing this in any other way though, so it is what it is.
        if (hInfo.history[hInfo.index - 1] == undefined) {
            ui.backBtn.disabled = true
        } else {
            ui.backBtn.disabled = false
        }
        if (hInfo.history[hInfo.index + 1] == undefined) {
            ui.forBtn.disabled = true
        } else {
            ui.forBtn.disabled = false
        }
        localStorage.setItem("lastHistory", JSON.stringify(hInfo))
    }

    /*function toggleNavband(){// Jank. Perfectly functional jank, but it's jank nonetheless. Jank is jank.
            toggleUIElement(ui.navBand)
        if(ui.navBand.hidden){
            ui.viewer.style.height = "calc(100% - 40px)"
        } else {
            ui.viewer.style.height = "calc(100% - 88px)"
         }
        }*/ //Historical dead weight jank. Jank that worked when it was still in service, but it was jank nonetheless. Jank is jank.
    function start() {
        print("Session started")
        console.log("Session started")
        if (ui.urlIBox.value != "") {
            ui.navBand.hidden = false;
            ui.viewer.hidden = false;
            ui.navToggle.hidden = false;
            nav("go", ui.urlIBox.value)
            ui.navUrl.value = ui.urlIBox.value;
            ui.navTitle.value = ui.userTitle.value;
            if (ui.navTitle.value != "") {
                ui.navTitle.value = ui.userTitle.value;
            }
        } else {
            // If the URL box is empty, throw an error. 
            window.alert("Please type an address into the address box.");
            return;
        } // For some dumb reason, the original Aroria missed out on all of this logic, and just treated everything like a full URL.
        document.title = ui.userTitle.value;
        document.getElementById("temp").remove();
    }
    window.onbeforeunload = function (event) {
        print("Uhh, no.");
        return "uhh, no";
        //GoGuardian is weak, GoGuardian is a bleeder!

    };

    //console.log(buildString)
} catch (error) {
    crash(error);
    console.error(error);
}