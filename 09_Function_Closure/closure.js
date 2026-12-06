function startBrowser() {   
    let name = "edge";

    function installBrower() {
        console.log(`Installing ${name} browser`);
    }

    return installBrower;

}

const runTC = startBrowser();
runTC(); // Installing edge browser 