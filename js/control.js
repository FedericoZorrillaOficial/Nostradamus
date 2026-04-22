
 
  
  const entradas = new Float32Array([
    0.6,  0.81, 
    -0.1, 0.3, -0.7, 0.1, 
    -0.5,  1.0,  0.0,  0.4, 
    -0.9,  0.2,  0.6, -0.3, 
    0.5, 0.7,  0.7, -0.7, 
    0.7,  0.1,
    0.4
  ]);
  
  
  
  
  function publicar(data){
    
    let pantalla = document.querySelector("h2");
    
    pantalla.insertAdjacentHTML('beforeend', data);
    
  }
  publicar(entradas);
  
  
  
  
  function guardar(data){
    
    fetch("js/memoria/guardador.php", {
      method: "POST",
      body: data.buffer
    })
    .then(res => res.text())
    .then(respuesta => {
      
      //alert(respuesta)
      
    })
    
  }
  //guardar(entradas);
  
  
  
  
  function cargar(){
    
    fetch("js/memoria/datos.bin")
    .then(res => res.arrayBuffer())
    .then(buffer => {
      const entradas2 = new Float32Array(buffer);
      alert(entradas2);
    });
    
  }
  //cargar();
  
  
  
  
  
  function neurona(entradas, pesos, sesgo, k){
   
    
    let sumaP = sumaPonderada(entradas, pesos);
    
    let confluencia = (sumaP + sesgo) / (2**k);
    
    let salida = f_activacion(confluencia);
    
    
    return {
      "entrada": [...entradas],
      "confluencia": confluencia,
      "salida": salida
    };
    
  }
  
  //alert(neurona(entradas, pesos, sesgo, k))
  
  
  
  function sumaPonderada(a, b){
    
    let suma = 0;
    
    for(let i = 0; i < a.length; i++){
      suma += a[i] * b[i];
    }
    
    return suma
    
  }
  
  
  
  
  function f_activacion(confluencia){
   
    
    if(confluencia > 0){
      
      return confluencia;
      
    } else {
      
      return 0.01 * confluencia;
      
    }
    
   
  }
  
 

