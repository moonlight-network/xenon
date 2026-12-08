//Initializes Xenon. Do NOT Stop this script. If you do, you will DIE!
const ui = { viewer: document.getElementById("viewer"), navBand: document.getElementById("navband"), navTitle: document.getElementById("navtitle"), navUrl: document.getElementById("navurl"), forBtn: document.getElementById("for"), backBtn: document.getElementById("back"), capSetting: document.getElementById("cap"), console: document.getElementById("console"), cDisp: document.getElementById("cmd-display"), optionsMenu: document.getElementById("options"), "bookmarksBar": document.getElementById('bookmarks-bar') } //Better than having like 9 duodecillion consts like how it was prior to 1.0.7.0, eh?
const hInfo = { history: [], index: -1, cap: ui.capSetting.value }
function toggleUIElement(element) { //This function exists like this because I previously implemented this in a really dumb way and I don't feel like doing a refactor.
    if (element.classList.contains("hidden")) {
        element.classList.remove("hidden")
    } else {
        element.classList.add("hidden")
    }
}
function crash(error) {
    console.error(error)
    document.body.innerHTML = `A fatal error has occured. <br/> ${error} <br/> Please check the console for more details.`

}
try {
    document.title = "Vortex" //Initializes Custom Title
    function print(out, type = 0) {
        const types = ["LOG", "ERR", "WRN"]
        const logFuncs = [`console.log(${out})`, `console.error(${out})`, `console.warn(${out})`]
        ui.cDisp.innerHTML += `<p class="${types[type]}">[${types[type]}]    ${out}</p> <br/>`
        if (type == 0) {
            console.log(out)
        } else if (type == 1) {
            console.error(out)
        } else {
            console.warn(out)
        }
        function fire() { try { eval(document.getElementById('cmd-input').value) } catch (error) { print(error, 1) } }
        ui.navTitle.addEventListener('keyup', function (event) { if (event.key === "Enter") { event.preventDefault(); document.title = ui.navTitle.value; } });
        ui.navUrl.addEventListener('keyup', function (event) { if (event.key === "Enter") { event.preventDefault(); nav("go", ui.navUrl.value) } });
    }
} catch (error) { console.log(error); crash(error) }