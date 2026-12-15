
function checkConnection() {

    const connection =
        document.getElementById("connection");

    const network =
        document.getElementById("network");

    if (navigator.onLine) {

        connection.innerText = "Connected";
        connection.className = "online";

        network.innerText =
            "Your device has an internet connection.";

    } else {

        connection.innerText = "Disconnected";
        connection.className = "offline";

        network.innerText =
            "Your device is currently offline.";

    }
}

function analyzeWifi() {

    document.getElementById(
        "analyzerScreen"
    ).style.display = "block";

    refreshAnalyzer();

}

function refreshAnalyzer() {

    const status =
        document.getElementById("internetStatus");

    const type =
        document.getElementById("connectionType");

    const speed =
        document.getElementById("downloadSpeed");

    const response =
        document.getElementById("responseTime");

    status.innerText = navigator.onLine
        ? "Online"
        : "Offline";

    const network = navigator.connection;

    if (network) {

        type.innerText =
            network.effectiveType || "Unavailable";

        speed.innerText =
            network.downlink
            ? network.downlink + " Mbps"
            : "Unavailable";

        response.innerText =
            network.rtt
            ? network.rtt + " ms"
            : "Unavailable";

    } else {

        type.innerText = "Not supported";
        speed.innerText = "Not supported";
        response.innerText = "Not supported";

    }
}

function closeAnalyzer() {

    document.getElementById(
        "analyzerScreen"
    ).style.display = "none";

}

function recoverWifi() {

    alert(
        "Password Recovery\n\n" +
        "Use Android's built-in Wi-Fi sharing " +
        "feature to recover access to your own network."
    );

}

function securityCheck() {

    alert(
        "Security Checker\n\n" +
        "Wi-Fi security checks are coming soon."
    );

}

function networkInfo() {

    const connection = navigator.connection;

    if (connection) {

        alert(
            "Connection type: " +
            (connection.effectiveType || "Unknown") +
            "\nEstimated speed: " +
            (connection.downlink || "Unavailable") +
            " Mbps"
        );

    } else {

        alert(
            "Detailed network information " +
            "is not supported by this browser."
        );

    }

}

checkConnection();

window.addEventListener(
    "online",
    checkConnection
);

window.addEventListener(
    "offline",
    checkConnection
);
