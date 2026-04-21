       const numbers = {
 0: ["a","b","c","d","e","f"],
 1: ["b","c"],
 2: ["a","b","d","e","g"],
 3: ["a","b","c","d","g"],
 4: ["b","c","f","g"],
 5: ["a","c","d","f","g"],
 6: ["a","c","d","e","f","g"],
 7: ["a","b","c"],
 8: ["a","b","c","d","e","f","g"],
 9: ["a","b","c","d","f","g"]
       }
    //    function createDigit(el){
    //     const segs = ["a","b","c","d","e","f","g"];
    //     for(let i = 0; i < segs.length; i++){
    //         let s =  document.createElement(`div`);
    //         s.className = "segment " + segs[i];
    //         el.appendChild(s);
    //     }
    //    };
       
    //    ["h1","h2","m1","m2","s1","s2"].forEach(id => {
    //    createDigit( document.getElementById(id))
    //    });
    // const id = ["h1","h2","m1","m2","s1","s2"]
    // for(let i = 0; i < id.length; i++){
    //    createDigit( document.getElementById(id[i]))
    // }
    
       function setDigit(el,num) {
        const segment = el.querySelectorAll(`.segment`)
        const segOn = numbers[num]

        segment.forEach(a => a.classList.remove(`on`));
         segOn.forEach(sec=>{
            el.querySelector(`.` + sec).classList.add(`on`);
         });

       }
       function updateTime() {
        const now = new Date()
        let h = now.getHours().toString().padStart(2,"0");
         let m = now.getMinutes().toString().padStart(2,"0");   
         let s = now.getSeconds().toString().padStart(2,"0");
         setDigit(document.getElementById("h1"),h[0]);
          setDigit(document.getElementById("h2"),h[1]);
           setDigit(document.getElementById("m1"),m[0]);
            setDigit(document.getElementById("m2"),m[1]);
             setDigit(document.getElementById("s1"),s[0]);
            setDigit(document.getElementById("s2"),s[1]);
       }
       updateTime();
       setInterval(updateTime, 1000);
       