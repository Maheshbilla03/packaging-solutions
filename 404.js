const boxes =
document.querySelectorAll(".floating-box");

document.addEventListener("mousemove",(e)=>{

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    boxes.forEach((box,index)=>{

        const speed = (index + 1) * 15;

        box.style.transform =
        `translate(${x * speed}px,
        ${y * speed}px)`;

    });

});