
function initTables() {
    if (!localStorage.tables) {
        let t = {}; for (let i = 1; i <= 10; i++)t["Table " + i] = "free";
        localStorage.tables = JSON.stringify(t);
    }
}
function getTables() { return JSON.parse(localStorage.tables); }
function setTable(name, status) {
    let t = getTables(); t[name] = status;
    localStorage.tables = JSON.stringify(t);
}
