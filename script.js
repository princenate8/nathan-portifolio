// Welcome message when website loads

window.onload = function(){

    console.log("Nathan Portfolio Loaded Successfully!");

};




// SellSphere project button

function showSellSphere(){

    alert(
        "SellSphere is an online marketplace project created to connect sellers and buyers. It focuses on business, technology, and innovation."
    );

}





// Portfolio project button

function showPortfolio(){

    alert(
        "This portfolio website was created using HTML, CSS, and JavaScript to showcase my skills and projects."
    );

}





// Future project button

function showFuture(){

    alert(
        "Future projects will focus on inventions, technology solutions, and new business ideas."
    );

}





// Contact form message

const form = document.querySelector(".contact-form");


if(form){

    form.addEventListener("submit", function(event){

        event.preventDefault();


        alert(
            "Thank you for your message! I will get back to you soon."
        );


        form.reset();


    });

}






// Smooth navigation animation

const links = document.querySelectorAll("nav a");


links.forEach(function(link){


    link.addEventListener("click",function(){


        console.log(
            "Opening " + link.innerText + " page"
        );


    });


});







// Scroll animation


const sections = document.querySelectorAll("section");



window.addEventListener("scroll",function(){


    sections.forEach(function(section){


        let position = section.getBoundingClientRect().top;


        let screenHeight = window.innerHeight;



        if(position < screenHeight - 100){


            section.style.opacity="1";

            section.style.transform="translateY(0)";


        }



    });



});






// Initial animation setup


sections.forEach(function(section){


    section.style.opacity="0";

    section.style.transform="translateY(40px)";

    section.style.transition="0.8s";


});







// Current year automatically updates footer


const year = new Date().getFullYear();


const footerText = document.querySelector("footer p");


if(footerText){

    footerText.innerHTML =
    "© " + year + " Nathan Portfolio";

}







// Typing effect for hero title


const title = document.querySelector(".hero-text h2");


if(title){


    let text = title.innerHTML;


    title.innerHTML="";


    let index=0;



    function typeEffect(){


        if(index < text.length){


            title.innerHTML += text.charAt(index);


            index++;


            setTimeout(typeEffect,80);


        }


    }



    typeEffect();


} // PARTICLE BACKGROUND


const canvas = document.getElementById("particles");


if(canvas){


const ctx = canvas.getContext("2d");


canvas.width = window.innerWidth;

canvas.height = window.innerHeight;



let particlesArray = [];



class Particle{


constructor(){

this.x = Math.random()*canvas.width;

this.y = Math.random()*canvas.height;

this.size = Math.random()*3+1;

this.speedX = Math.random()*1-0.5;

this.speedY = Math.random()*1-0.5;


}



update(){

this.x += this.speedX;

this.y += this.speedY;



if(this.x > canvas.width || this.x < 0){

this.speedX *= -1;

}



if(this.y > canvas.height || this.y < 0){

this.speedY *= -1;

}


}



draw(){


ctx.beginPath();

ctx.arc(
this.x,
this.y,
this.size,
0,
Math.PI*2
);


ctx.fillStyle="#38bdf8";

ctx.fill();



}


}





function createParticles(){


for(let i=0;i<120;i++){


particlesArray.push(new Particle());


}


}



function animateParticles(){


ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);



particlesArray.forEach(p=>{


p.update();

p.draw();


});



requestAnimationFrame(animateParticles);


}




createParticles();

animateParticles();





window.addEventListener("resize",()=>{


canvas.width=window.innerWidth;

canvas.height=window.innerHeight;


});


}