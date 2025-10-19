document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.main_navigation_link');
    
    navLinks.forEach(function(link, index) {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            const messages = [
                "Зай я тебя люблю сильно сильно",
                "Спасибо за то , что ты есть",
                "Жду от тебя кружочков",
                "Сияешь ярче солнца"
            ];
            
            if (messages[index]) {
                alert(messages[index]);
            } 
            else {
                alert("По фану");
            }
        });
    });
});