const container = document.querySelector(".container");
const resetButton = document.querySelector("button");
const sizeOfGrid=16;

const createRandomRBG=() => {
    const r= Math.floor(Math.random()*256);
    const g= Math.floor(Math.random()*256);
    const b= Math.floor(Math.random()*256);
    return {r, g, b};
}

const createGrid= (amtOfGrids) => {
    const wrapper=document.createElement('div');
    wrapper.classList.add('wrapper');
    for(let i=0; i<amtOfGrids; i++){
        const row= document.createElement("div");
        row.classList.add("grid-row");

        for(let j=0; j<amtOfGrids; j++){
            const {r, g, b}= createRandomRBG();
        
            const widthAndHeight=960/amtOfGrids;
            const gridBox=document.createElement("div");
            gridBox.classList.add("grid-box");
            gridBox.style.width=`${widthAndHeight}px`
            gridBox.style.height=`${widthAndHeight}px`
            gridBox.addEventListener("mouseenter", () =>{
                const bgColor="rgb(" + r + ","+ g + "," + b + ")";
                gridBox.style.background=bgColor
            })
            row.appendChild(gridBox);
        }
        wrapper.appendChild(row);
    }
    container.appendChild(wrapper);
}
createGrid(sizeOfGrid);

resetButton.addEventListener('click', () => {
    let userSize=Number(prompt("What dimensions do you want for the new grid?")) ;
    while(userSize>100){
        userSize=Number(prompt("Please enter dimensions <=100"));
    }const wrapper =document.querySelector('.wrapper');
    wrapper.remove();
    createGrid(userSize);
})
