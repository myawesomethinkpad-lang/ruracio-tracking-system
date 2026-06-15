document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("startBtn");

    button.addEventListener("click", () => {

        button.innerText = "System Loading...";

        setTimeout(() => {
            alert(
                "Welcome to the Wedding Contribution Management System"
            );

            button.innerText = "Get Started";
        }, 1000);

    });

});