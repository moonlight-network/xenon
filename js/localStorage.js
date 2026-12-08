//localStorage engine
if (localStorage.getItem("a") != "a") {
    alert("Welcome to Vortex")
    localStorage.setItem("a", "a")
    localStorage.setItem("xenon_settings", '{"hCap":64, "sessionRestore":true}')
    localStorage.setItem("xenon_bookmarks", '[{"name":"Example", "target":"https://example.com"},{"name":"Bonk.io","target":"https://bonk.io"}]')
}
let config = null
let bookmarks = null
try { config = JSON.parse(localStorage.getItem("xenon_settings")) } catch (error) { crash(error) }
try { bookmarks = JSON.parse(localStorage.getItem("xenon_bookmarks")) } catch (error) { alert("Vortex was unable to load bookmarks. Check the console for more information."); console.error(error) }
function addBookmark(target = "about:blank", name = "Untitled Bookmark") {
    bookmarks[bookmarks.length] = { "name": name, "target": target }
    let bookmarkDOM = document.createElement("button");
    bookmarkDOM.innerText = name;
    bookmarkDOM.onclick = function () { nav('go', target) };
    bookmarkDOM.id = name.length + target.length;
    ui.bookmarksBar.appendChild(bookmarkDOM)
}
bookmarks.forEach(function (element) {
    let bookmarkDOM = document.createElement("button");
    bookmarkDOM.innerText = element.name;
    bookmarkDOM.onclick = function () { nav('go', element.target) };
    bookmarkDOM.id = element.name.length + element.target.length;
    ui.bookmarksBar.appendChild(bookmarkDOM)

});
//I won't stop laughing randomly today because the bowser fart gif won't leave my head
function importSettingsKey() {
    //Nothing will be here until I finalize a lot of stuff        
}
function restoreSession() {
    try {
        recoveredhInfo = JSON.parse(localStorage.getItem("lastHistory"))
        hInfo.history = recoveredhInfo.history
        hInfo.index = recoveredhInfo.index
        if (hInfo.history[hInfo.index - 1] == undefined) { //Yes, I copied and pasted this from another function in here.
            ui.backBtn.disabled = true
        } else {
            ui.backBtn.disabled = false
        }
        if (hInfo.history[hInfo.index + 1] == undefined) {
            ui.forBtn.disabled = true
        } else {
            ui.forBtn.disabled = false
        }
        ui.viewer.src = hInfo.history[hInfo.index]
        ui.viewer.classList.remove("hidden")
        ui.navUrl.value = hInfo.history[hInfo.index]
    }
    catch (error) {
        console.error(error)
        alert(`Session restore has failed. Check the console for more information.`)
    }
}
