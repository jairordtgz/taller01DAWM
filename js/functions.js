let cargarListaCompras = async (url)=> {


    try{
        const response = await fetch(url); 
        
        if (!response.ok){
            throw new Error (`ERROR HTTP: ${response.status}`); 
        }

        let data = await response.text(); 
        console.log(data); 


        return {
            success: true,
            body: data
        }
        

    } catch(error) {

        return{
            success: false,
            body: error.message
        }
    }

}