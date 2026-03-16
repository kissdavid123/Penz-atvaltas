function convert(){

    const valasztott = document.getElementById("valuta").value;


    const url = `https://hexarate.paikama.co/api/rates/HUF/${valasztott}/latest`;
    
    fetch(url)
            .then(response =>{
                if(!response.ok){
                    throw new console.error("Hiba");
                }
                return response.json();
            })
    
            .then(json=>{
                console.log(json)
                feltolt(json);
            })
         
    
    
            function feltolt(data){
                    const kiir = document.getElementById("eredmeny");
                    const osszeg = document.getElementById("osszeg").value;
                    kiir.textContent = osszeg + " HUF = "+ (osszeg*data.data.mid).toFixed(2)  + " " + valasztott;
       
            }
}