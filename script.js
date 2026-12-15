
/* Live Clock */

function updateClock() {

    let now = new Date();

    let clock = document.getElementById("clock");

    if (clock) {
        clock.innerHTML = now.toLocaleTimeString();
    }

}

setInterval(updateClock, 1000);

updateClock();


/* Print Functionality */

function printPage() {

    window.print();

}


/* jQuery Effects */

$(document).ready(function() {

    // Fade In Animation

    $(".container, .hero-content").hide();

    $(".container, .hero-content").fadeIn(1000);


    // Navigation Hover Effect

    $("nav a").hover(

        function() {
            $(this).css("color", "#00e0ff");
        },

        function() {
            $(this).css("color", "white");
        }

    );


    // Table Row Hover Effect

    $("table tr").hover(

        function() {
            $(this).css("background-color", "#d6edff");
        },

        function() {
            $(this).css("background-color", "");
        }

    );

});
